# 전력 및 전기 규격

Broadcast Station은 **Create: Electro Energetics**의 실시간 전기 시뮬레이션과 직접 연동됩니다. 거의 모든 활성 스튜디오 장비, 송출기, 수신기, 충전기는 고유 저항($\Omega$)과 내열 한계를 가지며, **전압 부족 시 작동하지 않고 과전압 시 발열·연기 발생 후 폭발**합니다(*방송 사고 발생!* 발전 과제 달성 조건).

## 전압 등급 구분

### 일반 스튜디오 및 가전 장비 (100V~350V AC)
대부분의 스튜디오·수신 장비는 표준 **220V AC** 배전망을 기준으로 설계되었으며 **최대 허용 전압은 350V AC**입니다. 350V를 초과하는 전력을 인가하면 열이 누적되어 연기가 나다가 폭발합니다.

### 저전압 허용 장비 (80V~350V AC)
일부 보조 장비는 **80V AC**부터 정상 작동합니다(상한 **350V AC** 동일):
- [유선방송 신호 증폭기](/ko/items/cable_amplifier)
- [배터리 충전 스테이션](/ko/items/battery_charger)
- [FM 라디오](/ko/items/radio) *(내장 충전식 배터리로도 작동 가능)*

### 고전압 RF 송출 설비 (최대 35,000V / 30,000V AC)
- [방송 송출기](/ko/items/transmitter): 10kW~100kW 고출력 송출 시 변전소급 고압선을 연결할 수 있도록 최대 **35,000V AC(35kV)**까지 견딥니다. 최소 동작 임계치는 **80V AC**(`TransmitterBlockEntity.MIN_OPERATING_VOLTAGE` 기준 120V)입니다.
- [방송 중계기](/ko/items/relay_station): 최대 **30,000V AC(30kV)**까지 견딥니다.

## 전체 장비 전기 규격표

아래 수치는 `1.2.0beta4` 소스 코드의 각 `SimulatedDeviceType` 및 `BlockEntity` 정의에서 직접 확인한 값입니다.

| 장비 | 최소 동작 전압 | 최대 안전 전압 | 저항 ($\Omega$) | 기준 소비 전력 (@ 220V) |
| --- | --- | --- | --- | --- |
| [방송 카메라](/ko/items/camera) | 100V | 350V | 1000 Ω | ~48.4W |
| [TV](/ko/items/tv) | 100V | 350V | 1000 Ω (대기 시 500,000 Ω) | ~48.4W (작동) / ~0.1W (대기) |
| [방송 컴퓨터](/ko/items/computer) | 100V | 350V | 500 Ω | ~96.8W |
| [테이프 데크](/ko/items/mc_player) | 100V | 350V | 1000 Ω | ~48.4W |
| [자동 자막기](/ko/items/auto_ticker) | 100V | 350V | 1000 Ω | ~48.4W |
| [방송용 수신기](/ko/items/broadcast_receiver) | 100V | 350V | 800 Ω | ~60.5W |
| [방송용 현장 송신기](/ko/items/field_transmitter) | 100V | 350V | *동적 / BlockEntity* | ~96.8W (툴팁 기준) |
| [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster) | 100V | 350V | 1000 Ω | ~48.4W |
| [유선방송 신호 증폭기](/ko/items/cable_amplifier) | 80V | 350V | 1500 Ω | ~32.3W |
| [FM 라디오](/ko/items/radio) | 80V (또는 배터리) | 350V | 2400 Ω (전원 OFF 시 12,000 Ω) | ~20.2W |
| [배터리 충전 스테이션](/ko/items/battery_charger) | 80V | 350V | 작동 800 Ω / 슬롯 비례 (최소 250 Ω, 대기 8000 Ω) | ~60.5W (1슬롯 기준) |
| [뉴스 앵커 프롬프터](/ko/items/teleprompter) | 100V | 350V | 1200 Ω | ~40.3W |
| [천장형 스튜디오·공연 조명](/ko/items/studio_light) | 100V | 350V | 활성 600 Ω (밝기에 따라 400~3000 Ω, 대기 8000 Ω) | ~80.7W |
| [벽걸이 조명 조정 콘솔](/ko/items/lighting_controller) | 100V | 350V | 1500 Ω | ~32.3W |
| [스튜디오 효과음 사운드 패드](/ko/items/sound_pad) | 100V | 350V | 1200 Ω | ~40.3W |
| [실내방송 스피커](/ko/items/pa_speaker) | *케이블 70V/100V 공급* | 350V | 1200 Ω | 오디오 소스/믹서 케이블로부터 공급 |
| [방송 송출기](/ko/items/transmitter) | 80V~120V | 35,000V | RF 출력 단계별 가변 (대기 5000 Ω) | 25W ~ 165,000W |
| [방송 중계기](/ko/items/relay_station) | 80V | 30,000V | RF 출력 단계별 가변 (기본 5000 Ω) | RF 출력 단계별 비례 |

## 별도 AC 전원선이 필요 없는 장비

아래 블록은 Electro Energetics AC 전력 단자를 연결할 필요가 없습니다:
- [비디오 스위처](/ko/items/video_switcher), [VCR](/ko/items/vcr), [테이프 작업대](/ko/items/tape_workbench), [ON AIR 전광판](/ko/items/on_air_sign), [스튜디오 타이머](/ko/items/studio_timer)
- [탁상형 마이크](/ko/items/desk_mic), [천장형 마이크](/ko/items/ceiling_mic), [사운드 믹서](/ko/items/sound_mixer)
- [수신 안테나](/ko/items/tv_antenna), [스튜디오 크로마키 스크린](/ko/items/chroma_key_screen)
- [케이블 커넥터](/ko/items/cable_connector), [2채널 멀티 커넥터](/ko/items/multi_connector_2), [4채널 멀티 커넥터](/ko/items/multi_connector_4), [실내·유선 방송 차단기](/ko/items/line_breaker)
- [실내방송 스피커](/ko/items/pa_speaker) *(별도 AC 전원선 없이 오디오 케이블로 70V/100V 정전압 구동을 받습니다. 참고: 인게임 Ponder 장면에는 유선방송 신호 증폭기가 표시되지만, 실제 코드상 증폭기는 CATV 전용으로 제한됩니다)*

## 배터리 기반 휴대용 장비

무선·휴대용 장비는 내장 배터리로 동작하며 [배터리 충전 스테이션](/ko/items/battery_charger)에 꽂아 충전합니다. 장비별 배터리 용량과 충전 속도는 [현장 취재 및 배터리](/ko/guides/field-reporting)를 참고하세요.
