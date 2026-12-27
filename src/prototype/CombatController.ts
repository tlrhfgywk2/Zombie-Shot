import { D } from '../run/operation';
import type { FormChoice } from './metamorphosis';
import type { CombatDraft, VolleyInput } from '../run/campaign';
import type { AttachmentSlot } from '../combat/types';
import { isV19OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { overheated } from './tactics';
import { canExchangeCard, matchesHand, type Cartridge, type DeckSeed } from './ammoDeck';
import { allowsPass, canAdvance, canChooseForm, quickExchange, frameDelayMs, startLabEncounter, resolveLabVolley, resolveThrow, selectStartingTarget, type LabFrame } from './labEncounter';
import { firingPlan } from './firingPlan';
import { MAX_TILE, throwTargets, type ThrowAim } from './throwables';
import type { LabSetup, BuildPreset } from './labPresets';
import type { MutationId } from './mutations';
import { canReserve } from './labStock';
import { validateSetup } from './labStorage';
import { MagazinePlan } from './MagazinePlan';
import { dischargeEligible, isRoundForEra, type Round, type Shot } from './rules';
import { rawCharge } from './weaponCharge';

type FiredShot = Pick<Shot, 'round' | 'damage' | 'chargeEvents' | 'chargeAfter' | 'chargeRateAfter' | 'chargeSpent' | 'shockDamage'>
  & { targetId: string };

export class CombatController {
  private starting: LabSetup;
  state: ReturnType<typeof startLabEncounter>;
  private plan: MagazinePlan;
  private armedCell?: number;
  private armedId?: number;
  private reserveId?: number;
  private priorChamber?: Cartridge;
  private committedReservation?: number;
  private reservations: (number | null)[] = [];
  private undoStack: { slots: MagazinePlan['slots']; ids: (number | null)[]; armed?: number; armedId?: number; reserveId?: number }[] = [];
  notice = '';
  aim?: ThrowAim;
  private projected?: CombatController['state'];
  // 실제 총기 표적·소지품과, 조준한 투척을 먼저 정산해 보는 예고를 분리한다.
  get forecastState() { return this.projected ?? this.state; }
  get tactical() { return !!this.state.throwables; }
  get hasChamber() { return this.tactical && !!this.state.perks?.includes('chamber'); }
  get chamber() { return this.state.phase === 'firing' && !this.frames.some(f => f.kind === 'turn') ? this.priorChamber : this.state.deck?.chamber; }
  get canEdit() { return this.state.phase === 'planning' && !this.aim && !this.canAdvance && !(this.tactical && this.canCool); }
  get canUndo() { return this.canEdit && this.undoStack.length > 0; }
  reservedCell(id: number) { return this.reservations.indexOf(id); }
  private get copyIds() { return this.reservations.filter(id => id !== null); }
  get slots() { return this.plan.slots; }
  get loadout() { return this.plan.loadout; }
  get snapshot() { return structuredClone(this.starting); }
  committedCells: number[] = [];
  lastMagazine?: readonly Round[];
  private intended?: readonly Round[];
  modified = false;
  history: (VolleyInput & { attachments: LoadoutSnapshot; fired: FiredShot[] })[] = [];
  private pendingForm?: FormChoice;

  get canAdvance() { return this.tactical && canAdvance(this.state); }
  get canPass() { return !this.canAdvance && allowsPass(this.state) && !this.slots.some(Boolean); }
  get formChoice() { return this.pendingForm; }
  chooseForm(choice: FormChoice) {
    if (!canChooseForm(this.state, choice)) return false;
    this.pendingForm = { ...choice };
    this.onChange();
    return true;
  }
  frames: LabFrame[] = [];
  private generation = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private continuePlayback?: () => void;
  private speed = 1;
  get accelerated() { return this.speed > 1; }
  get skipping() { return this.speed === Infinity; }
  // 타이머만 단축한다. 건너뛰더라도 원래 실행하던 판정기를 끝까지 한 번만 소비한다.
  accelerate(skip = false) {
    if (!this.tactical || !this.continuePlayback || this.skipping || (this.accelerated && !skip)) return false;
    this.speed = skip ? Infinity : 3;
    clearTimeout(this.timer);
    this.continuePlayback();
    return true;
  }

  constructor(setup: LabSetup, private readonly onChange: (kind?: LabFrame['kind'] | 'reset') => void,
    private readonly entryHp?: number, private readonly mutations: readonly MutationId[] = [], readonly era: BalanceEra = 'current',
    private readonly deckSeed?: DeckSeed, private readonly commit?: (input: VolleyInput) => boolean | void) {
    if (!validateSetup(setup, entryHp !== undefined, this.era, !deckSeed?.hpGroup, deckSeed) || !setup.stage.enemies.length) throw new Error('시작 배치를 확인하세요.');
    this.starting = structuredClone(setup);
    this.state = startLabEncounter(setup.stage, setup.build.ownedAmmo, setup.targetId, this.entryHp, this.mutations, this.era, setup.build.attachments, this.deckSeed);
    this.plan = new MagazinePlan(setup.build.attachments, setup.build.magazine, this.state.remainingAmmo, this.era);
    this.reservations = this.slots.map(() => null);
  }

  resumeBoss(state: typeof this.state) {
    if (state.phase !== 'planning' || (!state.boss && state.rules !== D) || state.rules !== this.state.rules ||
        state.boss?.id !== this.state.boss?.id || state.deck?.key !== this.state.deck?.key) throw Error('교전 재개 오류');
    this.state = state;
    this.plan.fit(state.remainingAmmo, state.turns);
    this.reservations = this.slots.map(() => null);
  }

  get shots() { return this.frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []); }
  get echoes() { return this.frames.flatMap(f => f.kind === 'echo' ? [f.echo] : []); }
  get canCool() { return this.state.phase === 'planning' && !this.canAdvance && overheated(this.state); }
  get canExchange() {
    if (!this.canEdit || (this.state.rules === D && this.canCool)) return false;
    const { deck, perks, phase } = this.state;
    return phase === 'planning' && !!deck && !!perks?.includes('quick') && canExchangeCard(deck)
      && deck.hand.some(c => this.reservedCell(c.id) < 0);
  }
  exchange(id: number) {
    if (!this.canExchange) return false;
    const next = quickExchange(this.state, id, this.copyIds);
    if (next === this.state) return false;
    if (this.tactical && !this.immediate({ swapId: id, loadedIds: this.copyIds })) return false;
    this.state = next;
    this.undoStack = [];
    return this.edited();
  }
  copyAt(cell: number) {
    if (cell === -1) return this.chamber;
    return this.state.deck?.hand.find(c => c.id === this.reservations[cell]);
  }
  get canFire() {
    if (this.state.phase !== 'planning' || this.canCool || this.canAdvance) return false;
    if (this.tactical) return !!this.physicalPlan()?.entries.length;
    const magazine = this.slots.filter(r => isRoundForEra(r, this.era));
    return magazine.length > 0 && (this.state.deck ? matchesHand(this.state.deck, magazine, this.copyIds)
      : canReserve(this.state.remainingAmmo, this.slots, this.era));
  }
  get showDischarge() {
    return isV19OrLater(this.era) && !this.canCool && !this.canAdvance && this.state.phase === 'planning' && rawCharge(this.state.weaponCharge) > 0n;
  }
  get dischargeCell() {
    if (!this.tactical) return this.armedCell;
    if (this.armedId === undefined) return undefined;
    if (this.chamber?.id === this.armedId) return -1;
    const i = this.reservedCell(this.armedId);
    return i >= 0 ? i : undefined;
  }
  canDischarge(cell: number) {
    if (this.tactical) {
      const copy = this.copyAt(cell);
      return !!copy && this.showDischarge && (this.armedId === undefined || this.armedId === copy.id)
        && !!this.physicalPlan({ reserveId: this.reserveId, dischargeId: copy.id });
    }
    return this.showDischarge && (this.armedCell === undefined || this.armedCell === cell) && dischargeEligible(this.slots, cell);
  }
  toggleDischarge(cell: number) {
    if (!this.canEdit || !this.canDischarge(cell)) return false;
    this.remember();
    this.notice = '';
    if (this.tactical) this.armedId = this.armedId === undefined ? this.copyAt(cell)!.id : undefined;
    else this.armedCell = this.armedCell === cell ? undefined : cell;
    this.onChange();
    return true;
  }

  private physicalPlan(choice: Pick<VolleyInput, 'reserveId' | 'dischargeId'> = { reserveId: this.reserveId, dischargeId: this.armedId }) {
    const cells = this.slots.flatMap((r, i) => r ? [i] : []);
    const magazine = this.slots.filter(r => isRoundForEra(r, this.era));
    return firingPlan(this.state, this.slots.length, magazine,
      { cells, copyIds: this.copyIds, ...choice });
  }
  // 약실은 정규 칸과 공유하지 않는 화면 좌표 -1로만 표시한다. 원장에는 이 값을 저장하지 않는다.
  get firingCells() {
    if (!this.tactical) return this.slots.flatMap((r, i) => r ? [i] : []);
    if (this.canAdvance || this.canCool) return [];
    return this.physicalPlan()?.entries.map(e => e.cell ?? -1) ?? [];
  }
  get carryCell() {
    if (!this.hasChamber || !this.canFire || this.copyIds.length + Number(!!this.chamber) < 2) return undefined;
    const last = this.copyIds.at(-1);
    return last !== undefined ? this.reservedCell(last) : undefined;
  }
  get heldCell() {
    const id = this.state.phase === 'planning' ? this.reserveId : this.committedReservation;
    return id !== undefined ? this.reservedCell(id) : undefined;
  }
  toggleCarry(cell: number) {
    if (!this.canEdit || this.carryCell !== cell) return false;
    this.remember();
    this.reserveId = this.reserveId === undefined ? this.copyAt(cell)!.id : undefined;
    this.notice = '';
    if (this.reserveId !== undefined && this.reserveId === this.armedId) {
      this.armedId = undefined;
      this.notice = '방출 해제 · 다음 사격으로 이월';
    }
    this.onChange();
    return true;
  }

  private immediate(choice: Pick<VolleyInput, 'swapId' | 'loadedIds' | 'throwAim'>) {
    const action: VolleyInput = { targetId: this.state.targetId, magazine: [], copyIds: [], turn: this.state.turns, ...choice };
    if (this.commit?.(action) === false) return false;
    this.history.push({ ...action, attachments: { ...this.loadout }, fired: [] });
    return true;
  }
  get aimingItem() {
    return this.aim && this.state.throwables?.find(t => t?.id === this.aim!.itemId);
  }
  private aimAt(aim?: ThrowAim) {
    this.aim = aim;
    this.projected = aim && resolveThrow(this.state, aim, this.loadout);
    this.onChange();
    return true;
  }
  beginThrow(itemId: string) {
    const item = this.state.throwables?.find(t => t?.id === itemId);
    if (!item || this.state.phase !== 'planning' || this.canAdvance) return false;
    if (this.aim?.itemId === itemId) return this.cancelThrow();
    const target = this.state.enemies.find(e => e.hp > 0 && e.id === this.state.targetId);
    return this.aimAt(item.kind === 'flash' ? { itemId, targetId: this.state.targetId } : { itemId, center: target?.grid?.tile ?? 0 });
  }
  adjustThrow(step: number) {
    const aim = this.aim;
    if (!aim) return false;
    if (aim.center !== undefined) return this.aimTile(Math.max(0, Math.min(MAX_TILE, aim.center + step)));
    const ids = this.state.enemies.filter(e => e.hp > 0).map(e => e.id);
    const next = ids[(ids.indexOf(aim.targetId!) + ids.length + step) % ids.length];
    return !!next && this.selectTarget(next);
  }
  aimTile(center: number) {
    return this.aim?.center !== undefined && Number.isInteger(center) && center >= 0 && center <= MAX_TILE &&
      this.aimAt({ itemId: this.aim.itemId, center });
  }
  cancelThrow() { return !!this.aim && this.aimAt(); }
  confirmThrow(itemId: string) {
    const aim = this.aim;
    if (!aim || itemId !== aim.itemId || this.state.phase !== 'planning' || !throwTargets(this.state, aim).valid) return false;
    const next = resolveThrow(this.state, aim, this.loadout);
    if (this.state === next || !this.immediate({ throwAim: aim })) return false;
    this.state = next;
    this.aim = this.projected = undefined;
    this.notice = '';
    if (this.pendingForm && !canChooseForm(next, this.pendingForm)) this.pendingForm = undefined;
    this.onChange();
    return true;
  }

  draft(selected: number): CombatDraft {
    return { targetId: this.state.targetId, slots: [...this.reservations], selected,
      ...(this.reserveId !== undefined && { reserveId: this.reserveId }),
      ...(this.armedId !== undefined && { dischargeId: this.armedId }) };
  }
  restoreDraft(draft?: CombatDraft) {
    if (!draft || !this.tactical || !Array.isArray(draft.slots)) return 0;
    this.state = selectStartingTarget(this.state, draft.targetId);
    const used = new Set<number>();
    const hand = this.state.deck!.hand;
    for (let cell = 0; cell < this.slots.length; cell++) {
      const copy = hand.find(c => c.id === draft.slots[cell]);
      if (!copy || used.has(copy.id) || !this.plan.edit(cell, copy.round, this.state.remainingAmmo)) continue;
      used.add(copy.id);
      this.reservations[cell] = copy.id;
    }
    this.reserveId = draft.reserveId;
    this.armedId = draft.dischargeId;
    this.validateChoices();
    return Number.isSafeInteger(draft.selected) && this.slots[draft.selected!] !== undefined ? draft.selected! : 0;
  }

  private validateChoices() {
    this.notice = '';
    if (this.reserveId !== undefined && !this.physicalPlan({ reserveId: this.reserveId })) {
      this.reserveId = undefined;
      this.notice = '마지막 장전탄 변경 · 이월 해제';
    }
    if (this.armedId !== undefined && (!this.showDischarge || !this.physicalPlan())) {
      this.armedId = undefined;
      this.notice = [this.notice, '방출 해제'].filter(Boolean).join(' · ');
    }
  }

  // 자동으로 비워진 칸이 있으면 직전에 의도한 완성 탄창을 다른 시험의 시작 레시피로 사용한다.
  currentBuild(): BuildPreset | undefined {
    const capacity = this.plan.openingCapacity;
    const rounds = capacity === this.slots.length ? this.plan.locked ?? this.intended : this.history[0]?.magazine;
    if (!rounds || rounds.length !== capacity) return;
    const build = structuredClone(this.starting.build);
    build.attachments = { ...this.loadout };
    build.magazine = [...rounds];
    if (this.modified) {
      build.id = 'custom-build';
      build.name = '사용자 빌드';
      build.recipes = [];
    }
    return build;
  }

  private edited(preserveRecipe = false) {
    if (this.tactical) this.validateChoices();
    if (this.armedCell !== undefined && !this.canDischarge(this.armedCell)) this.armedCell = undefined;
    this.modified = true;
    const previous = preserveRecipe && this.intended?.length === this.slots.length ? this.intended : undefined;
    this.intended = this.plan.locked ?? previous;
    this.onChange();
    return true;
  }

  private changedEquipment() {
    // 첫 발사 전 시험장에서는 원래 배치에서 다시 계산해 장착을 번갈아도 개전 효과가 누적되지 않는다.
    if (!this.state.hasFired) {
      this.state = startLabEncounter(this.starting.stage, this.starting.build.ownedAmmo, this.state.targetId,
        this.entryHp, this.mutations, this.era, this.loadout);
    }
    return this.edited(true);
  }
  equip(slot: AttachmentSlot, id?: AttachmentId) {
    return !this.state.deck && this.state.phase === 'planning' && this.plan.equip(slot, id, this.state.remainingAmmo) && this.changedEquipment();
  }
  setLevel(id: AttachmentId, level: number) {
    return !this.state.deck && this.entryHp === undefined && this.state.phase === 'planning'
      && this.plan.setLevel(id, level) && this.changedEquipment();
  }
  clearAttachments() {
    if (this.state.deck || this.state.phase !== 'planning') return false;
    this.plan.setLoadout({}, this.state.remainingAmmo);
    return this.changedEquipment();
  }
  private remember(slots = this.slots) {
    if (this.state.deck) this.undoStack.push({ slots, ids: [...this.reservations], armed: this.armedCell,
      armedId: this.armedId, reserveId: this.reserveId });
  }
  undo() {
    if (!this.canUndo) return false;
    const prior = this.undoStack.pop()!;
    this.plan.slots = prior.slots;
    this.reservations = prior.ids;
    this.armedCell = prior.armed;
    this.armedId = prior.reserveId !== this.reserveId && prior.armedId === this.reserveId ? undefined : prior.armedId;
    this.reserveId = prior.reserveId;
    return this.edited();
  }
  edit(index: number, round: Round | null, copyId?: number) {
    if (!this.canEdit) return false;
    if (this.state.deck?.physical && round && copyId === undefined) return false;
    const previous = this.slots;
    const copy = this.state.deck?.hand.find(c => c.round === round && (copyId === undefined || copyId === c.id)
      && this.reservedCell(c.id) < 0);
    if (this.state.deck && round && !copy) return false;
    if (!this.plan.edit(index, round, this.state.remainingAmmo)) return false;
    if (this.state.deck) {
      this.remember(previous);
      this.reservations[index] = copy?.id ?? null;
    }
    if (this.armedCell === index) this.armedCell = undefined;
    return this.edited();
  }
  moveReserved(from: number, to: number) {
    const id = this.reservations[from];
    if (!this.canEdit || id == null || from === to || this.slots[to] === undefined) return false;
    this.remember();
    const next = [...this.slots];
    next[to] = next[from]!;
    next[from] = null;
    this.plan.slots = Object.freeze(next);
    this.reservations[to] = id;
    this.reservations[from] = null;
    if (this.armedCell === to) this.armedCell = undefined;
    else if (this.armedCell === from) this.armedCell = to;
    return this.edited();
  }
  swap(a: number, b: number) {
    if (!this.canEdit || this.slots[a] === undefined || this.slots[b] === undefined) return false;
    this.remember();
    this.plan.swap(a, b);
    if (this.state.deck) [this.reservations[a], this.reservations[b]] = [this.reservations[b]!, this.reservations[a]!];
    if (this.armedCell === a) this.armedCell = b;
    else if (this.armedCell === b) this.armedCell = a;
    return this.edited();
  }
  clearMagazine() {
    if (!this.canEdit) return false;
    this.remember();
    this.plan.clear();
    this.reservations.fill(null);
    return this.edited();
  }
  loadRecipe(rounds: readonly Round[]) {
    if (this.state.deck || this.state.phase !== 'planning' || !this.plan.load(rounds, this.state.remainingAmmo)) return false;
    this.armedCell = undefined;
    this.intended = this.plan.locked ?? undefined;
    if (!this.starting.build.magazine.every((r, i) => r === rounds[i])) this.modified = true;
    this.onChange();
    return true;
  }
  selectTarget(id: string) {
    if (this.aim) {
      const enemy = this.state.enemies.find(e => e.id === id && e.hp > 0);
      if (!enemy) return false;
      return this.aim.center === undefined ? this.aimAt({ itemId: this.aim.itemId, targetId: id })
        : this.aimTile(enemy.grid?.tile ?? 0);
    }
    const next = selectStartingTarget(this.state, id);
    if (next === this.state) return false;
    this.state = next;
    this.onChange();
    return true;
  }

  private lockPlan(slots = this.slots, replaced?: number, candidateId?: number, forecast = true, wait?: 'pass' | 'advance' | 'forceCool') {
    if (wait) slots = [];
    const state = forecast ? this.forecastState : this.state;
    const magazine = slots.filter(r => isRoundForEra(r, this.era));
    const cell = this.armedCell;
    const armed = !this.tactical && !wait && this.showDischarge && cell !== undefined && cell !== replaced && dischargeEligible(slots, cell);
    const cells = slots.flatMap((r, i) => r ? [i] : []);
    const choice: Omit<VolleyInput, 'magazine' | 'targetId'> = {
      ...((this.tactical || (wait !== 'forceCool' && (this.state.boss || this.state.rules === D))) && { cells }),
      ...(armed && { dischargeIndex: cells.indexOf(cell) }),
      ...(this.pendingForm && { formChoice: this.pendingForm }) };
    const copyIds = this.state.deck && cells.map(i => i === replaced ? candidateId! : this.reservations[i]!);
    let order = cells;
    if (wait && (this.tactical || wait !== 'pass')) choice[wait] = true;
    if (this.tactical && !wait) {
      const plan = (extra?: Pick<VolleyInput, 'reserveId' | 'dischargeId'>) =>
        firingPlan(state, this.slots.length, magazine, { ...choice, copyIds, ...extra });
      if (this.reserveId !== undefined && plan({ reserveId: this.reserveId })) choice.reserveId = this.reserveId;
      if (this.armedId !== undefined && plan({ dischargeId: this.armedId })) choice.dischargeId = this.armedId;
      order = plan()?.entries.map(e => e.cell ?? -1) ?? [];
    }
    const volley = resolveLabVolley(state, magazine, { ...this.loadout }, this.era, { ...choice, copyIds, forecast });
    return { magazine, order, choice, volley };
  }

  previewEdit(index: number, round: Round | null, copyId?: number) {
    if (!this.canEdit) return;
    if (this.canCool || (this.state.deck?.physical && round && copyId === undefined)) return;
    const slots = this.plan.candidate(index, round, this.state.remainingAmmo);
    if (!slots) return;
    const copy = this.state.deck?.hand.find(c => c.round === round && (copyId === undefined || copyId === c.id)
      && (this.reservedCell(c.id) < 0 || this.reservedCell(c.id) === index));
    if (this.state.deck && round && !copy) return;
    const { order, volley } = this.lockPlan(slots, index, copy?.id);
    return { slots, order, frames: [...volley] };
  }

  private lastPreview?: { state: CombatController['state']; key: string; frames: LabFrame[] };
  preview() {
    if (this.forecastState.phase !== 'planning') return [];
    const wait = this.tactical && canAdvance(this.forecastState) ? 'advance'
      : this.canCool ? 'forceCool' : !this.canFire && this.state.rules === D && this.canPass ? 'pass' : undefined;
    if (!wait && !this.canFire) return [];
    const key = JSON.stringify([this.slots, this.reservations, this.armedCell, this.loadout, this.pendingForm, this.reserveId, this.armedId, this.aim]);
    if (this.state.deck?.physical && this.lastPreview?.state === this.state && this.lastPreview.key === key) return this.lastPreview.frames;
    const frames = [...this.lockPlan(this.slots, undefined, undefined, true, wait).volley];
    if (this.state.deck?.physical) this.lastPreview = { state: this.state, key, frames };
    return frames;
  }

  pass() { return this.canPass && this.commitVolley('pass'); }
  cool() { return this.canCool && this.commitVolley('forceCool'); }
  advance() { return this.canAdvance && this.commitVolley('advance'); }
  fire() { return this.canFire && this.commitVolley(); }

  private commitVolley(wait?: 'pass' | 'advance' | 'forceCool') {
    if (this.aim) return false;
    const { magazine: locked, order, choice, volley } = this.lockPlan(this.slots, undefined, undefined, false, wait);
    const input: VolleyInput = { targetId: this.state.targetId, magazine: [...locked], ...choice,
      ...(this.state.deck && { turn: this.state.turns, copyIds: wait ? [] : this.copyIds,
        ...(!this.tactical && this.state.deck.exchanged !== undefined && { exchangeId: this.state.deck.exchanged }) }) };
    if (this.tactical && this.commit?.(input) === false) return false;
    this.pendingForm = undefined;
    const action: (typeof this.history)[number] = { ...input, attachments: { ...this.loadout }, fired: [] };
    this.priorChamber = this.state.deck?.chamber;
    this.committedReservation = choice.reserveId;
    this.reserveId = this.armedId = undefined;
    this.notice = '';
    this.armedCell = undefined;
    this.undoStack = [];
    this.committedCells = order;
    this.history.push(action);
    this.intended = this.lastMagazine = locked;
    this.frames = [];
    this.speed = 1;
    const generation = ++this.generation;
    const advance = () => {
      if (generation !== this.generation) return;
      this.continuePlayback = undefined;
      while (generation === this.generation) {
        const next = volley.next();
        if (next.done) return;
        const frame = next.value;
        this.frames.push(frame);
        if (frame.kind === 'shot') {
          const { round, damage, chargeEvents, chargeAfter, chargeRateAfter, chargeSpent, shockDamage } = frame.shot;
          action.fired.push({ targetId: frame.targetId, round, damage, chargeEvents, chargeAfter, chargeRateAfter, chargeSpent, shockDamage });
        }
        this.state = frame.state;
        if (frame.kind === 'turn' && this.state.deck) {
          this.committedReservation = undefined;
          this.plan.clear();
          this.reservations.fill(null);
        }
        if (frame.kind === 'cleanup') {
          this.plan.fit(this.state.remainingAmmo, this.state.turns);
          if (this.state.deck) this.reservations = this.slots.map(() => null);
        }
        if (!this.skipping || frame.kind === 'turn' || frame.kind === 'cleanup' ||
            frame.kind === 'victory' || frame.kind === 'defeat') this.onChange(frame.kind);
        if (generation !== this.generation) return;
        const delay = frameDelayMs(frame) / this.speed;
        if (delay > 0) {
          this.continuePlayback = advance;
          this.timer = setTimeout(advance, delay);
          return;
        }
      }
    };
    advance();
    return true;
  }

  reset(setup: LabSetup = this.starting) {
    if (this.deckSeed?.copies && setup !== this.starting) return false;
    if (!validateSetup(setup, this.entryHp !== undefined, this.era, !this.deckSeed?.hpGroup, this.deckSeed) || !setup.stage.enemies.length) return false;
    this.cancel();
    this.starting = structuredClone(setup);
    this.state = startLabEncounter(setup.stage, setup.build.ownedAmmo, setup.targetId, this.entryHp, this.mutations, this.era, setup.build.attachments, this.deckSeed);
    this.plan = new MagazinePlan(setup.build.attachments, setup.build.magazine, this.state.remainingAmmo, this.era);
    this.frames = [];
    this.reservations = this.slots.map(() => null);
    this.undoStack = [];
    this.history = [];
    this.committedCells = [];
    this.lastMagazine = this.intended = undefined;
    this.modified = false;
    this.onChange('reset');
    return true;
  }
  cancel() {
    this.continuePlayback = undefined;
    this.speed = 1;
    this.pendingForm = undefined;
    this.aim = this.projected = this.priorChamber = undefined;
    this.reserveId = this.armedId = this.committedReservation = undefined;
    this.notice = '';
    this.armedCell = undefined;
    ++this.generation;
    clearTimeout(this.timer);
  }
}
