# 탈출 런 경제·이벤트 검증 화면

Chromium에서 1440×900 마우스와 390×844 터치를 검증했다. 시드와 플레이 기록으로 재현한 저장 상태에서 게임 UI로 구매·치료·기부·수색·주사기 사용을 확정하고, 일부 결과는 새로고침 뒤 다시 확인했다.

| 화면 | 데스크톱 | 모바일 세로 |
| --- | --- | --- |
| 예약 상점 무료 공개 | [1440](1440-scheduled-shop.png) | [390](390-scheduled-shop.png) |
| 상점 | [1440](1440-shop.png) | [390 탄약](390-shop.png) · [390 탐색 물품](390-shop-supplies.png) |
| 의료소 실제 회복량과 비용 | [1440](1440-medical.png) | [390](390-medical.png) |
| 부상당한 생존자 | [1440](1440-injured-survivor.png) | [390](390-injured-survivor.png) |
| 건강한 생존자의 답례 | [1440](1440-recovered-survivor.png) | [390](390-recovered-survivor.png) |
| 무너진 건물 비용과 확률 | [1440](1440-collapsed-building.png) | [390](390-collapsed-building.png) |
| 심층 수색 중 사망 | [1440](1440-search-death.png) | [390](390-search-death.png) |
| 의문의 주사기 확인 | [1440](1440-mysterious-injector.png) | [390](390-mysterious-injector.png) |
| 의문의 주사기 실제 결과 | [1440](1440-injector-result.png) | [390](390-injector-result.png) |

[브라우저 검증 스크립트](../../../tools/validate-run-pacing.mjs) · [런 콘텐츠와 경로 빈도](../../탈출_런_콘텐츠.md)
