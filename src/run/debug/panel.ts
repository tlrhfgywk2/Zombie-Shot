import { describeReport } from './report';
import type { Recorder } from './recorder';

export function mountReportPanel(main: HTMLElement, recorder: Recorder) {
  const button = document.createElement('button');
  button.className = 'report-button';
  button.textContent = '기록';
  button.setAttribute('aria-label', '개발자 작전 기록');
  main.querySelector('.mission-brand')!.replaceWith(button);
  const panel = document.createElement('dialog');
  panel.className = 'report-panel';
  panel.setAttribute('aria-label', '개발자 작전 기록');
  panel.innerHTML = `<header><strong>개발자 작전 기록</strong><button data-close>닫기</button></header>
    <div class="report-controls"><select aria-label="보고서 선택"><option value="current">현재 작전</option><option value="failed">직전 실패</option></select>
    <button data-export>JSON 저장</button><button data-copy-report>복사</button></div>
    <output role="status"></output><textarea readonly hidden aria-label="직접 복사용 JSON"></textarea>
    <pre></pre><p>이 기기·탄약 방식별로 각 512 KiB까지 보관합니다. 오래된 상세부터 지웁니다.</p>
    <button data-clear-records>개발 기록만 삭제</button>`;
  main.append(panel);
  panel.addEventListener('keydown', event => event.stopPropagation());
  const select = panel.querySelector('select')!;
  const status = panel.querySelector('output')!;
  const fallback = panel.querySelector('textarea')!;
  const selected = () => select.value === 'failed' ? recorder.failed : recorder.current;
  const download = panel.querySelector<HTMLButtonElement>('[data-export]')!;
  const copy = panel.querySelector<HTMLButtonElement>('[data-copy-report]')!;
  function show() {
    const report = selected();
    status.textContent = recorder.warning;
    fallback.hidden = true;
    fallback.value = '';
    download.disabled = copy.disabled = !report;
    const summary = panel.querySelector('pre')!;
    try { summary.textContent = report ? describeReport(report) : '기록이 없습니다.'; }
    catch { summary.textContent = '일부 정보가 누락되었습니다.'; }
    panel.scrollTop = 0;
  }
  button.onclick = async () => {
    await recorder.ready();
    show();
    panel.showModal();
  };
  panel.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => panel.close();
  select.onchange = show;
  function manual(text: string) {
    fallback.hidden = false;
    fallback.value = text;
    fallback.focus();
    fallback.select();
    status.textContent = '아래 JSON을 길게 눌러 전체 복사하세요.';
  }
  download.onclick = () => {
    const text = JSON.stringify(selected());
    try {
      const link = document.createElement('a');
      if (!('download' in link)) return manual(text);
      link.href = URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }));
      link.download = 'zombie-shot-v1-' + select.value + '.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      status.textContent = '저장되지 않으면 복사를 이용하세요.';
    } catch { manual(text); }
  };
  copy.onclick = async () => {
    const text = JSON.stringify(selected());
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'JSON을 복사했습니다.';
    } catch { manual(text); }
  };
  panel.querySelector<HTMLButtonElement>('[data-clear-records]')!.onclick = async () => {
    if (!confirm('이 탄약 방식의 현재 기록과 직전 실패 기록을 지울까요? 게임 저장은 유지됩니다.')) return;
    await recorder.clear();
    show();
  };
}
