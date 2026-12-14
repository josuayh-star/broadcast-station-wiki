# 케이블, 커넥터 및 도구

Broadcast Station에서는 Create: Electro Energetics 전력선과 별개로 **방송 신호 케이블**을 사용해 카메라, 마이크, 믹서, 스위처, 안테나, 유선 방송(CATV), 실내 방송(PA) 장비를 연결합니다.

## 케이블 종류 비교

두 케이블의 연결 조작법은 같지만, [동축 케이블](/ko/items/coaxial_cable)은 CATV 도달 거리가 **2배**이며 더 멀리서도 보입니다.

| 항목 | [일반 케이블](/ko/items/broadcast_cable) | [동축 케이블](/ko/items/coaxial_cable) |
| --- | --- | --- |
| 가시 거리 | `48`블록 | `80`블록 |
| 스튜디오 내부 배선 | 거리 손실 없음 (`100%`) | 거리 손실 없음 (`100%`) |
| CATV 선명 도달 거리 | **`~64m`** (최대 `~125m`) | **`~128m`** (최대 `~250m`) |

## 배선 및 분리 방법

1. **단자 조준 및 시작**: 케이블을 들면 단자가 표시됩니다(**하늘/파랑** = 입력, **주황/금색** = 출력). 시작할 단자를 **우클릭**하세요.
2. **연결 완료**: 연결할 장비를 **우클릭**하면 완료됩니다(서바이벌에서 케이블 `1`개 소모). 허공이나 같은 블록을 다시 우클릭하면 취소됩니다.
3. **케이블 분리**: 케이블을 든 채 `Shift + 우클릭`으로 1개씩 분리하거나, [케이블 가위](/ko/items/cable_cutter)(또는 일반 가위)로 우클릭해 블록의 모든 케이블을 한 번에 회수하세요.

## 배선 규칙 및 커넥터

- **연결 규칙**: 같은 극성(`입력 → 입력`, `출력 → 출력`) 연결과 스튜디오 순환 루프는 차단됩니다. 마이크는 [사운드 믹서](/ko/items/sound_mixer)를 거쳐야 [비디오 스위처](/ko/items/video_switcher)에 연결되며, [방송 중계기](/ko/items/relay_station)는 [수신 안테나](/ko/items/tv_antenna)만 입력으로 받습니다.
- **[케이블 커넥터](/ko/items/cable_connector)**: `6`면 모두 설치 가능하며, 스튜디오 신호 1개를 여러 출력으로 분배하거나 CATV 동축 허브로 동작합니다.
- **[2채널](/ko/items/multi_connector_2) · [4채널 멀티 커넥터](/ko/items/multi_connector_4)**: `6`면 모두 설치 가능하며 서로 간섭 없는 `2`개 또는 `4`개 독립 채널을 제공합니다. [방송용 수신기](/ko/items/broadcast_receiver)의 `V1`~`V4`·`A1`~`A4` 묶음 배선에 좋습니다.
- **CATV 분기 손실**: 유선 방송선을 여러 갈래로 분기하면 도달 거리가 줄어드므로, 장거리 구간에는 전원이 연결된 [유선방송 신호 증폭기](/ko/items/cable_amplifier)를 배치하세요.

## 관련 문서

- [일반 케이블](/ko/items/broadcast_cable) · [동축 케이블](/ko/items/coaxial_cable) · [케이블 가위](/ko/items/cable_cutter)
- [케이블 커넥터](/ko/items/cable_connector) · [2채널 멀티 커넥터](/ko/items/multi_connector_2) · [4채널 멀티 커넥터](/ko/items/multi_connector_4)
- [유선 방송 (CATV)](/ko/guides/cable-tv) · [조작키 및 HUD](/ko/reference/controls)
