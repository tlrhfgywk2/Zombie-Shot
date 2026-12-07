import { ATTACHMENT_DEFINITIONS, type AttachmentModifier } from '../data/attachmentDefinitions';
import { ammo, type Round } from './rules';
import { DEFAULT_ARENA } from './labArena';
import { EXPLOSION_BALANCE, WEAPON_HEAT_BALANCE } from './combatBalance';

const familyNames = { HEALTH: '체력', WOUND: '상처', IMPACT: '충격', EXPLOSION: '폭발' };
const percent = (fraction: number) => fraction * 100;
const consumption = percent(EXPLOSION_BALANCE.consumption);
const glossary = {
  '기본 피해': '탄약 자체의 직접 타격 피해입니다. 부착물과 탄약 효과를 적용한 뒤 발사 직전의 열과 표적의 취약을 반영합니다.',
  '발열': `한 발의 판정을 마친 뒤 무기에 더해지는 열입니다. 열 1마다 직접 타격 피해가 ${percent(WEAPON_HEAT_BALANCE.damageMultiplierPerPoint)}% 증가하고, 턴이 끝나면 기본적으로 열의 ${percent(WEAPON_HEAT_BALANCE.turnCoolingRate)}%가 식습니다.`,
  '직접 타격': '한 발에 여러 번 타격해도 모두 선택한 표적을 맞힙니다. 표적이 죽으면 그 탄의 남은 타격은 끝나고 다음 탄부터 다른 적을 겨눕니다.',
  '추가 피해': '조건을 만족하면 해당 타격에 더하는 피해입니다. 별도 타격이라고 명시한 경우에만 타격 횟수가 늘어납니다.',
  '탄종': '이름이 같은 탄약을 한 종류로 셉니다. 같은 계열이라도 이름이 다르면 서로 다른 탄종입니다.',
  '탄약 계열': '체력·상처·충격·폭발 중 탄약이 속한 분류입니다. 추격탄은 직전에 실제로 발사한 탄약의 계열을 확인합니다. 복제탄 자체는 체력 계열입니다.',
  '탄창 내 위치': '빈 칸을 건너뛰고 장전한 순서대로 발사합니다. 마지막 탄은 실제 장전한 탄 중 맨 뒤의 탄입니다.',
  '직전 탄약': '이번 탄창에서 바로 앞서 발사한 한 발입니다. 표적이 바뀌어도 이어지며 새 탄창의 첫 발에는 직전 탄약이 없습니다.',
  '취약': '표적이 받는 타격, 폭발, 상처 및 충격 전이 피해를 증가시킵니다. 다시 부여하면 증폭률과 지속 시간이 갱신되며, 적 행동이 끝날 때 남은 턴이 하나 줄어듭니다.',
  '상처': '표적이 피해를 받을 때마다 쌓인 상처만큼 추가 피해를 받습니다. 상처는 타격으로 소모되지 않으며 턴 끝에 절반만 남습니다(소수점 버림).',
  '충격 전이': '이번 턴 같은 적을 맞힌 직전 타격의 최종 피해에 전이율을 곱해 내림한 뒤 이번 타격에 더합니다. 두 타격 중 높은 전이율을 쓰며, 반향도 타격으로 셉니다. 폭발·자폭·환경 피해는 이 기록에 포함되지 않습니다.',
  '폭발치': '감염체마다 따로 쌓이는 수치입니다. 턴이 지나도 남아 있다가 다음 탄이 그 적을 맞히면 한 번 기폭합니다. 직접 피해가 없는 취약탄도 기폭할 수 있습니다. 복제할 원본이 없는 복제탄은 기폭하지 않습니다. 주변 적에게 폭발치가 쌓이거나 폭발 피해가 닿아도 연쇄 기폭하지 않습니다.',
  '기폭': `직접 타격이 끝나면 발사 전 표적의 폭발치만큼 표적과 범위 안의 다른 생존 감염체에게 폭발 피해를 줍니다. 폭발에는 각 적의 취약과 상처가 적용됩니다. 표적이 직접 타격으로 죽어도 폭발합니다. 살아남은 표적은 기본적으로 기존 폭발치의 ${consumption}%를 소모하고 남은 값을 내림합니다. 주변 적의 기존 폭발치는 소모하지 않습니다. 마지막으로 생존자에게 이번 탄의 폭발치를 더합니다.`,
} as const;
type Keyword = keyof typeof glossary;
type Effect = { text: string; terms: Keyword[] };
const effect = (text: string, ...terms: Keyword[]): Effect => ({ text, terms });

function wound(value: number) {
  return effect(`사격 후 살아남은 표적에게 상처를 ${value}만큼 쌓습니다.`, '상처');
}
function stack(value: number) {
  return effect(`사격 후 살아남은 표적의 폭발치를 ${value}만큼 높입니다.`, '폭발치', '기폭');
}
function transfer(id: 'pulse_round' | 'conduit_round') {
  const round = ammo[id];
  const hits = 'hits' in round
    ? Array.from({ length: round.hits }, (_, i) => `${i + 1}타`).join(' → ')
    : round.name;
  return effect(`직전 타격 → ${hits} → 다음 타격\n같은 턴에 같은 적을 맞히면 피해의 ${round.transferBps / 100}%씩 넘깁니다.`, '충격 전이');
}
const effects = {
  standard: () => effect('표적을 한 번 타격합니다.', '직접 타격'),
  reinforced: () => effect('표적을 한 번 타격합니다.', '직접 타격'),
  follow_up: () => effect(`직전 탄약의 직접 타격 피해 합계 중 ${percent(ammo.follow_up.previousRatio)}%를 이번 탄의 기본 피해에 더합니다.`, '직전 탄약', '추가 피해'),
  finisher: () => effect(`탄창에서 마지막으로 발사하면 기본 피해가 ${1 + ammo.finisher.lastBonus}배가 됩니다.`, '탄창 내 위치'),
  execution: () => effect(`표적의 남은 체력이 최대 체력의 ${ammo.execution.threshold}% 이하면 기본 피해가 ${1 + ammo.execution.bonus}배가 됩니다.`, '기본 피해'),
  vulnerability: () => effect(`사격 후 생존한 표적에게 ${ammo.vulnerability.turns}턴 동안 받는 피해가 ${ammo.vulnerability.percent}% 증가하는 취약을 부여합니다.`, '취약'),
  pain: () => effect(`취약한 표적을 맞히면 이번 타격에 적용하는 취약 증폭률이 ${ammo.pain.bonusFactor}배가 됩니다.`, '취약'),
  resonance: () => effect(`가장 많이 장전한 탄종을 기준으로 한 발당 기본 피해가 ${ammo.resonance.perRound} 증가합니다.`, '탄종'),
  mixed: () => effect(`탄창에 든 서로 다른 탄종 하나당 기본 피해가 ${ammo.mixed.perType} 증가합니다.`, '탄종'),
  copy: () => effect('직전 탄약의 타격과 특수 효과를 현재 표적에게 반복합니다. 첫 발이면 효과가 없습니다.', '직전 탄약', '탄약 계열'),
  wounding_round: () => wound(ammo.wounding_round.wound),
  serrated_round: () => wound(ammo.serrated_round.wound),
  split_round: () => effect(`같은 표적을 연속으로 ${ammo.split_round.hits}회 타격합니다.`, '직접 타격'),
  pursuit_round: () => effect(`직전 탄약의 계열이 이 탄과 다르면 같은 표적을 기본 피해 ${ammo.pursuit_round.pursuitDamage}로 한 번 더 타격합니다.`, '탄약 계열', '직전 탄약'),
  echo_round: () => effect(`탄창 사격이 끝날 때 처음 맞힌 표적이 살아 있으면 기본 피해 ${ammo.echo_round.echoDamage}로 한 번 더 타격합니다.`, '직접 타격'),
  conduit_round: () => transfer('conduit_round'),
  pulse_round: () => transfer('pulse_round'),
  wedge_round: () => effect(`같은 표적을 기본 피해 ${ammo.wedge_round.base}, ${ammo.wedge_round.secondHit} 순서로 타격합니다.`, '직접 타격'),
  convergence_round: () => effect(`이번 턴 이 표적이 받은 직접 타격과 반향 한 번당 기본 피해가 ${ammo.convergence_round.perPriorHit} 증가합니다.`, '직접 타격'),
  explosive: () => stack(ammo.explosive.stack),
  highExplosive: () => stack(ammo.highExplosive.stack),
  stickyCharge: () => stack(ammo.stickyCharge.stack),
  dispersal: (radius: number) => {
    const { stack, adjacentStack } = ammo.dispersal;
    const targets = stack === adjacentStack
      ? `사격 후 살아남은 표적과 표적 반경 ${radius}m 이내의 다른 생존 감염체 각각에 폭발치를 ${stack}만큼 쌓습니다.`
      : `사격 후 생존한 표적의 폭발치는 ${stack}만큼, 표적 반경 ${radius}m 이내의 다른 생존 감염체의 폭발치는 각각 ${adjacentStack}만큼 늘어납니다.`;
    return effect(`표적만 직접 타격합니다. ${targets}`, '폭발치', '기폭');
  },
  residual: () => effect(`이 탄으로 표적의 기존 폭발치를 기폭하면 소모율이 ${consumption}%에서 ${percent(ammo.residual.consumption)}%로 줄어듭니다.`, '기폭', '폭발치'),
} satisfies Record<Round, (radius: number) => Effect>;

export function baseDamageLabel(id: Round) {
  const d = ammo[id];
  if (id === 'copy') return '복제';
  if ('hits' in d) return `${d.base} × ${d.hits}`;
  if ('secondHit' in d) return `${d.base} + ${d.secondHit}`;
  return String(d.base);
}

export function baseDamageTotal(id: Round) {
  const d = ammo[id];
  return d.base * ('hits' in d ? d.hits : 1) + ('secondHit' in d ? d.secondHit : 0);
}

export function describeAmmo(id: Round, radius: number = DEFAULT_ARENA.neighborRadius) {
  const d = ammo[id];
  return { ...effects[id](radius), name: d.name, family: familyNames[d.family] + ' 계열', damage: baseDamageLabel(id), heat: d.heat };
}

export function ammoSummary(id: Round, radius?: number) {
  const d = describeAmmo(id, radius);
  return `<span class="ammo-family">${d.family}</span><span class="ammo-values"><span>기본 피해 <strong>${d.damage}</strong></span><span class="lab-ammo-heat">발열 <b>+${d.heat}</b></span></span><span class="ammo-effect">${d.text}</span>`;
}

export function ammoInspect(id: Round, radius: number = DEFAULT_ARENA.neighborRadius, label?: string) {
  const d = describeAmmo(id, radius);
  return `<button type="button" class="ammo-inspect" data-ammo-info="${id}" data-radius="${radius}" aria-label="${d.name} 상세 설명" aria-expanded="false">${label ?? d.terms.join(' · ')} <i aria-hidden="true">ⓘ</i></button>`;
}

// 탄약 고유 효과를 바꾸는 부착물의 수치는 부착물 정의에서 읽는다.
const modifierText: Partial<Record<AttachmentModifier['kind'], (value: number) => string>> = {
  inheritancePercent: value => `직전 피해 계승률이 ${value}%포인트 증가합니다.`,
  vulnerabilityPercent: value => `부여하는 취약의 증폭률이 ${value}%포인트 증가합니다.`,
  transferBps: value => `충격 전이율이 ${value / 100}%포인트 증가합니다.`,
  vulnerableTransferBps: value => `취약한 표적에게 충격이 전이될 때 전이율이 ${value / 100}%포인트 증가합니다.`,
  explosionConsumptionPercent: value => `기폭 후 폭발치 소모율이 ${Math.abs(value)}%포인트 감소합니다.`,
};
const relatedHooks: Partial<Record<Round, AttachmentModifier['kind'][]>> = {
  follow_up: ['inheritancePercent'], vulnerability: ['vulnerabilityPercent'],
  conduit_round: ['transferBps', 'vulnerableTransferBps'], pulse_round: ['transferBps', 'vulnerableTransferBps'],
};
function relatedEquipment(id: Round) {
  const hooks = relatedHooks[id] ?? (ammo[id].family === 'EXPLOSION' ? ['explosionConsumptionPercent'] : []);
  const rows = Object.values(ATTACHMENT_DEFINITIONS).flatMap(item => item.modifiers.flatMap(mod =>
    hooks.includes(mod.kind) ? [`<dt>${item.name}</dt><dd>${modifierText[mod.kind]!(mod.value)}</dd>`] : []));
  return rows.length ? `<section class="ammo-equipment"><b>관련 부착물</b><dl>${rows.join('')}</dl></section>` : '';
}

const detailedNotes: Partial<Record<Round, string>> = {
  copy: '원본에서 성립한 조건부 추가 피해도 이어받습니다. 현재 열과 표적의 취약, 부착물로 피해를 다시 계산하며 발열은 복제탄 자체의 값을 씁니다. 연속 복제하면 같은 원본을 반복합니다.',
  echo_round: '반향에는 발사 직전의 열과 반향 시점 표적의 취약이 적용됩니다.',
  follow_up: '직전 탄의 각 직접 타격에 열과 취약을 적용한 값을 합산합니다. 상처·충격 전이·폭발로 준 피해는 계승량에서 제외합니다.',
  convergence_round: '표적마다 타격 횟수를 따로 셉니다. 폭발과 자폭은 횟수에 포함되지 않으며, 다음 턴에는 처음부터 셉니다.',
};

function magazineExample(id: 'resonance' | 'mixed') {
  const slots = ['standard', 'standard', 'resonance', 'mixed'] as const;
  const counted = id === 'resonance'
    ? `가장 많은 탄종은 ${ammo.standard.name}입니다. 두 발 모두 셉니다.`
    : '이름이 다른 탄약 세 종류를 셉니다. 같은 이름은 한 번만 셉니다.';
  return `<section class="ammo-example"><b>탄창 예시</b><ol class="ammo-example-slots">${slots.map(r => `<li>${ammo[r].name}</li>`).join('')}</ol><p>${counted}</p></section>`;
}

export function ammoDetail(id: Round, radius: number) {
  const d = describeAmmo(id, radius);
  const terms = new Set<Keyword>([...d.terms, '기본 피해', '발열', '탄약 계열']);
  const note = detailedNotes[id];
  const example = id === 'dispersal' ? `<section class="ammo-example"><b>축적 예시</b><p>모두 폭발치가 0이고 사격 후 생존한 경우</p><dl>
    <dt>표적</dt><dd>직접 타격 · 폭발치 0 → ${ammo.dispersal.stack}</dd>
    <dt>${radius}m 이내의 다른 적</dt><dd>직접 타격 없음 · 폭발치 0 → ${ammo.dispersal.adjacentStack}</dd>
    <dt>범위 밖의 적</dt><dd>변화 없음</dd></dl></section>`
    : id === 'mixed' || id === 'resonance' ? magazineExample(id) : '';
  return `<h3>${d.name}</h3>${ammoSummary(id, radius)}${note ? `<p>${note}</p>` : ''}${example}<dl class="ammo-glossary">${[...terms].map(term => `<dt>${term}</dt><dd>${glossary[term]}${term === '기폭' ? ` 이 전장의 범위는 표적 중심 ${radius}m 이내입니다.` : ''}</dd>`).join('')}</dl>${relatedEquipment(id)}`;
}
