# 유선방송 전용 커넥터

<ItemCard id="catv_connector" />

::: warning 구버전 (Deprecated) 아이템
**유선방송 전용 커넥터**(`catv_connector`)는 지원 종료된 구버전 아이템으로, 표준 [케이블 커넥터](/ko/items/cable_connector)에 통합되었습니다. 기존 월드와의 하위 호환성을 위해 블록 및 조합법만 남아 있습니다.
:::

## 자동 변환 동작

- **플레이어 인벤토리 내**: 플레이어 인벤토리(주 인벤토리 또는 왼손)에 `catv_connector`가 들어 있으면 `inventoryTick`이 자동으로 동일 개수의 [케이블 커넥터](/ko/items/cable_connector)(`broadcaststation:cable_connector`)로 즉시 교체합니다.
- **월드 내 기존 블록**: 구버전 월드에 이미 설치되어 있던 `catv_connector` 블록은 서버 틱이 처음 실행될 때 동일한 `FACING` 방향을 유지한 채 [케이블 커넥터](/ko/items/cable_connector)로 자동 마이그레이션되며, 기존 이웃 연결을 모두 보존하고 해당 구버전 링크에 차폐 [동축 케이블](/ko/items/coaxial_cable)의 `2배` 거리 보너스를 적용합니다.

## 개요 및 사용법

새로운 CATV 배선에는 통합된 [케이블 커넥터](/ko/items/cable_connector)를 사용하세요. [케이블 커넥터](/ko/items/cable_connector)를 CATV 장치([유선 방송기](/ko/items/cable_broadcaster), [유선방송 신호 증폭기](/ko/items/cable_amplifier), CATV가 연결된 [실내·유선 방송 차단기](/ko/items/line_breaker), [동축 케이블](/ko/items/coaxial_cable))와 연결하면 자동으로 방향성 없는 CATV 분배·중계 허브로 작동합니다.

- (변환 전 구버전 블록에서) 빈손으로 **우클릭**하면 연결된 CATV 링크 수와 활성 채널 상태를 확인할 수 있습니다.
- **케이블 분리**: **가위**, [케이블 가위](/ko/items/cable_cutter), 또는 케이블을 든 상태의 **Shift + 우클릭**으로 연결된 모든 선을 분리합니다.

## 전력 및 전기 규격

수동 분배 블록 — **별도의 AC 전원이 필요하지 않습니다**.

## 세부 메커니즘 및 사양

- **자동 전환 대상**: `broadcaststation:cable_connector` (`BroadcastConnectorBlock`).
- **수동 분배 손실**: 2갈래 이상으로 분기되는 노드는 분기 수에 따른 삽입 손실(2분기 `+20m`, `N ≥ 3`분기 `+(20 + (N - 2) × 14)m` 유효 거리)이 추가됩니다.
- **단일 핀 무극성 구조**: 블록의 6면(`NORTH`, `SOUTH`, `EAST`, `WEST`, `UP`, `DOWN`) 어디에나 부착할 수 있습니다.

## 관련 문서

- [케이블 커넥터](/ko/items/cable_connector)
- [유선 방송 (CATV) 가이드](/ko/guides/cable-tv)
- [동축 케이블](/ko/items/coaxial_cable)
- [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster)
