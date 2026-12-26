import { D } from '../run/operation';
import { activeWindow, ARMS, bossIntents, bossPhase, GATE, heartbeat, strikes, type FixedHit } from './finalBoss';
import { PARTS, type Part } from './finalParts';
import type { LabEncounter, LabEnemy, LabFrame } from './labEncounter';

// 예고 속 노출 여부가 아니라 플레이어가 지금 볼 수 있는 표적을 기준으로 한다.
export const partName = (id: string, visible?: LabEncounter) =>
  id === 'core' && visible?.rules === D && !visible.boss?.exposed ? '미확인 표적' : PARTS[id as Part]?.name ?? '동굴';
export function fixedLabel(hit: FixedHit, visible: LabEncounter) {
  return `<li>${hit.type === 'heartbreak' ? '심장 파열' : hit.method === 'instant' ? '즉시 메아리' : '지연 메아리'} ${hit.power} → ${partName(hit.target, visible)} · 체력 −${hit.removed}</li>`;
}

export function bossForecast(state: LabEncounter, preview: LabFrame[]) {
  const boss = state.boss!;
  const { turn, capacity } = boss;
  const post = preview.find(f => f.kind === 'turn')?.state ?? state;
  const end = preview.at(-1)?.state;
  const projected = post.boss!;
  const intents = bossIntents(post);
  const hit = preview.find(f => f.kind === 'fixed' && f.hit.type === 'resonance');
  const actual = end ? preview.reduce((sum, f) => sum + (f.kind === 'approach' ? f.rawDamage : 0), 0)
    : intents.reduce((n, i) => n + (i.turn === turn ? i.power : 0), 0);
  const wave = projected.generated;
  const dying = end?.phase === 'defeat' || (!end && actual >= state.playerHp!);
  const danger = dying ? wave?.method === 'delayed' ? '메아리 도착 전 사망'
    : intents.some(i => i.turn === turn && (i.strike === 'gate' || i.strike === 'crush') && i.power >= state.playerHp!)
      ? '이번 턴에 처치해야 생존' : '치명' : '';
  const outcome = end?.phase === 'victory' ? (end.boss?.finish?.method === 'delayed' ? '다음 턴 승리' : '교전 승리') : '';
  const pressure = `<b class="${dying ? 'fatal-intent' : ''}">받을 피해 ${actual} ${danger || outcome}</b>`;
  const headline = `<div><strong>${turn}턴 · ${bossPhase(state)}</strong>${pressure}</div>`;
  const clock = (when: number) => when === turn ? '지금' : when + '턴';
  let note: string;
  if (boss.id === 'warden') {
    note = `폐문 · ${GATE.join(' / ')}턴 · 피해 2${turn === 6 ? ' · 사슬 파괴' : ''}`;
  } else if (boss.id === 'origin') {
    const marks = heartbeat(turn, capacity);
    const beat = projected.beat;
    const message = projected.finish && !beat ? '심장 정지' : !beat || beat.missing ? '약·강 칸 필요'
      : beat.success ? `성공 · 심장 파열 +${beat.rupture}` : `${beat.shortfall} 부족`;
    note = `이중 박동 · 강 − 약 ≥ ${marks.gap} · <strong>${message}</strong>`;
    if (!projected.finish) note += `<br>${clock(marks.execute)} ${strikes[marks.strike]} · 피해 ${intents[0]!.power}`;
  } else {
    const last = projected.records.at(-1);
    const resonance = wave ? `${wave.method === 'instant' ? '즉시' : '다음 턴'} 메아리 ${wave.power} → ${partName(wave.target, state)}` +
      (hit?.kind === 'fixed' ? ` −${hit.hit.removed}${hit.state.enemies.find(e => e.id === hit.hit.target)?.hp === 0 ? ' 파괴' : ''}` : '')
      : last ? '메아리 없음' : `끝탄 피해 +${capacity === 3 ? 100 : 80} · 만탄은 다음 턴, 부분 장전은 즉시`;
    note = (last ? `끝탄 ${last.removed} · ` : '') + resonance;
    const cavern = intents.filter(i => i.actor === 'core' && (!outcome || i.turn === turn)).map(i => i.strike === 'scream'
      ? `${clock(i.turn)} 심연의 비명 ${i.cancelled ? '중단' : '2'} · 즉시 120 필요`
      : `${turn === 6 ? '7턴부터 ' : ''}압착 1`);
    if (cavern.length) note += '<br>' + cavern.join(' · ');
  }
  function card(e: LabEnemy) {
    const id = e.part!;
    const after = end?.enemies.find(enemy => enemy.id === id);
    const lost = after ? e.hp - after.hp : 0;
    const intent = intents.find(i => i.actor === id && i.strike !== 'gate' && id !== 'core');
    let status = '';
    if (after?.hp === 0) status = '영구 파괴';
    else if (projected.finish) status = '전투 종료';
    else if (id === 'body') {
      const v = post.enemies.find(enemy => enemy.id === id)?.vulnerable;
      status = v ? `취약 ${v.percent}% · ${v.remaining}턴` : '파괴 시 승리';
    } else if (id === 'claw' || id === 'hammer') {
      const active = activeWindow(id, turn);
      const needed = ARMS[id].threshold - projected.interrupted[id];
      status = active ? `${strikes[id]}<br>${needed <= 0 ? '중단' : `${clock(active)} −${ARMS[id].power} <br>중단까지 ${needed}`}`
        : '대기';
    } else if (intent && boss.id === 'abyss') {
      status = `${strikes[intent.strike]} · ${clock(intent.turn)} −${intent.power}`;
    } else if (id === 'core') status = '파괴 시 승리';
    return { status, lost };
  }
  return { detail: `${headline}<p>${note}</p>`, card };
}
