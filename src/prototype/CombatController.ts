import type { AttachmentSlot } from '../combat/types';
import type { BalanceEra } from '../data/previousAttachmentBalance';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { frameDelayMs, startLabEncounter, resolveLabVolley, selectStartingTarget, type LabFrame } from './labEncounter';
import type { LabSetup, BuildPreset } from './labPresets';
import type { MutationId } from './mutations';
import { canReserve } from './labStock';
import { validateSetup } from './labStorage';
import { MagazinePlan } from './MagazinePlan';
import { dischargeEligible, isRoundForEra, type Round } from './rules';
import { rawCharge, type ExactAmount } from './weaponCharge';

export class CombatController {
  private starting: LabSetup;
  state: ReturnType<typeof startLabEncounter>;
  private plan: MagazinePlan;
  private armedCell?: number;
  get slots() { return this.plan.slots; }
  get loadout() { return this.plan.loadout; }
  get snapshot() { return structuredClone(this.starting); }
  committedCells: number[] = [];
  lastMagazine?: readonly Round[];
  private intended?: readonly Round[];
  modified = false;
  history: { targetId: string; magazine: Round[]; dischargeIndex?: number; attachments: LoadoutSnapshot; fired: { targetId: string; round: Round; damage: ExactAmount }[] }[] = [];
  frames: LabFrame[] = [];
  private generation = 0;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(setup: LabSetup, private readonly onChange: (kind?: LabFrame['kind'] | 'reset') => void,
    private readonly entryHp?: number, private readonly mutations: readonly MutationId[] = [], readonly era: BalanceEra = 'current') {
    if (!validateSetup(setup, entryHp !== undefined, this.era) || !setup.stage.enemies.length) throw new Error('시작 배치를 확인하세요.');
    this.starting = structuredClone(setup);
    this.state = startLabEncounter(setup.stage, setup.build.ownedAmmo, setup.targetId, this.entryHp, this.mutations, this.era, setup.build.attachments);
    this.plan = new MagazinePlan(setup.build.attachments, setup.build.magazine, this.state.remainingAmmo, this.era);
  }

  get shots() { return this.frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []); }
  get echoes() { return this.frames.flatMap(f => f.kind === 'echo' ? [f.echo] : []); }
  get canFire() { return this.state.phase === 'planning' && this.slots.some(r => isRoundForEra(r, this.era)) && canReserve(this.state.remainingAmmo, this.slots, this.era); }
  get showDischarge() {
    return this.era === 'current' && this.state.phase === 'planning' && rawCharge(this.state.weaponCharge) > 0n;
  }
  get dischargeCell() { return this.armedCell; }
  canDischarge(cell: number) {
    return this.showDischarge && (this.armedCell === undefined || this.armedCell === cell) && dischargeEligible(this.slots, cell);
  }
  toggleDischarge(cell: number) {
    if (!this.canDischarge(cell)) return false;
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
    return this.state.phase === 'planning' && this.plan.equip(slot, id, this.state.remainingAmmo) && this.changedEquipment();
  }
  setLevel(id: AttachmentId, level: number) {
    return this.entryHp === undefined && this.state.phase === 'planning'
      && this.plan.setLevel(id, level) && this.changedEquipment();
  }
  clearAttachments() {
    if (this.state.phase !== 'planning') return false;
    this.plan.setLoadout({}, this.state.remainingAmmo);
    return this.changedEquipment();
  }
  edit(index: number, round: Round | null) {
    if (this.state.phase !== 'planning' || !this.plan.edit(index, round, this.state.remainingAmmo)) return false;
    if (this.armedCell === index) this.armedCell = undefined;
    return this.edited();
  }
  swap(a: number, b: number) {
    if (this.state.phase !== 'planning' || !this.plan.swap(a, b)) return false;
    if (this.armedCell === a) this.armedCell = b;
    else if (this.armedCell === b) this.armedCell = a;
    return this.edited();
  }
  clearMagazine() {
    if (this.state.phase !== 'planning') return false;
    this.plan.clear();
    return this.edited();
  }
  loadRecipe(rounds: readonly Round[]) {
    if (this.state.phase !== 'planning' || !this.plan.load(rounds, this.state.remainingAmmo)) return false;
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

  private lockPlan(slots = this.slots, replaced?: number) {
    const magazine = slots.filter(r => isRoundForEra(r, this.era));
    const cell = this.armedCell;
    const armed = this.showDischarge && cell !== undefined && cell !== replaced && dischargeEligible(slots, cell);
    const cells = slots.flatMap((r, i) => r ? [i] : []);
    const choice = armed ? { dischargeIndex: cells.indexOf(cell) } : {};
    const volley = resolveLabVolley(this.state, magazine, { ...this.loadout }, this.era, choice);
    return { magazine, cells, choice, volley };
  }

  previewEdit(index: number, round: Round | null) {
    if (this.state.phase !== 'planning') return;
    const slots = this.plan.candidate(index, round, this.state.remainingAmmo);
    if (!slots) return;
    return { slots, frames: [...this.lockPlan(slots, index).volley] };
  }

  preview() {
    return this.canFire ? [...this.lockPlan().volley] : [];
  }

  fire() {
    if (!this.canFire) return false;
    const { magazine: locked, cells, choice, volley } = this.lockPlan();
    const action: (typeof this.history)[number] = { targetId: this.state.targetId, magazine: [...locked], ...choice, attachments: { ...this.loadout }, fired: [] };
    this.armedCell = undefined;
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
        if (frame.kind === 'shot') action.fired.push({targetId:frame.targetId, round:frame.shot.round, damage:frame.shot.damage});
        this.state = frame.state;
        if (frame.kind === 'cleanup') this.plan.fit(this.state.remainingAmmo, this.state.turns);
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
    if (!validateSetup(setup, this.entryHp !== undefined, this.era) || !setup.stage.enemies.length) return false;
    this.cancel();
    this.starting = structuredClone(setup);
    this.state = startLabEncounter(setup.stage, setup.build.ownedAmmo, setup.targetId, this.entryHp, this.mutations, this.era, setup.build.attachments);
    this.plan = new MagazinePlan(setup.build.attachments, setup.build.magazine, this.state.remainingAmmo, this.era);
    this.frames = [];
    this.history = [];
    this.committedCells = [];
    this.lastMagazine = this.intended = undefined;
    this.modified = false;
    this.onChange('reset');
    return true;
  }
  cancel() {
    this.armedCell = undefined;
    ++this.generation;
    clearTimeout(this.timer);
  }
}
