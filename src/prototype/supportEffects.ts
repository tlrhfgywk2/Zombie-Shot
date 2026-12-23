import type { BalanceEra } from '../data/previousAttachmentBalance';
import { ammoForEra, isRoundForEra, type SupportRound } from './ammoCatalog';

export interface SupportActivation {
  index: number;
  round: SupportRound;
  value: number;
  heatBefore: number;
  heatAfter: number;
  applied: boolean;
  note: string;
}

export class SupportEffects {
  readonly activated = new Set<SupportRound>();
  readonly pending = new Map<SupportRound, SupportActivation>();
  attacks = 0;
  prepared = 0;
  constructor(public bank: number, private readonly retainFailedTypes = false, private readonly era: BalanceEra = 'current') {}

  activate(round: SupportRound, index: number, heat: number): SupportActivation {
    if (!isRoundForEra(round, this.era)) throw new RangeError('해당 판본에서 사용할 수 없는 지원탄입니다.');
    const cost = round === 'heat_charge_round' ? Math.min(20, Math.floor(heat / 2)) : 0;
    const value = round === 'heat_charge_round' ? Math.floor(cost * 1.5)
      : round === 'bank_round' ? Math.min(18, this.attacks * 6) : 1;
    const previous = this.pending.get(round);
    const reason = round === 'lead_round' && index !== 0 ? '첫 탄 조건 불충족'
      : !value ? (round === 'bank_round' ? '앞선 공격 없음' : '사용할 열 없음')
      : previous && previous.value >= value ? '중복 · 추가 효과 없음' : '';
    const activation = { index, round, value, heatBefore: heat, heatAfter: heat - (reason ? 0 : cost),
      applied: !reason, note: reason || ((round === 'bank_round' || round === 'heat_charge_round') ? '+' + value : ammoForEra(this.era)[round].summary) };
    if (this.retainFailedTypes || !reason) this.activated.add(round);
    if (!reason) {
      this.pending.set(round, activation);
      if (round === 'bank_round') this.prepared = value;
    }
    return activation;
  }
  consumeAttack(waitForSpecial = false) {
    this.attacks++;
    this.bank = 0;
    for (const round of this.pending.keys()) {
      if (waitForSpecial && round === 'preserve_round') continue;
      if (ammoForEra(this.era)[round].scope === '다음 탄') this.pending.delete(round);
    }
  }
}
