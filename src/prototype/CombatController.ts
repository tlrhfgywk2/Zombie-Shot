import type { AttachmentSlot } from '../combat/types';
import type { AttachmentId, LoadoutSnapshot } from '../data/attachmentDefinitions';
import { frameDelayMs, startLabEncounter, resolveLabVolley, selectStartingTarget, setMissionParticipation, type LabFrame } from './labEncounter';
import type { LabSetup, BuildPreset } from './labPresets';
import type { MissionDefinition } from './combatMission';
import { canReserve } from './labStock';
import { validateSetup } from './labStorage';
import { MagazinePlan } from './MagazinePlan';
import { isRound, type Round } from './rules';

export class CombatController {
  private starting: LabSetup;
  state: ReturnType<typeof startLabEncounter>;
  private plan: MagazinePlan;
  get slots() { return this.plan.slots; }
  get loadout() { return this.plan.loadout; }
  get snapshot() { return structuredClone(this.starting); }
  committedCells: number[] = [];
  lastMagazine?: readonly Round[];
  private intended?: readonly Round[];
  modified = false;
  history: { targetId: string; magazine: Round[]; attachments: LoadoutSnapshot; fired: { targetId: string; round: Round; damage: number }[] }[] = [];
  frames: LabFrame[] = [];
  private generation = 0;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(setup: LabSetup, private readonly onChange: (kind?: LabFrame['kind'] | 'reset') => void,
    private readonly entryHp?: number, private readonly mission?: MissionDefinition) {
    if (!validateSetup(setup, entryHp !== undefined) || !setup.stage.enemies.length) throw new Error('시작 배치를 확인하세요.');
    this.starting = structuredClone(setup);
    this.state = startLabEncounter(setup.stage, setup.build.ownedAmmo, setup.targetId, this.entryHp, this.mission);
    this.plan = new MagazinePlan(setup.build.attachments, setup.build.magazine, this.state.remainingAmmo);
  }

  get shots() { return this.frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []); }
  get echoes() { return this.frames.flatMap(f => f.kind === 'echo' ? [f.echo] : []); }
  get canFire() { return this.state.phase === 'planning' && this.slots.some(isRound) && canReserve(this.state.remainingAmmo, this.slots); }

  // 자동으로 비워진 칸이 있으면 직전에 의도한 완성 탄창을 다른 시험의 시작 레시피로 사용한다.
  currentBuild(): BuildPreset | undefined {
    const rounds = this.plan.locked ?? this.intended;
    if (!rounds || rounds.length !== this.slots.length) return;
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

  private edited(ok = true, preserveRecipe = false) {
    if (ok) {
      this.modified = true;
      const previous = preserveRecipe && this.intended?.length === this.slots.length ? this.intended : undefined;
      this.intended = this.plan.locked ?? previous;
      this.onChange();
    }
    return ok;
  }

  equip(slot: AttachmentSlot, id?: AttachmentId) {
    return this.state.phase === 'planning' && this.edited(this.plan.equip(slot, id, this.state.remainingAmmo), true);
  }
  clearAttachments() {
    if (this.state.phase !== 'planning') return false;
    this.plan.setLoadout({}, this.state.remainingAmmo);
    return this.edited(true, true);
  }
  edit(index: number, round: Round | null) {
    return this.state.phase === 'planning' && this.edited(this.plan.edit(index, round, this.state.remainingAmmo));
  }
  swap(a: number, b: number) {
    return this.state.phase === 'planning' && this.edited(this.plan.swap(a, b));
  }
  clearMagazine() {
    if (this.state.phase !== 'planning') return false;
    this.plan.clear();
    return this.edited();
  }
  loadRecipe(rounds: readonly Round[]) {
    if (this.state.phase !== 'planning' || !this.plan.load(rounds, this.state.remainingAmmo)) return false;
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

  participate(enabled: boolean) {
    const next = setMissionParticipation(this.state, enabled);
    if (next === this.state) return false;
    this.state = next;
    this.onChange();
    return true;
  }

  preview() {
    const locked = this.slots.filter(isRound);
    return this.canFire ? [...resolveLabVolley(this.state, locked, this.loadout)] : [];
  }

  fire() {
    const locked = this.slots.filter(isRound);
    if (!this.canFire) return false;
    const volley = resolveLabVolley(this.state, locked, { ...this.loadout });
    const action = { targetId:this.state.targetId, magazine:[...locked], attachments:{...this.loadout}, fired:[] as {targetId:string; round:Round; damage:number}[] };
    this.committedCells = this.slots.flatMap((r, i) => r ? [i] : []);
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
        if (frame.kind === 'cleanup') this.plan.fit(this.state.remainingAmmo);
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
    if (!validateSetup(setup, this.entryHp !== undefined) || !setup.stage.enemies.length) return false;
    this.cancel();
    this.starting = structuredClone(setup);
    this.state = startLabEncounter(setup.stage, setup.build.ownedAmmo, setup.targetId, this.entryHp, this.mission);
    this.plan = new MagazinePlan(setup.build.attachments, setup.build.magazine, this.state.remainingAmmo);
    this.frames = [];
    this.history = [];
    this.committedCells = [];
    this.lastMagazine = this.intended = undefined;
    this.modified = false;
    this.onChange('reset');
    return true;
  }
  cancel() {
    ++this.generation;
    clearTimeout(this.timer);
  }
}
