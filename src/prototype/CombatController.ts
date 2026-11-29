import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentSlot } from '../combat/types';
import { isAttachmentCompatible, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { defaultScenario, isRound, lockMagazine, P220, resolveVolley, startEncounter, validScenario } from './rules';
import type { EchoHit, Frame, Round, Scenario, Shot } from './rules';

export class CombatController {
  private scenario: Scenario = { ...defaultScenario };
  state = startEncounter(this.scenario);
  slots: readonly (Round | null)[] = Object.freeze(Array<Round>(P220.capacity).fill('standard'));
  private equipment: Readonly<LoadoutSnapshot> = Object.freeze({});
  get loadout() { return this.equipment; }
  private storedSlots: (Round | null)[] = [];
  turn?: Extract<Frame, { kind: 'turn' }>;
  shots: Shot[] = [];
  echoes: EchoHit[] = [];
  private generation = 0;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(private readonly onChange: (event?: Frame['kind'] | 'reset') => void) {}

  equip(slot: AttachmentSlot, id?: AttachmentId): boolean {
    if (id && !isAttachmentCompatible(id, 'p220', slot)) return false;
    const next = { ...this.loadout };
    if (id) next[slot] = id;
    else delete next[slot];
    return this.setLoadout(next);
  }

  clearAttachments(): boolean { return this.setLoadout({}); }

  private setLoadout(next: LoadoutSnapshot): boolean {
    if (this.state.phase !== 'planning') return false;
    this.equipment = Object.freeze(next);
    const capacity = getMagazineCapacity(next);
    if (capacity !== this.slots.length) {
      const arranged = [...this.slots, ...this.storedSlots];
      this.storedSlots = arranged.slice(capacity);
      this.slots = Object.freeze(Array.from({ length: capacity }, (_, i) => arranged[i] ?? null));
    }
    this.onChange();
    return true;
  }

  private plannedVolley() {
    if (this.state.phase !== 'planning') return;
    const locked = lockMagazine(this.slots, getMagazineCapacity(this.loadout));
    if (locked) return resolveVolley(this.state, locked, this.loadout);
  }

  preview(): Frame[] { return Array.from(this.plannedVolley() ?? []); }

  edit(index: number, round: Round | null): boolean {
    if (this.state.phase !== 'planning' || !Number.isInteger(index) || index < 0 || index >= this.slots.length) return false;
    if (round !== null && !isRound(round)) return false;
    this.slots = Object.freeze(this.slots.map((old, i) => i === index ? round : old));
    this.onChange();
    return true;
  }

  clearMagazine(): boolean {
    if (this.state.phase !== 'planning') return false;
    this.storedSlots = [];
    this.slots = Object.freeze(this.slots.map(() => null));
    this.onChange();
    return true;
  }

  fire(): boolean {
    const volley = this.plannedVolley();
    if (!volley) return false;
    const generation = ++this.generation;
    this.state = { ...this.state, phase: 'firing' };
    this.turn = undefined;
    this.shots = [];
    this.echoes = [];
    const advance = () => {
      while (generation === this.generation) {
        const next = volley.next();
        if (next.done) return;
        const event = next.value;
        this.state = event.state;
        if (event.kind === 'shot') this.shots.push(event.shot);
        if (event.kind === 'turn') this.turn = event;
        if (event.kind === 'echo') this.echoes.push(event.echo);
        this.onChange(event.kind);
        if (generation !== this.generation) return;
        // 치명타와 접촉의 종결 판정은 같은 호출에서 끝낸다.
        if (((event.kind === 'shot' || event.kind === 'echo') && this.state.hp > 0) || (event.kind === 'approach' && this.state.distance > 0)) {
          this.timer = setTimeout(advance, event.kind === 'approach' ? 500 : 300);
          return;
        }
      }
    };
    advance();
    return true;
  }

  reset(scenario: Scenario = this.scenario): boolean {
    if (!validScenario(scenario)) return false;
    ++this.generation;
    clearTimeout(this.timer);
    this.scenario = { ...scenario };
    this.state = startEncounter(scenario);
    this.turn = undefined;
    this.shots = [];
    this.echoes = [];
    this.onChange('reset');
    return true;
  }
}
