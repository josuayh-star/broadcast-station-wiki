# 케이블 커넥터

<ItemCard id="cable_connector" />

## 개요 및 사용 방법

**케이블 커넥터**는 블록의 **6면 모두**(바닥, 천장, 벽면)에 설치할 수 있는 1채널 수동 중계 및 분배 허브입니다. 연결된 장비의 성격에 따라 **스튜디오 신호 모드** 또는 **유선방송(CATV) 버스 모드**로 자동 전환되어 동작합니다.

- **스튜디오 신호 모드 (1입력 / 다중 출력)**:
  - 상류 장비([방송 카메라](/ko/items/camera), [수신 안테나](/ko/items/tv_antenna), [사운드 믹서](/ko/items/sound_mixer) 등) `1`개를 커넥터 핀에 입력으로 연결합니다.
  - 입력이 연결된 커넥터를 케이블로 다시 클릭하면 **커넥터 분기 출력**으로 동작하여, 하나의 신호를 여러 장비로 분배하거나 벽·천장을 따라 다음 커넥터로 깔끔하게 연장할 수 있습니다.
- **CATV 버스 모드**:
  - [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster), [유선방송 신호 증폭기](/ko/items/cable_amplifier), CATV 모드의 [실내·유선 방송 차단기](/ko/items/line_breaker)와 연결하거나 [동축 케이블](/ko/items/coaxial_cable)로 커넥터·TV를 이으면 무방향성 CATV 동축 허브로 동작합니다.
  - CATV 링크가 연결된 커넥터를 **빈손으로 우클릭**하면 현재 통과 중인 유선 채널 목록과 신호 품질(`%`)을 확인할 수 있습니다.
- **전체 분리**: [케이블 가위](/ko/items/cable_cutter), 바닐라 **가위**(내구도 `1` 소모), 또는 케이블을 든 채 `Shift + 우클릭`하면 연결된 모든 케이블이 분리·회수됩니다.

## 세부 사양 및 메커니즘

- **설치 방향**: 클릭한 면 기준 `6`방향(`UP`, `DOWN`, `NORTH`, `SOUTH`, `EAST`, `WEST`) 모두 지원.
- **전원 불필요**: 완전 수동 소자로 작동하며 AC 전선이 필요하지 않습니다.
- **CATV 자동 승격**: 아직 실제 스튜디오 소스와 연결되지 않은 순수 커넥터 체인(`hasTrueStudioLink == false`)이 CATV 망과 이어지면 자동으로 대칭형 CATV 동축 버스로 승격됩니다.
- **CATV 분배 손실**: CATV 신호를 `N`갈래(`N ≥ 2`)로 분배할 경우 수동 분배 손실(2분기 `+20m`, `N`분기 `20 + (N - 2) × 14`m 유효 거리)이 적용됩니다.
- **혼선 방지**: 이미 실제 스튜디오 신호가 흐르는 커넥터는 CATV 동축 버스와 섞어 연결할 수 없습니다.

## 관련 문서

- [케이블, 커넥터 및 도구](/ko/guides/cables-and-tools)
- [2채널 멀티 커넥터](/ko/items/multi_connector_2) · [4채널 멀티 커넥터](/ko/items/multi_connector_4)
- [일반 케이블](/ko/items/broadcast_cable) · [동축 케이블](/ko/items/coaxial_cable) · [케이블 가위](/ko/items/cable_cutter)
