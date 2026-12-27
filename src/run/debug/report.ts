import type { LabEncounter, LabFrame } from '../../prototype/labEncounter';
import { KNOWN_ATTACHMENTS, type AttachmentId } from '../../data/attachmentDefinitions';
import { strikes } from '../../prototype/finalBoss';
import { MONSTERS } from '../../prototype/labArena';
import { knownAmmo } from '../../prototype/ammoCatalog';
import { PREVIOUS_STANDARDS } from '../../prototype/ammoDeck';
import { BURST_SAC } from '../../prototype/runEnemyTuning';
import { combatLoadout, currentEncounter, runEra, type RunState, type VolleyInput } from '../campaign';
import { MODS } from '../../prototype/tactics';
import { THROWABLES } from '../../prototype/throwables';
import { floorAt, positionAt, branchLabel } from '../content';
import { ammoOptions } from '../economy';

export const SCHEMA = 1;
export const LIMIT_BYTES = 512 * 1024;
type Action = RunState['log'][number];
type Fight = Extract<Action, { type: 'fight' }>;
export const boundaries = (run: Partial<RunState>) => {
  const { openingDrawSince, arsenalSince, retentionSince, resultsSince, detonationSince, ammoRevisionSince, placementSince, shockRuleSince,
    carryoverWoundRuleSince, manualShockRuleSince, encounterShockSince, meleeDamageSince, setbackFromDepth, recoverySince,
    vulnerabilityStackingSince, wingbeatSince, f2WoundSince, shockChargeSince, attachmentBalanceRevision, contentBalanceRevision } = run;
  return { openingDrawSince, arsenalSince, retentionSince, resultsSince, detonationSince, ammoRevisionSince, placementSince, shockRuleSince,
    carryoverWoundRuleSince, manualShockRuleSince, encounterShockSince, meleeDamageSince, setbackFromDepth, recoverySince,
    vulnerabilityStackingSince, wingbeatSince, f2WoundSince, shockChargeSince, attachmentBalanceRevision, contentBalanceRevision };
};

function entry(run: RunState) {
  const { depth, revision, hp, maxHp, credits, ownedAmmo, ownedAttachments, attachments, attachmentLevels, capacity, catalysts } = run;
  return { depth, floor: floorAt(depth, run.version), slot: positionAt(depth, run.version),
    ...(run.throwables && { throwables: run.entryItems ?? run.throwables }),
    ...(run.sampler && { sampler: run.sampler }),
    ...(run.experiments && { experiments: run.experiments }),
    ...(run.inFlight && { resumedTurns: run.inFlight.length }),
    ...(run.copies && { copies: run.copies, perks: run.perks, branches: run.schedule.map(e => e.branch ?? 0) }), revision, encounter: currentEncounter(run),
    hp, maxHp, credits, capacity, catalysts, ownedAmmo, standard: run.ammoMode ? run.standardCount ?? PREVIOUS_STANDARDS : null,
    ownedAttachments, attachments, attachmentLevels, loadout: combatLoadout(run), era: runEra(run), boundaries: boundaries(run) };
}

function snapshot(state: LabEncounter) {
  return { ...(state.throwables && { throwables: state.throwables, decoys: state.decoys, chamber: state.deck?.chamber,
    ...(state.deck?.standardCount !== undefined && { retained: state.deck.hand.slice(0, state.deck.retained).map(c => c.id) }),
    exhausted: state.deck?.exhausted, corroded: state.deck?.corroded }), ...(state.boss && { boss: state.boss }), ...(state.rules && { waves: state.stats.waves ?? 0, pending: state.divisionQueue.map(e => e.id) }),
    hp: state.playerHp, targetId: state.targetId, heat: state.weaponHeat, charge: state.weaponCharge, ...(state.weaponChargeRate && { chargeRate: state.weaponChargeRate }), phase: state.phase,
    enemies: state.enemies.map(({ id, archetype, position, grid, hp, maxHp, shield, revivalSpent, splitSpent, wound, explosionStack, vulnerable, origin,
      flash, slow, flower, hearing, cocoon, drainsSpent, drainLoss, flight, spikes, aiStep, bossPhase, life, hiveStacks, revivalPending, awaitingPlanning, summonsRemaining }) => ({
      id, archetype, position, ...(grid && { grid }), ...(state.rules && { maxHp, revivalSpent, splitSpent }), hp, shield, wound, explosionStack, vulnerable, origin, aiStep, bossPhase, life, hiveStacks,
      flash, slow, revivalPending, awaitingPlanning, summonsRemaining,
      ...(cocoon && { remaining: cocoon.remaining, adultMaxHp: cocoon.adultMaxHp, forced: cocoon.forced }),
      ...(flower && { flower }), ...(hearing && { hearing }), drainsSpent, drainLoss, flight, spikes,
    })) };
}

export interface Incoming {
  turn: number;
  phase: 'firing' | 'approach' | 'end';
  enemyId: string;
  enemy: keyof typeof MONSTERS | 'poison' | 'boss';
  action: string;
  before: number;
  after: number;
  raw: number;
  lost: number;
  overkill: number;
  frame: number;
}

// 실제 제어기가 발행한 프레임만 읽는다. 재생 검사도 동일한 형식으로 투영한다.
export function observedTurn(start: LabEncounter, choice: VolleyInput, frames: LabFrame[], cells: number[]) {
  const { magazine, copyIds, turn, targetId, dischargeIndex } = choice;
  const input: VolleyInput = start.throwables ? structuredClone(choice) : { ...(choice.cells && { cells: choice.cells }), ...(choice.formChoice && { formChoice: choice.formChoice }), ...(choice.forceCool && { forceCool: true }),
    ...(choice.exchangeId !== undefined && { exchangeId: choice.exchangeId }), targetId, magazine, copyIds, turn, ...(dischargeIndex !== undefined && { dischargeIndex }) };
  const number = start.turns + 1;
  const end = frames.at(-1)!;
  const incoming: Incoming[] = [];
  let hp = start.playerHp!;
  let target = targetId;
  const switches: { frame: number; from: string; to: string }[] = [];
  const actions = [];
  const fired = [];
  const events = [];
  for (const [frame, f] of frames.entries()) {
    function damage(enemyId: string, action: string, raw: number, lost: number) {
      if (action === 'slam' && raw === 1) action = 'collapse';
      if (!lost) return;
      const enemy = f.state.boss ? 'boss' : f.state.enemies.find(e => e.id === enemyId)!.archetype;
      incoming.push({ turn: number, phase: f.kind === 'approach' ? 'approach' : 'firing', frame, enemyId, enemy,
        action, before: hp, after: hp - lost, raw, lost, overkill: raw - lost });
      hp -= lost;
    }
    if (f.kind === 'approach') {
      const actor = f.state.enemies.find(e => e.id === f.actorId)!;
      const action = f.strike ?? (f.action === 'ranged' ? (actor.bossPhase === 2 ? 'shockwave' : 'artillery') : f.action);
      actions.push({ frame, actorId: f.actorId, action, position: actor?.position, ...(actor?.grid && { grid: actor.grid }) });
      damage(f.actorId, action, f.rawDamage, f.damage);
    }
    if (f.kind === 'fixed') events.push({ frame, ...f.hit });
    if (f.kind === 'shot' || f.kind === 'support') {
      const shot = f.kind === 'shot' ? f.shot : f.support;
      const gear: AttachmentId[] = 'activations' in shot && Array.isArray(shot.activations) ? shot.activations.map(a => a.id) : [];
      fired.push({ frame, cell: f.entry ? f.entry.cell : cells[shot.index], round: shot.round, copyId: f.entry?.copy.id ?? copyIds?.[shot.index],
        targetId: f.kind === 'shot' ? f.targetId : null, damage: f.kind === 'shot' ? f.shot.damage : 0,
        heat: f.state.weaponHeat, charge: f.state.weaponCharge,
        ...(f.state.weaponChargeRate && { chargeRate: f.state.weaponChargeRate }),
        ...(f.kind === 'shot' && f.shot.chargeEvents && { chargeEvents: f.shot.chargeEvents }),
        ...(start.deck?.standardCount !== undefined && {
          gear, exhausts: f.entry?.exhausts, returned: f.entry?.returned,
          redDotDraws: f.state.redDotDraws,
        }),
        spent: f.kind === 'shot' ? f.shot.chargeSpent : 0 });
    }
    for (const event of f.events) {
      events.push({ frame, ...event });
      if (event.type === 'rupture') damage(event.enemyId, 'rupture', BURST_SAC.damage, event.damage);
    }
    if ((f.kind === 'defeat' || f.kind === 'cleanup') && f.state.zone === 'toxic' && hp > f.state.playerHp!) {
      incoming.push({ turn: number, phase: 'end', frame, enemyId: 'poison', enemy: 'poison', action: 'poison',
        before: hp, after: hp - 1, raw: 1, lost: 1, overkill: 0 });
      hp--;
    }
    if (target !== f.state.targetId) {
      if (f.state.targetId) switches.push({ frame, from: target, to: f.state.targetId });
      target = f.state.targetId;
    }
  }
  return { number, hand: start.deck?.hand ?? null, available: start.remainingAmmo, input, cells, fired,
    unfired: start.throwables ? cells.filter(cell => !frames.some(f => f.entry?.cell === cell)) : cells.slice(fired.length), switches, actions, events, incoming, before: snapshot(start), after: snapshot(end.state),
    complete: end.kind === 'cleanup' || end.kind === 'defeat' || end.kind === 'victory' };
}
export type Turn = ReturnType<typeof observedTurn>;

function decisions(run: RunState) {
  if (run.phase !== 'shop' && run.phase !== 'reward') return [];
  return [...run.offers, ...ammoOptions(run, runEra(run))].map(({ id, effect, price }) => ({ id, effect, price }));
}

export interface Attempt {
  entry: ReturnType<typeof entry>;
  attempt: number;
  firstTarget?: string;
  turns: Turn[];
  status: 'active' | 'abandoned' | 'victory' | 'death';
  loss: number;
  sources: Record<string, number>;
  aid?: number;
  result?: Fight['result'];
  settlement?: Fight['settlement'];
  fatal?: Incoming;
}

export interface Report {
  schema: typeof SCHEMA;
  build: string;
  initialBuild: string;
  distanceRule?: RunState['distanceRule'];
  version: RunState['version'];
  generation: RunState['scheduleGeneration'];
  seed: string;
  runId: string;
  ammoMode: 'deck' | 'legacy';
  resumed: boolean;
  partial: boolean;
  truncated: boolean;
  startRevision: number;
  revision: number;
  initialHp: number;
  initialCredits: number;
  hp: number;
  credits: number;
  balance: ReturnType<typeof boundaries>;
  totals: { lost: number; healed: number; otherHp: number; credits: number; sources: Record<string, number> };
  attempts: Attempt[];
  initialOffers: ReturnType<typeof decisions>;
  actions: {
    depth: number; action: Exclude<Action, Fight> | Omit<Fight, 'volleys'>; phase: RunState['phase'];
    hp: number; credits: number; hpDelta: number; creditDelta: number; healing: number; offers: ReturnType<typeof decisions>;
  }[];
}

export function newReport(run: RunState, build: string, resumed: boolean): Report {
  return { schema: SCHEMA, build, ...(run.distanceRule && { distanceRule: run.distanceRule }), initialBuild: run.buildId, version: run.version, generation: run.scheduleGeneration,
    seed: run.seed, runId: run.instanceId, ammoMode: run.ammoMode ?? 'legacy', resumed, partial: resumed && run.revision > 0,
    truncated: false, startRevision: run.revision, revision: run.revision, initialHp: run.hp, initialCredits: run.credits,
    hp: run.hp, credits: run.credits, balance: boundaries(run), initialOffers: decisions(run),
    totals: { lost: 0, healed: 0, otherHp: 0, credits: 0, sources: {} }, actions: [], attempts: [] };
}

export function beginAttempt(report: Report, run: RunState) {
  const previous = report.attempts.at(-1);
  if (previous?.status === 'active') previous.status = 'abandoned';
  report.attempts.push({ entry: entry(run), attempt: previous?.entry.depth === run.depth ? previous.attempt + 1 : 1,
    turns: [], status: 'active', loss: 0, sources: {} });
}

const actionName: Record<string, string> = { ...strikes, artillery: '포격', leap: '도약', charge: '돌진', move: '근접 접촉',
  root: '뿌리 관통', collapse: '지반 붕괴', slam: '지면 강타', counter: '반격', dive: '급강하', drain: '흡혈', fireSpikes: '독침 발사', heavyAdvance: '강습', shockwave: '충격파', rupture: '사망 파열' };
const source = (hit: Incoming) => hit.enemy === 'boss' ? actionName[hit.action]! : hit.enemy === 'poison' ? '독성지대' : MONSTERS[hit.enemy].name + ' · ' + (actionName[hit.action] ?? hit.action);
export function addTurn(attempt: Attempt, turn: Turn) {
  attempt.firstTarget ??= turn.input.targetId;
  if (!turn.before.throwables && attempt.turns.at(-1)?.number === turn.number) attempt.turns.pop();
  attempt.turns.push(turn);
  if (!turn.complete) return;
  for (const hit of turn.incoming) {
    const key = source(hit);
    attempt.sources[key] = (attempt.sources[key] ?? 0) + hit.lost;
    attempt.loss += hit.lost;
    if (!hit.after) attempt.fatal = hit;
  }
}

// 교전 재시도는 독립된 시도다. 저장이 승인된 정산만 누계에 넣는다.
export function committed(report: Report, run: RunState) {
  const action = run.log.at(-1)!;
  let logged: Report['actions'][number]['action'] = action;
  const { hp, credits, phase } = run;
  const hpDelta = hp - report.hp;
  const creditDelta = credits - report.credits;
  const healing = action.type === 'fight' ? action.result.healing ?? 0 : action.type === 'firstAid' ? action.healing : 0;
  const loss = action.type === 'fight' ? action.result.damageTaken : 0;
  if (action.type === 'fight') {
    const attempt = report.attempts.at(-1)!;
    attempt.status = phase === 'death' ? 'death' : 'victory';
    attempt.result = action.result;
    attempt.settlement = action.settlement;
    for (const [key, amount] of Object.entries(attempt.sources)) {
      report.totals.sources[key] = (report.totals.sources[key] ?? 0) + amount;
    }
    const { volleys, ...summary } = action;
    if (attempt.loss !== loss || attempt.turns.length !== volleys.length) report.partial = true;
    logged = summary;
  }
  const last = report.attempts.at(-1);
  if (action.type === 'firstAid' && last?.entry.depth === run.depth) last.aid = healing;
  report.totals.lost += loss;
  report.totals.healed += healing;
  report.totals.otherHp += hpDelta + loss - healing;
  report.totals.credits += creditDelta;
  report.actions.push({ depth: ((phase === 'entry' || phase === 'route') && ['advance','modify','skipMod','acknowledgeResults'].includes(action.type)) ? run.depth - 1 : run.depth,
    action: logged, phase, hp, credits, hpDelta, creditDelta, healing, offers: decisions(run) });
  report.hp = hp;
  report.credits = credits;
  report.revision = run.revision;
}

// 가장 최근 교전의 입구·첫 표적·사망 원인과 누계는 오래된 상세보다 우선 보관한다.
export function boundReport(report: Report, limit = LIMIT_BYTES) {
  const encoder = new TextEncoder();
  while (encoder.encode(JSON.stringify(report)).length > limit) {
    report.truncated = true;
    const older = report.attempts.find(a => a !== report.attempts.at(-1) && a.turns.length);
    if (older) older.turns = [];
    else if (report.actions.length > 1) report.actions.splice(0, Math.ceil(report.actions.length / 4));
    else if (report.attempts.length > 1) report.attempts.shift();
    else if (report.attempts[0] && report.attempts[0].turns.length > 3) report.attempts[0].turns.shift();
    else return false;
  }
  return true;
}

function turnText(t: Turn) {
  const { magazine, targetId, dischargeIndex, dischargeId, reserveId, throwAim, swapId } = t.input;
  const hand = t.hand?.map(c => knownAmmo[c.round].name + '#' + c.id + (c.mod ? '·' + MODS[c.mod].name : '')).join(' · ') ?? '재고 방식';
  const chamber = t.before.chamber;
  const order = magazine.map((r, i) => {
    const id = t.input.copyIds?.[i];
    const fired = t.before.throwables ? t.fired.some(c => c.copyId === id) : i < t.fired.length;
    const status = id !== undefined && id === reserveId ? t.after.chamber?.id === id ? '(이월)' : '(이월 취소)'
      : fired ? '' : '(미발사)';
    return knownAmmo[r].name + (id === undefined ? '' : '#' + id) + status;
  });
  const tactical = !!throwAim || swapId !== undefined;
  if (!tactical && !t.input.forceCool && !t.input.pass && !t.input.advance && chamber) {
    order.unshift('약실 ' + knownAmmo[chamber.round].name + '#' + chamber.id);
  }
  const planned = order.length - Number(reserveId !== undefined);
  const item = throwAim && t.before.throwables?.find(v => v?.id === throwAim.itemId);
  const action = throwAim ? (item ? THROWABLES[item.kind].name : throwAim.itemId) + ' 투척 → ' + (throwAim.targetId ?? throwAim.center + '칸')
    : swapId !== undefined ? '빠른 손 #' + swapId : t.input.forceCool ? '강제 냉각' : order.join(' → ') || '턴 넘기기';
  const discharge = dischargeId !== undefined ? '#' + dischargeId : dischargeIndex === undefined ? '없음' : dischargeIndex + 1 + '번째';
  const form = t.input.formChoice;
  const override = form ? ' · 변태 지정 ' + (form.form ? MONSTERS[form.form].name : '무작위') : '';
  const changes = t.events.flatMap(event => event.type === 'transform' ? ['변태 · ' + MONSTERS[event.form].name]
    : event.type === 'resonance' ? ['메아리 '+event.power+' · 체력 −'+event.removed]
    : event.type === 'heartbreak' ? ['심장 파열 · 체력 −'+event.removed]
    : event.type === 'pull' && event.targets.length ? ['날갯짓 · ' + event.targets.length + '기 → ' + event.tile + '칸'] : []);
  const active = [...new Set(t.fired.flatMap(f => f.gear ?? []))];
  if (active.length) changes.push('발동 ' + active.map(id => KNOWN_ATTACHMENTS[id].name).join(' · '));
  const expended = t.fired.filter(f => f.exhausts).map(f => '#' + f.copyId);
  if (expended.length) changes.push('소진 ' + expended.join(' · '));
  if (t.after.retained?.length && !tactical) changes.push('보존 #' + t.after.retained.join(' · #'));
  const draw = t.fired.at(-1)?.redDotDraws;
  if (draw && t.after.phase === 'planning') changes.push('레드닷 뽑기 +' + draw);
  const damage = t.incoming.map(hit => `
${source(hit)} · ${hit.before} → ${hit.after} (원피해 ${hit.raw})`).join('');
  return `${t.number}턴 · 표적 ${targetId}${tactical ? '' : ' · 방출 ' + discharge}
손패  ${hand}
순서  ${t.input.exchangeId === undefined ? '' : '빠른 손 #' + t.input.exchangeId + ' · '}${action}${override}${changes.length ? '\n' + changes.join(' · ') : ''}
체력 ${t.before.hp} → ${t.after.hp}${tactical ? '' : ' · 발사 ' + t.fired.length + '/' + planned}${t.complete ? '' : ' · 진행 중'}${damage}`;
}

const groups = (values: Record<string, number>) => Object.entries(values).map(([k, v]) => k + ' ' + v).join(', ') || '없음';
export function describeReport(report: Report) {
  const a = report.attempts.at(-1);
  const fatal = a?.fatal;
  const { totals } = report;
  const rows = [`BUILD ${report.build} · v${report.version} · ${report.resumed ? '이어하기' : '새 작전'}`,
    `시드 ${report.seed}${report.partial ? ' · 부분 기록 (이전 정보 누락)' : ''}${report.truncated ? ' · 오래된 상세 생략' : ''}`];
  if (a) {
    rows.push(`\n${branchLabel(a.entry.depth, report.version, a.entry.encounter.branch)} ${a.entry.encounter.stage.name} · 시도 ${a.attempt}`);
    if (fatal) rows.push(`${fatal.turn}턴 ${fatal.phase === 'firing' ? '사격 중' : fatal.phase === 'end' ? '턴 종료' : '적 행동'} · ${source(fatal)} (${fatal.enemyId})`,
      `체력 ${fatal.before} → ${fatal.after} · 원피해 ${fatal.raw} · 실제 ${fatal.lost} · 초과 ${fatal.overkill}`,
      `이전 교전 손실 ${report.partial ? '일부 누락 · 관측 ' : ''}${totals.lost - a.loss} · 이번 교전 마무리 전 ${a.loss - fatal.lost} · 마지막 피해 ${fatal.lost}`);
    else rows.push(a.status === 'death' ? '사망 원인 정보 누락' : '사망 기록 없음');
    rows.push('첫 표적 ' + (a.firstTarget ?? '기록 없음'));
  }
  rows.push(`\n정산 체력 ${report.initialHp} − 피해 ${totals.lost} + 회복 ${totals.healed} + 기타 ${totals.otherHp} = ${report.hp}`,
    `보급권 ${report.credits}장 · 원인별 손실 ${groups(totals.sources)}`, '\n최근 턴');
  if (a?.turns.length) rows.push(a.turns.slice(-3).map(turnText).join('\n\n'));
  else rows.push('턴 기록 없음');
  rows.push('\n교전별 기록');
  for (const attempt of report.attempts) {
    rows.push(`${branchLabel(attempt.entry.depth, report.version, attempt.entry.encounter.branch)} ${attempt.entry.encounter.stage.name} · ${attempt.attempt}차`
      + (attempt.status === 'abandoned' ? ' (재시작 · 누계 제외)' : attempt.status === 'active' ? ' (진행 중)' : '')
      + `\n손실 ${attempt.loss} · ${groups(attempt.sources)} · 회복 ${attempt.result?.healing ?? 0} · 응급처치 ${attempt.aid ?? 0}`);
  }
  return rows.join('\n');
}
