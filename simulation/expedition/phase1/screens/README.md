# P220 화면 검사

Chromium에서 같은 조건을 PC와 스마트폰 세로 화면으로 각각 확인했다. 로컬 빌드라 표시는 BUILD LOCAL이다. [재현 명령](../README.md)과 [상점별 상태 대조 기록](shop.json)을 함께 남겼다.

첫 여섯 행은 미리보기와 실탄 표시를 확인하기 위해 전투 상황을 고정한 화면이다. 상점부터 전투 복원까지는 시드 `저배율-13`의 원정에서 무료 교체, 구매, 보관, 장착, 강화와 이어하기를 조작했다. 화면별 상태 14건이 일치했고 6교전에서 표시한 피해 9만큼 실제 체력이 169에서 160으로 줄었다. 마지막 세 행은 과거 저장과 경계 조건을 따로 검사한 화면이다. 전량 보유는 검사용으로 소유 목록을 채웠다.

|확인한 상태|1440×900|390×844|
|---|---|---|
|빈 탄창|[PC](d-empty.png)|[세로](m-empty.png)|
|부분 장전|[PC](d-partial.png)|[세로](m-partial.png)|
|마지막 표준탄 소진|[PC](d-burn.png)|[세로](m-burn.png)|
|이전 약실 회송과 새 예약|[PC](d-return.png)|[세로](m-return.png)|
|충격 전환|[PC](d-shock.png)|[세로](m-shock.png)|
|조기 처치와 미발사|[PC](d-early.png)|[세로](m-early.png)|
|최초 진열|[PC](d-shop.png)|[세로](m-shop.png)|
|무료 교체|[PC](d-rerolled.png)|[세로](m-rerolled.png)|
|동일 슬롯 보관|[PC](d-stored.png)|[세로](m-stored.png)|
|장착 전환|[PC](d-equipped.png)|[세로](m-equipped.png)|
|저배율 권총 조준경 수치 비교|[PC](d-upgrade.png)|[세로](m-upgrade.png)|
|구매와 강화 완료|[PC](d-bought.png)|[세로](m-bought.png)|
|실제 표적 피해 미리보기|[PC](d-loaded.png)|[세로](m-loaded.png)|
|전투 재개|[PC](d-combat-resumed.png)|[세로](m-combat-resumed.png)|
|27판 중량 그립|[PC](d-v27-grip.png)|[세로](m-v27-grip.png)|
|표준탄 9발에서 8발로 제거|[PC](d-removal-threshold.png)|[세로](m-removal-threshold.png)|
|부착물 전량 보유|[PC](d-all-owned-fixture.png)|[세로](m-all-owned-fixture.png)|
