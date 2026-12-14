# 케이블 가위

<ItemCard id="cable_cutter" />

## 개요 및 사용 방법

**케이블 가위**는 방송 장비에 연결된 모든 신호 케이블을 한 번에 깔끔하게 분리하고 아이템으로 회수하는 전용 정비 도구입니다.

- **케이블 일괄 회수**: 케이블이 연결된 방송 장비를 **우클릭**하면 해당 블록의 모든 입출력 신호선을 즉시 절단하여 `일반 케이블` 또는 `동축 케이블` 아이템으로 드롭합니다.
- **발전 과제**: 생방송(ON AIR) 중인 장비의 케이블을 끊으면 ***화면 조정 중*** 발전 과제가 달성됩니다.

## 세부 사양 및 메커니즘

| 항목 | 규격 |
| --- | --- |
| 내구도 | `250`회 (실제 케이블을 끊었을 때만 `1` 소모) |
| 최대 겹치기 | `1`개 |
| 회수 아이템 | `CableNetworkData` 기록을 참조해 원래 배선된 `일반 케이블` 또는 `동축 케이블` 그대로 드롭 |
| 대체 도구 | 바닐라 **가위(Shears)**로도 방송 장비의 케이블 절단 가능 (내구도 `1` 소모) |

### 지원 장비 목록 (`CableCutHelper`)
케이블 가위는 아래 모든 신호 배선 장비를 지원합니다:
- [케이블 커넥터](/ko/items/cable_connector), [2채널](/ko/items/multi_connector_2)·[4채널 멀티 커넥터](/ko/items/multi_connector_4), [유선방송 전용 커넥터](/ko/items/catv_connector)
- [방송 카메라](/ko/items/camera), [탁상형 마이크](/ko/items/desk_mic), [천장형 마이크](/ko/items/ceiling_mic), [사운드 믹서](/ko/items/sound_mixer), [스튜디오 효과음 사운드 패드](/ko/items/sound_pad)
- [비디오 스위처](/ko/items/video_switcher), [방송 컴퓨터](/ko/items/computer), [테이프 데크](/ko/items/mc_player), [VCR](/ko/items/vcr), [자동 자막기](/ko/items/auto_ticker), [ON AIR 전광판](/ko/items/on_air_sign), [스튜디오 타이머](/ko/items/studio_timer)
- [방송 송출기](/ko/items/transmitter), [방송 중계기](/ko/items/relay_station), [방송용 현장 송신기](/ko/items/field_transmitter), [방송용 수신기](/ko/items/broadcast_receiver)
- [TV](/ko/items/tv), [수신 안테나](/ko/items/tv_antenna), [FM 라디오](/ko/items/radio)
- [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster), [유선방송 신호 증폭기](/ko/items/cable_amplifier), [실내·유선 방송 차단기](/ko/items/line_breaker), [실내방송 스피커](/ko/items/pa_speaker)

*(연결된 케이블이 없는 장비를 클릭하면 내구도가 소모되지 않으며 `연결된 케이블이 없습니다.` 메시지가 표시됩니다.)*

## 관련 문서

- [케이블, 커넥터 및 도구](/ko/guides/cables-and-tools)
- [일반 케이블](/ko/items/broadcast_cable) · [동축 케이블](/ko/items/coaxial_cable)
- [케이블 커넥터](/ko/items/cable_connector) · [발전 과제](/ko/reference/advancements)
