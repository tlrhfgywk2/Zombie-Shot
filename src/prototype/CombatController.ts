import { D } from '../run/operation';
import type { FormChoice } from './metamorphosis';
import type { VolleyInput } from '../run/campaign';
import type { AttachmentSlot } from '../combat/types';
import { isV19OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { overheated } from './tactics';
import { canExchangeCard } from './ammoDeck';
import { allowsPass, canChooseForm, quickExchange, frameDelayMs, startLabEncounter, resolveLabVolley, selectStartingTarget, type LabFrame } from './labEncounter';
import type { LabSetup, BuildPreset } from './labPresets';
import type { MutationId } from './mutations';
import { matchesHand, type DeckSeed } from './ammoDeck';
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
  private reservations: (number | null)[] = [];
  private undoStack: { slots: MagazinePlan['slots']; ids: (number | null)[]; armed?: number }[] = [];
  get canUndo() { return this.state.phase === 'planning' && this.undoStack.length > 0; }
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

  get canPass() { return allowsPass(this.state) && !this.slots.some(Boolean); }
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

  constructor(setup: LabSetup, private readonly onChange: (kind?: LabFrame['kind'] | 'reset') => void,
    private readonly entryHp?: number, private readonly mutations: readonly MutationId[] = [], readonly era: BalanceEra = 'current',
    private readonly deckSeed?: DeckSeed) {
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
  get canCool() { return this.state.phase === 'planning' && overheated(this.state); }
  get canExchange() {
    if (this.state.rules === D && this.canCool) return false;
    const { deck, perks, phase } = this.state;
    return phase === 'planning' && !!deck && !!perks?.includes('quick') && canExchangeCard(deck)
      && deck.hand.some(c => this.reservedCell(c.id) < 0);
  }
  exchange(id: number) {
    if (!this.canExchange) return false;
    const next = quickExchange(this.state, id, this.copyIds);
    if (next === this.state) return false;
    this.state = next;
    this.undoStack = [];
    return this.edited();
  }
  copyAt(cell: number) {
    return this.state.deck?.hand.find(c => c.id === this.reservations[cell]);
  }
  get canFire() {
    if (this.state.phase !== 'planning' || this.canCool) return false;
    const magazine = this.slots.filter(r => isRoundForEra(r, this.era));
    return magazine.length > 0 && (this.state.deck ? matchesHand(this.state.deck, magazine, this.copyIds)
      : canReserve(this.state.remainingAmmo, this.slots, this.era));
  }
  get showDischarge() {
    return isV19OrLater(this.era) && !this.canCool && this.state.phase === 'planning' && rawCharge(this.state.weaponCharge) > 0n;
  }
  get dischargeCell() { return this.armedCell; }
  canDischarge(cell: number) {
    return this.showDischarge && (this.armedCell === undefined || this.armedCell === cell) && dischargeEligible(this.slots, cell);
  }
  toggleDischarge(cell: number) {
    if (!this.canDischarge(cell)) return false;
    this.remember();
    this.armedCell = this.armedCell === cell ? undefined : cell;
    this.onChange();
    return true;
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
    if (this.state.deck) this.undoStack.push({ slots, ids: [...this.reservations], armed: this.armedCell });
  }
  undo() {
    if (!this.canUndo) return false;
    const prior = this.undoStack.pop()!;
    this.plan.slots = prior.slots;
    this.reservations = prior.ids;
    this.armedCell = prior.armed;
    return this.edited();
  }
  edit(index: number, round: Round | null, copyId?: number) {
    if (this.state.phase !== 'planning') return false;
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
    if (this.state.phase !== 'planning' || id == null || from === to || this.slots[to] === undefined) return false;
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
    if (this.state.phase !== 'planning' || this.slots[a] === undefined || this.slots[b] === undefined) return false;
    this.remember();
    this.plan.swap(a, b);
    if (this.state.deck) [this.reservations[a], this.reservations[b]] = [this.reservations[b]!, this.reservations[a]!];
    if (this.armedCell === a) this.armedCell = b;
    else if (this.armedCell === b) this.armedCell = a;
    return this.edited();
  }
  clearMagazine() {
    if (this.state.phase !== 'planning') return false;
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
    const next = selectStartingTarget(this.state, id);
    if (next === this.state) return false;
    this.state = next;
    this.onChange();
    return true;
  }

  private lockPlan(slots = this.slots, replaced?: number, candidateId?: number, forecast = true) {
    const magazine = slots.filter(r => isRoundForEra(r, this.era));
    const cell = this.armedCell;
    const armed = this.showDischarge && cell !== undefined && cell !== replaced && dischargeEligible(slots, cell);
    const cells = slots.flatMap((r, i) => r ? [i] : []);
    const choice = { ...((this.state.boss || this.state.rules === D) && { cells }), ...(armed && { dischargeIndex: cells.indexOf(cell) }),
      ...(this.pendingForm && { formChoice: this.pendingForm }) };
    const copyIds = this.state.deck && cells.map(i => i === replaced ? candidateId! : this.reservations[i]!);
    const volley = resolveLabVolley(this.state, magazine, { ...this.loadout }, this.era, { ...choice, copyIds, forecast });
    return { magazine, cells, choice, volley };
  }

  previewEdit(index: number, round: Round | null, copyId?: number) {
    if (this.state.phase !== 'planning') return;
    if (this.canCool || (this.state.deck?.physical && round && copyId === undefined)) return;
    const slots = this.plan.candidate(index, round, this.state.remainingAmmo);
    if (!slots) return;
    const copy = this.state.deck?.hand.find(c => c.round === round && (copyId === undefined || copyId === c.id)
      && (this.reservedCell(c.id) < 0 || this.reservedCell(c.id) === index));
    if (this.state.deck && round && !copy) return;
    return { slots, frames: [...this.lockPlan(slots, index, copy?.id).volley] };
  }

  private lastPreview?: { state: CombatController['state']; key: string; frames: LabFrame[] };
  preview() {
    if (!this.canFire && !this.canCool && !(this.state.rules === D && this.canPass)) return [];
    const key = JSON.stringify([this.slots, this.reservations, this.armedCell, this.loadout, this.pendingForm]);
    if (this.state.deck?.physical && this.lastPreview?.state === this.state && this.lastPreview.key === key) return this.lastPreview.frames;
    const frames = this.canCool
      ? [...resolveLabVolley(this.state, [], this.loadout, this.era, { forceCool: true, copyIds: [], forecast: true, ...(this.pendingForm && { formChoice: this.pendingForm }) })]
      : [...this.lockPlan().volley];
    if (this.state.deck?.physical) this.lastPreview = { state: this.state, key, frames };
    return frames;
  }

  pass() { return this.canPass && this.commitVolley(false); }
  cool() { return this.canCool && this.commitVolley(true); }
  fire() { return this.canFire && this.commitVolley(false); }

  private commitVolley(forceCool: boolean) {
    const { magazine: locked, cells, choice, volley } = forceCool
      ? { magazine: [], cells: [], choice: { forceCool: true as const, ...(this.pendingForm && { formChoice: this.pendingForm }) },
        volley: resolveLabVolley(this.state, [], this.loadout, this.era, { forceCool: true, copyIds: [], ...(this.pendingForm && { formChoice: this.pendingForm }) }) }
      : this.lockPlan(this.slots, undefined, undefined, false);
    this.pendingForm = undefined;
    const action: (typeof this.history)[number] = { targetId: this.state.targetId, magazine: [...locked], ...choice,
      ...(this.state.deck && { turn: this.state.turns, copyIds: forceCool ? [] : this.copyIds,
        ...(this.state.deck.exchanged !== undefined && { exchangeId: this.state.deck.exchanged }) }), attachments: { ...this.loadout }, fired: [] };
    this.armedCell = undefined;
    this.undoStack = [];
    this.committedCells = cells;
    this.history.push(action);
    this.intended = this.lastMagazine = locked;
    this.frames = [];
    const generation = ++this.generation;
    const advance = () => {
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
          this.plan.clear();
          this.reservations.fill(null);
        }
        if (frame.kind === 'cleanup') {
          this.plan.fit(this.state.remainingAmmo, this.state.turns);
          if (this.state.deck) this.reservations = this.slots.map(() => null);
        }
        this.onChange(frame.kind);
        if (generation !== this.generation) return;
        const delay = frameDelayMs(frame);
        if (delay > 0) {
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
    this.pendingForm = undefined;
    this.armedCell = undefined;
    ++this.generation;
    clearTimeout(this.timer);
  }
}
