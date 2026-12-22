export function mobilityHelp(tileBlast = false) {
  return `<button type="button" class="mobility-help" popovertarget="mobility-tip" aria-label="기동력 도움말">기동력 <span aria-hidden="true">?</span></button>
    <div id="mobility-tip" popover>
      <b>기동력</b>
      <p>기동력이 높을수록 더 자주, 더 멀리 전진합니다. 접근·도약·돌진·강습에 적용됩니다. 이번 행동의 이동 거리는 표적 카드에서 확인할 수 있습니다.</p>
      ${tileBlast ? '<b>폭발·확산탄 범위</b><p>주 표적과 같은 칸 및 앞뒤 1칸이 범위입니다. 주황색 점선은 범위 안의 다른 감염체를 표시합니다. 각 탄이 발사될 때 살아 있는 표적을 기준으로 다시 판정합니다.</p>' : ''}
      <button type="button" popovertarget="mobility-tip" popovertargetaction="hide">닫기</button>
    </div>`;
}
