import { replayFight, runEra, type RunState } from '../campaign';
import type { AmmoMode } from '../content';
import { observedTurn, boundaries, addTurn, beginAttempt, boundReport, committed, describeReport, LIMIT_BYTES, newReport, SCHEMA, type Report, type Turn } from './report';

export interface Archive {
  read(): Promise<unknown>;
  write(current?: string, failed?: string): Promise<void>;
  clear(): Promise<void>;
}

// 게임 저장소의 localStorage 할당량과 키를 공유하지 않는다.
export async function openArchive(mode: AmmoMode): Promise<Archive> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('zombie-shot.run-debug.v1', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('reports');
    request.onerror = request.onblocked = () => reject(new Error('기록 저장소를 열 수 없습니다.'));
    request.onsuccess = () => resolve(request.result);
  });
  function transact(access: 'readonly' | 'readwrite', operation: (store: IDBObjectStore) => IDBRequest) {
    return new Promise<unknown>((resolve, reject) => {
      const tx = db.transaction('reports', access);
      const request = operation(tx.objectStore('reports'));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = tx.onerror = () => reject(tx.error);
    });
  }
  return {
    read: () => transact('readonly', store => store.get(mode)),
    async write(current, failed) { await transact('readwrite', store => store.put({ current, failed }, mode)); },
    async clear() { await transact('readwrite', store => store.delete(mode)); },
  };
}

function parse(raw: unknown, mode: AmmoMode) {
  if (raw === undefined) return;
  try {
    if (typeof raw !== 'string' || raw.length > LIMIT_BYTES) return;
    const r: Report = JSON.parse(raw);
    if (r.schema !== SCHEMA || r.ammoMode !== mode || !Array.isArray(r.attempts) || !Array.isArray(r.actions)
      || !Number.isSafeInteger(r.revision) || !Number.isSafeInteger(r.totals.healed) || !Number.isSafeInteger(r.totals.lost)
      || !r.totals.sources || typeof r.runId !== 'string' || typeof r.seed !== 'string'
      || !r.attempts.every(a => Array.isArray(a.turns) && a.sources && a.entry?.encounter?.stage)) return;
    describeReport(r);
    return r;
  } catch { return; }
}

export class Recorder {
  current?: Report;
  failed?: Report;
  warning = '';
  private archive?: Archive;
  private queue: Promise<void>;

  constructor(private readonly build: string, mode: AmmoMode, storage = openArchive(mode)) {
    this.queue = storage.then(async archive => {
      this.archive = archive;
      const data = await archive.read();
      if (!data || typeof data !== 'object') return;
      if ('current' in data) this.current = parse(data.current, mode);
      if ('failed' in data) this.failed = parse(data.failed, mode);
      if (('current' in data && data.current && !this.current) || ('failed' in data && data.failed && !this.failed)) {
        this.warning = '손상된 기록을 건너뛰었습니다.';
      }
    }).catch(() => this.unavailable());
  }

  private unavailable() { this.warning = '저장 공간 또는 권한 부족 · 닫기 전에 내보내세요.'; }
  ready() { return this.queue; }

  // 비동기 저장 대기는 게임의 입력·저장 잠금·연출 타이머에 전파하지 않는다.
  private update(change: () => void) {
    this.queue = this.queue.then(async () => {
      change();
      if (this.current && !boundReport(this.current)) {
        this.warning = '기록 한도 초과 · 닫기 전에 내보내세요.';
        return;
      }
      if (this.archive) {
        const current = JSON.stringify(this.current);
        await this.archive.write(current, this.failed === this.current ? current : JSON.stringify(this.failed));
      }
    }).catch(() => this.unavailable());
  }

  attach(run: RunState, resumed: boolean) {
    this.update(() => {
      if (!resumed || this.current?.runId !== run.instanceId || this.current.version !== run.version || this.current.revision !== run.revision) {
        this.current = newReport(run, this.build, resumed);
      } else {
        this.current.resumed = true;
        this.current.balance = boundaries(run);
        this.current.build = this.build;
      }
    });
  }

  attempt(run: RunState) {
    this.update(() => {
      if (this.current?.runId !== run.instanceId || this.current.version !== run.version || this.current.revision !== run.revision) {
        this.current = newReport(run, this.build, true);
      }
      beginAttempt(this.current, run);
    });
  }

  turn(run: RunState, turn: Turn) {
    this.update(() => {
      if (this.current?.runId !== run.instanceId || this.current.version !== run.version) {
        this.current = newReport(run, this.build, true);
        beginAttempt(this.current, run);
      }
      addTurn(this.current.attempts.at(-1)!, turn);
    });
  }

  commit(previous: RunState, next: RunState) {
    // 사망 화면에서 장비를 살펴봐도 실패 보고서는 사망 정산 시점에 고정한다.
    if (previous.phase === 'death' || previous.phase === 'victory') return;
    this.update(() => {
      if (this.current?.runId !== previous.instanceId || this.current.version !== previous.version || this.current.revision !== previous.revision) {
        this.current = newReport(previous, this.build, true);
        if (previous.phase === 'combat') beginAttempt(this.current, previous);
      }
      const action = next.log.at(-1);
      if (previous.throwables && action?.type === 'fight') {
        const attempt = this.current.attempts.at(-1)!;
        replayFight(previous, action.encounterId, action.volleys, previous.revision, runEra(previous), (start, input, frames) =>
          addTurn(attempt, observedTurn(start, input, frames, input.cells ?? input.magazine.map((_, i) => i))));
      }
      committed(this.current, next);
      if (next.phase === 'death') this.failed = this.current;
    });
  }

  clear() {
    this.queue = this.queue.then(async () => {
      this.current = this.failed = undefined;
      if (this.archive) {
        await this.archive.clear();
        this.warning = '';
      }
    }).catch(() => { this.warning = '저장된 기록을 지울 수 없습니다.'; });
    return this.queue;
  }
}
