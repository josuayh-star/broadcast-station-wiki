# 유선방송 신호 증폭기

<ItemCard id="cable_amplifier" />

## 개요 및 사용법

**유선방송 신호 증폭기**(`cable_amplifier`)는 [유선 방송 (CATV)](/ko/guides/cable-tv) 동축 망을 위한 양방향 간선 중계 증폭기입니다. 장거리 케이블 배선 도중에 설치해 감쇠된 유선 신호를 다시 복원합니다.

1. CATV 간선 경로에 증폭기를 설치하고 양쪽 전기 단자에 **80V~350V AC** 전원을 공급합니다.
2. [일반 케이블](/ko/items/broadcast_cable) 또는 [동축 케이블](/ko/items/coaxial_cable)을 사용해 양쪽 단자를 유효한 CATV 노드([유선 방송기](/ko/items/cable_broadcaster), [케이블 커넥터](/ko/items/cable_connector), 다른 증폭기, [실내·유선 방송 차단기](/ko/items/line_breaker), [TV](/ko/items/tv))와 연결합니다.
3. 빈손으로 **우클릭**하면 증폭기를 통과 중인 활성 CATV 채널과 신호 품질(%)을 확인할 수 있습니다.

## 전력 및 전기 규격

| 항목 | 사양 |
| --- | --- |
| 최소 작동 전압 | **80.0 V AC** |
| 최대 안전 전압 | **350.0 V** (350V 초과 시 과열 및 폭발) |
| 전기 저항 | **1,500.0 Ω** (220V 기준 약 32.3 W) |
| 단자 | AC 단자 2개 (Electro Energetics) |

::: warning 무전원 시 하류 신호 차단
증폭기에 공급되는 전압이 **80.0 V AC 미만**이면 신호를 그냥 통과시키지 않고 **하위 구간의 CATV 신호 전파를 완전히 차단**합니다.
:::

## 세부 메커니즘 및 사양

- **양방향 대칭 단자**: 두 케이블 핀(`getPinOffset`)은 입출력 구분이 없는 대칭형 CATV 단자로, 양방향 어느 쪽으로도 신호를 중계합니다.
- **최대 복원 거리 (`MAX_BOOSTABLE_SEGMENT_DISTANCE`)**: **유효 110.0m**.
  - 입력 측 유효 누적 거리가 `110.0m` 이하이면 유효 거리를 **0m**로 초기화합니다(경로상 증폭기당 1회).
  - 입력 측 유효 누적 거리가 `110.0m`를 초과한 경우 **55.0m**만 차감합니다(`max(0, segDist - 55.0)`).
- **잡음 한계 및 다단 증폭 페널티**:
  - 증폭기는 입력 전 신호의 잡음 상한(품질) 이상으로 신호 대 잡음비를 되살릴 수 없습니다(`noiseCeiling = min(prevCeiling, evalCatvCoaxQuality(preAmpSegDist))`).
  - 증폭기를 거칠 때마다 단계별 잡음 페널티 `0.020 + (1.0 - 입력품질) × 0.040`이 누적됩니다.
  - 직렬 **4단 이상**부터는 추가 증폭기당 **+0.030**(+3.0%)의 페널티가 더해집니다(최대 누적 페널티 `0.88`).
- **CATV 전용 배선 규칙**: 케이블 연결 로직상 `cable_amplifier`는 CATV 망 전용 장치이므로 마이크나 [실내방송 스피커](/ko/items/pa_speaker)와는 직접 연결할 수 없습니다.
- **케이블 분리**: **가위**, [케이블 가위](/ko/items/cable_cutter)로 우클릭하거나 케이블을 들고 **Shift + 우클릭**하면 연결된 모든 케이블이 분리됩니다.

## 관련 문서

- [유선 방송 (CATV) 가이드](/ko/guides/cable-tv)
- [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster)
- [케이블 커넥터](/ko/items/cable_connector)
- [실내·유선 방송 차단기](/ko/items/line_breaker)
- [동축 케이블](/ko/items/coaxial_cable)
- [전력 및 전기 규격](/ko/getting-started/power)
