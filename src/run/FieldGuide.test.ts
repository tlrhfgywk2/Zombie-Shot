import { expect, it } from 'vitest';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER } from '../data/attachmentDefinitions';
import { ammo, deckPreserve } from '../prototype/ammoCatalog';
import { createOperation, createV19Operation, setEquipment, takeOffer, upgradeAttachment } from './campaign';
import { guideMarkup } from './FieldGuide';
import { kit, offersScreen, titleScreen } from './RunScreens';
import { upgradePanel } from './RunUpgrade';

it('저장이 없어도 현행 탄종과 부착물을 중복 없이 모두 열람한다', () => {
  const title = titleScreen(null);
  expect(title).toContain('data-guide="ammo"');
  expect(title).toContain('data-guide="gear"');
  const rounds = guideMarkup('ammo', 'deck');
  const items = guideMarkup('gear', 'deck');
  expect([...rounds.matchAll(/data-guide-round="([^"]+)"/g)].map(m => m[1]).sort()).toEqual(Object.keys(ammo).sort());
  expect([...items.matchAll(/data-guide-item="([^"]+)"/g)].map(m => m[1]).sort()).toEqual([...ATTACHMENT_ORDER].sort());
  expect(rounds).toContain('공격탄');
  expect(rounds).toContain('지원탄');
  expect(rounds).toContain('탄약 개조');
  expect(rounds.split('</article>')[0]).toContain('+10');
  const oldDeck = guideMarkup('ammo', 'deck', false);
  expect(oldDeck.split('</article>')[0]).toContain('+14');
  expect(oldDeck).not.toContain('탄약 개조');
  expect(rounds).toContain(deckPreserve.detail);
  expect(rounds).toContain('탄창의 마지막 탄일 때 기본 피해 2.25배');
  for (const item of Object.values(ATTACHMENT_DEFINITIONS)) expect(items).toContain(item.summary);
  expect(items).toContain('첫 턴 8발 뽑기 · 6칸 → 이후 6발 뽑기 · 4칸');
  expect(guideMarkup('gear', 'legacy')).not.toContain('발 뽑기');
  expect(guideMarkup('ammo', 'legacy')).not.toContain(deckPreserve.detail);
});

it('덱 방식은 보상·상점에서 폐기가 없고 재고 방식은 판매와 폐기를 유지한다', () => {
  const shop = { ...createV19Operation('도감'), phase: 'shop' as const, credits: 1 };
  expect(kit(shop)).not.toContain('data-open-discard');
  expect(kit({ ...shop, phase: 'reward' })).not.toContain('data-open-discard');
  const list = offersScreen(shop, 'remove');
  expect(list).toContain('표준탄 1발 제거');
  expect(list).toContain('특수탄 1발 제거');
  expect(list).toContain('보급권 부족');
  expect(list).not.toContain('판매');
  expect(offersScreen(shop, 'sell')).not.toContain('data-open-sell');
  const legacy = { ...createV19Operation('도감', 'LOCAL', '재고', 'legacy'), phase: 'shop' as const };
  expect(kit(legacy)).toContain('data-open-discard');
  expect(offersScreen(legacy, 'sell')).toContain('data-open-sell');
});

it('같은 자리에 보관·교체·강화해도 진열 카드는 현재 장착과 수치를 표시한다', () => {
  const shop = createOperation('상점 카드');
  shop.phase = 'shop';
  shop.credits = 7;
  shop.ownedAttachments = ['openingSight'];
  shop.attachments = { optic: 'openingSight' };
  shop.attachmentLevels = { openingSight: 2 };
  const id = 'encounter-1/shop/0/pistolScope';
  const scope = ATTACHMENT_DEFINITIONS.pistolScope;
  shop.offers = [{ id, name: scope.name, detail: scope.summary, price: 4, effect: { kind: 'attachment', item: scope.id } }];
  expect(offersScreen(shop)).toContain('장착 중 · 선제 조준기 +2');
  const bought = takeOffer(shop, id, shop.revision);
  expect(offersScreen(bought)).toContain(scope.summary + ' · 보관');
  const swapped = setEquipment(bought, bought.revision, 'optic', scope.id);
  expect(offersScreen(swapped)).toContain(scope.summary + ' · 장착 중');
  const upgraded = upgradeAttachment(swapped, scope.id, swapped.revision);
  const screen = offersScreen(upgraded);
  expect(screen).toContain(scope.name + ' +1');
  expect(screen).toContain('밀어낸 적은 추가 +4 · 장착 중');
  expect(screen).toContain('구매 완료');
  expect(screen).not.toContain(' · 보관');
});

it('강화 비교는 달라지는 수치와 고정 이동 보너스를 구분한다', () => {
  const run = createOperation('강화 수치');
  run.phase = 'shop';
  run.credits = 20;
  run.ownedAttachments = ['heavyBarrel','pistolScope','targetDesignator','standardBarrel','microRedDot'];
  run.attachmentLevels = { heavyBarrel: 2, pistolScope: 1, targetDesignator: 1 };
  expect(upgradePanel(run, 'heavyBarrel')).toContain('공격탄 1발 +120% → +130% · 2발 +35% → +40%');
  expect(upgradePanel(run, 'microRedDot')).toContain('첫 직격 +2 → +3 · 그 발로 처치 시 다음 손 뽑기 +1 유지');
  expect(upgradePanel(run, 'pistolScope')).toContain('첫 직격 +3 → +4 · 이번 턴 밀어낸 적은 추가 +4 → +5');
  expect(upgradePanel(run, 'targetDesignator')).toContain('폭발치 +4 → +5 · 그 발로 적 이동 시 추가 +2 유지');
  expect(upgradePanel(run)).not.toContain('제식 총열');
});
