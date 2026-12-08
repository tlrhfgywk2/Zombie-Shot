// 전장과 재고를 고정하고 지원 슬롯 수와 장전 순서를 바꾼다.
import { createServer } from 'vite';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { startLabEncounter, resolveLabVolley } = await server.ssrLoadModule('/src/prototype/labEncounter.ts');
  const { canReserve } = await server.ssrLoadModule('/src/prototype/labStock.ts');
  const { STAGES } = await server.ssrLoadModule('/src/prototype/labPresets.ts');
  const recipes = {
    '공격 네 발': ['reinforced', 'split_round', 'standard', 'vent_round'],
    '선도 먼저': ['lead_round', 'reinforced', 'standard', 'vent_round'],
    '선도 나중': ['reinforced', 'lead_round', 'standard', 'vent_round'],
    '지원 둘': ['lead_round', 'repeat_round', 'standard', 'vent_round'],
    '지원 셋': ['lead_round', 'repeat_round', 'overheat_round', 'linked_round'],
    '중계 인계': ['serrated_round', 'reinforced', 'bequest_round', 'relay_round'],
    '후속 인계': ['serrated_round', 'reinforced', 'bequest_round', 'follow_up'],
    '고유 중첩 증폭': ['amplify_round', 'serrated_round', 'transmute_round', 'fork_round'],
    '특수탄 보존': ['terminal_round', 'preserve_round', 'finisher', 'standard'],
    '충격과 열전환': ['standard', 'heat_charge_round', 'conduct_round', 'fork_round'],
    '보온 축적': ['standard', 'insulate_round', 'reinforced', 'bank_round'],
  };
  const results = [];
  for (const stageId of ['T01', 'T02', 'T05', 'T06', 'T07', 'T08', 'T10']) {
    const stage = STAGES.find((s) => s.id === stageId);
    for (const heat of [0, 40])
      for (const [name, magazine] of Object.entries(recipes)) {
        // 동일한 12발 예산을 사용한다. 소비한 탄종 한 발을 표준탄으로 보충한다.
        const ids = [...new Set(magazine.filter((id) => id !== 'standard'))];
        const stock = Object.fromEntries(
          ids.map((id, i) => [id, Math.floor(12 / ids.length) + Number(i < 12 % ids.length)])
        );
        let state = startLabEncounter({ ...stage, initialHeat: heat }, stock, undefined, 100);
        let retained = 0,
          useful = 0,
          unused = 0,
          fallback = 0,
          first = 0;
        while (state.phase === 'planning' && state.turns < 40) {
          const slots = magazine.map((id) => (canReserve(state.remainingAmmo, [id]) ? id : 'standard'));
          fallback += Number(slots.some((id, i) => id !== magazine[i]));
          const before = state.stats.cartridges;
          for (const f of resolveLabVolley(state, slots)) {
            state = f.state;
            if (f.kind === 'shot') useful += f.shot.supportUses.filter((u) => u.useful).length;
            if (f.kind === 'turn') {
              retained = state.weaponHeat;
              if (state.turns === 1) first = state.stats.hpRemoved;
            }
          }
          unused += slots.length - (state.stats.cartridges - before);
        }
        const left = Object.values(state.finalStock ?? state.remainingAmmo).reduce((a, b) => a + b, 0);
        results.push({
          전장: stageId,
          시작열: heat,
          배열: name,
          결과: state.phase === 'victory' ? '승리' : '패배',
          턴: state.turns,
          받은피해: state.stats.damageTaken,
          첫턴체력감소: first,
          마지막냉각후열: retained,
          특수탄소모: 12 - left,
          유효수신: useful,
          미사용칸: unused,
          표준보충턴: fallback,
        });
      }
  }
  console.log(JSON.stringify(results, null, 2));
} finally {
  await server.close();
}
