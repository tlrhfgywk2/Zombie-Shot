import './style.css';
import { mountAmmoInspector } from './prototype/AmmoInspector';
import { mountCombat } from './prototype/CombatView';
import { mountRun } from './run/RunView';
import './prototype/ammoDescription.css';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('게임 루트 요소를 찾을 수 없습니다.');
const laboratory = new URLSearchParams(location.search).get('lab') === '1';
const unmount = laboratory ? mountCombat(root) : mountRun(root);
const closeInspector = mountAmmoInspector(root);
if (import.meta.hot) import.meta.hot.dispose(() => { closeInspector(); unmount(); });
