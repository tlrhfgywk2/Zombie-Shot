import type { BalanceEra } from '../data/previousAttachmentBalance';
import { ammoForEra, isRoundForEra, type V17Round as Round } from './ammoCatalog';

// 문서의 탄종과 수록 순서. 전투 판정에 쓰는 계열과는 독립적이다.
const categories = {
  standard: '일반 피해', reinforced: '일반 피해',
  split_round: '다회 피해',
  follow_up: '추가 피해', finisher: '추가 피해', execution: '추가 피해', resonance: '추가 피해', mixed: '추가 피해',
  vulnerability: '취약', pain: '취약',
  wounding_round: '상처 피해', serrated_round: '상처 피해',
  explosive: '폭발 피해', highExplosive: '폭발 피해', dispersal: '폭발 피해', residual: '폭발 피해',
  shock_round: '충격', pulse_shock_round: '충격', reserve_shock_round: '충격',
  copy: '복제',
  vent_round: '열 소모', transmute_round: '상처 전환',
  amplify_round: '지원', lead_round: '지원', overheat_round: '지원', insulate_round: '지원', preserve_round: '지원',
} satisfies Record<Round, string>;

const sortLabels = { category: '탄종별', base: '피해량', heat: '발열' } as const;
type SortKey = keyof typeof sortLabels;
const sortKeys: readonly SortKey[] = ['category', 'base', 'heat'];

export function mountAmmoSort(tabList: HTMLElement, panel: HTMLElement, isOwned: (round: Round) => boolean, era: BalanceEra) {
  const ammo = ammoForEra(era);
  const listed = (value: unknown): value is Round => isRoundForEra(value, era) && Object.hasOwn(categories, value);
  const cards = new Map<Round, HTMLButtonElement>();
  for (const button of panel.querySelectorAll<HTMLButtonElement>('[data-round]')) {
    if (listed(button.dataset.round)) cards.set(button.dataset.round, button);
  }
  const rounds = Object.keys(categories).filter(listed);
  const categoryOrder = [...new Set(rounds.map(r => categories[r]))];
  let active: SortKey = 'category';
  const ascending = { base: false, heat: true };

  const filter = document.createElement('select');
  filter.setAttribute('aria-label', '탄약 분류');
  filter.innerHTML = '<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>';
  tabList.before(filter);
  filter.addEventListener('change', update);

  function update() {
    for (const [index, key] of sortKeys.entries()) {
      const tab = tabs[index]!;
      const selected = key === active;
      const numeric = selected && key !== 'category';
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      tab.textContent = sortLabels[key] + (numeric ? (ascending[key] ? ' ↑' : ' ↓') : '');
      tab.setAttribute('aria-label', sortLabels[key] + (numeric ? (ascending[key] ? ' 오름차순' : ' 내림차순') : ''));
      tab.title = numeric
        ? (key === 'base' ? '기본 피해' : '발열') + (ascending[key] ? ' 높은 순으로 전환' : ' 낮은 순으로 전환')
        : sortLabels[key];
      if (selected) panel.setAttribute('aria-labelledby', tab.id);
    }

    const content = document.createDocumentFragment();
    const ownedRounds = rounds.filter(r => cards.has(r) && isOwned(r) && (!filter.value || ammo[r].role === filter.value));
    if (active === 'category') {
      let previous = '';
      ownedRounds.sort((a, b) => categoryOrder.indexOf(categories[a]) - categoryOrder.indexOf(categories[b]));
      for (const round of ownedRounds) {
        const category = categories[round];
        if (category !== previous) {
          const heading = document.createElement('h4');
          heading.textContent = category;
          content.append(heading);
          previous = category;
        }
        content.append(cards.get(round)!);
      }
    } else {
      const key = active;
      const sorted = ownedRounds.sort((a, b) => {
        // 복제탄의 피해는 직전 탄으로 결정된다. 고정 피해 탄 뒤에 둔다.
        if (key === 'base' && (a === 'copy' || b === 'copy')) return Number(a === 'copy') - Number(b === 'copy');
        const difference = ammo[a][key] - ammo[b][key];
        return ascending[key] ? difference : -difference;
      });
      for (const round of sorted) content.append(cards.get(round)!);
    }
    panel.replaceChildren(content);
    panel.scrollTop = 0;
  }

  const tabs = sortKeys.map((key, index) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = `ammo-sort-${key}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    tab.addEventListener('click', () => {
      if (key === active && key !== 'category') ascending[key] = !ascending[key];
      active = key;
      update();
    });
    tab.addEventListener('keydown', event => {
      const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: sortKeys.length - 1 - index };
      if (event.key === ' ') event.stopPropagation(); // 탭 선택 시 탄창 비우기 단축키를 막는다.
      if (!Object.hasOwn(offsets, event.key)) return;
      event.preventDefault();
      const next = (index + offsets[event.key as keyof typeof offsets] + sortKeys.length) % sortKeys.length;
      if (next !== index) {
        tabs[next]!.focus();
        tabs[next]!.click();
      }
    });
    tabList.append(tab);
    return tab;
  });
  update();
  return update;
}
