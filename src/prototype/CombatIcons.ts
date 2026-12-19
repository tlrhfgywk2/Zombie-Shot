// Crosshair, incisions, burst, and shock come from the original GameUI.
const burst = 'm13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z';
const shock = 'm12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z';
const cartridges = '<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>';
const explosionColor = 'explosion';

const icons = {
  grip: ['손잡이', '<path d="M5 3h14v4h-3l-3 13H5L8 7H5zM8 7h8m-8 4 6-2m-7 6 6-2m-7 6 6-2"/>'],
  shield: ['보호막', '<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/>'],
  mutation: ['변이', '<path d="M5 2c0 11 14 9 14 20M19 2C19 13 5 11 5 22M6 5h12M9 9h6M9 15h6M6 19h12"/>'],
  support: ['지원', '<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],
  damage: ['기본 피해', '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],
  heat: ['발열', '<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>', 'heat'],
  wound: ['상처', '<path d="M5 4l14 16M19 4L5 20"/>', 'wound'],
  explosive: ['표적 폭발치', `<path d="${burst}"/>`, explosionColor],
  spread: ['다른 표적 폭발치', `<path d="${burst}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`, explosionColor],
  consumption: ['기폭 소모', `<path d="${burst}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`, explosionColor],
  shock: ['충격', '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>', 'shock'],
  transfer: ['충격 전이율', `<path d="${shock}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`, 'impact'],
  vulnerability: ['취약', '<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>', 'vulnerability'],
  turns: ['지속 시간', '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],
  copy: ['복제', '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],
  echo: ['반향 타격', '<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],
  credits: ['보급권', '<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Zm11 0v3m0 2v2m0 2v3"/>'],
  stock: ['현재 탄약', '<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>', 'stock'],
  followUp: ['직전 직접 피해 계승', '<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],
  finisher: ['마지막 탄 피해 배율', '<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],
  execution: ['처형 피해 배율', '<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],
  resonance: ['최다 탄종당 추가 피해', cartridges],
  mixed: ['서로 다른 탄종당 추가 피해', '<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],
  convergence: ['이전 타격당 추가 피해', '<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],
  pursuit: ['계열 전환 추가 타격', '<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>'],
} as const satisfies Record<string, readonly [label: string, svg: string, color?: string]>;

export type CombatIcon = keyof typeof icons;

export function combatIconLabel(icon: CombatIcon) {
  return icons[icon][0];
}

export function combatIcon(icon: CombatIcon) {
  const [, shape, color] = icons[icon];
  return `<svg class="combat-icon" data-combat-icon="${icon}"${color ? ` data-icon-color="${color}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg>`;
}
