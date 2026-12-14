# 현장 취재 및 배터리

Broadcast Station은 스튜디오 밖에서도 생방송 **현장 취재(ENG)**를 진행할 수 있습니다. 기자는 무선 카메라, 무선 마이크, 수신 이어폰으로 현장 영상과 음성을 [방송용 수신기](/ko/items/broadcast_receiver)로 보내고, [배터리 충전 스테이션](/ko/items/battery_charger)에서 장비를 급속 충전할 수 있습니다.

<WiringDiagram id="field-reporting" />

## 무선 도달 거리 및 중계 구성

현장 카메라와 마이크는 [방송용 수신기](/ko/items/broadcast_receiver)(영상 `V1`~`V4`, 음성 `A1`~`A4`)로 직접 연결하거나 현장 송신기를 거쳐 중계합니다.

- **수신기 직접 연결**: 개활지 기준 최대 **`96m`**.
- **송신기 중계 연결**: 카메라·마이크에서 송신기까지 최대 **`72m`**, 송신기에서 수신기까지는 [방송용 현장 송신기](/ko/items/field_transmitter)(`100V~350V` AC, 벽 부착 시 지향성) 최대 **`180m`**, [휴대용 방송 송신기](/ko/items/portable_transmitter)(설치·소지 가능) 최대 **`120m`**.
- **신호 감쇠**: 경로상의 고체 블록과 비·폭풍우는 유효 거리를 줄입니다. 신호가 약해지거나 끊기면 액션바 알림으로 표시됩니다.

## 현장 취재 기본 절차

1. **수신기 배선**: [방송용 수신기](/ko/items/broadcast_receiver)에 `100V~350V` AC 전원을 연결하고, 왼쪽 **영상 OUT**을 [비디오 스위처](/ko/items/video_switcher) 또는 [방송 컴퓨터](/ko/items/computer)에, 오른쪽 **음성 OUT**을 [사운드 믹서](/ko/items/sound_mixer)에 연결합니다.
2. **장비 페어링**: 카메라·마이크를 들고 수신기(또는 먼저 수신기와 페어링한 송신기)를 **우클릭**하거나, 수신기 메뉴의 **주변 검색**을 눌러 등록합니다.
3. **핸즈프리 장착**: **가슴 슬롯**에 [착용형 바디팩 무선 마이크](/ko/items/bodypack_mic)(`M` 키 음소거), **머리 슬롯**에 [현장 기자용 수신 이어폰](/ko/items/reporter_earpiece)(`K` / `Shift + K`로 `CH 1`~`CH 13` 전환, `J` 키 음소거)을 착용합니다.
4. **촬영 송출**: [휴대용 무선 카메라](/ko/items/wireless_camera)를 들고 `Shift + 우클릭`으로 송출을 켠 뒤, `우클릭`으로 뷰파인더를 보고 휠로 줌을 조절합니다.

## 배터리 및 급속 충전

모든 충전식 장비는 제작 시 `100%` 충전 상태이며 `0%`가 되면 자동으로 꺼지거나 음소거됩니다. `80V~350V` AC가 연결된 [배터리 충전 스테이션](/ko/items/battery_charger)은 슬롯 `4`개를 동시에 **24배속**으로 충전합니다.

| 장비 | 사용 시간 / 횟수 | 완충 시간 (`0%` → `100%`) |
| --- | --- | --- |
| [휴대용 무선 카메라](/ko/items/wireless_camera) | 약 30분 (송출 ON 기준) | **75초** |
| [휴대용 방송 송신기](/ko/items/portable_transmitter) | 약 30분 (설치·연결 기준) | **75초** |
| [휴대용 FM 라디오](/ko/items/portable_radio) | 약 40분 (전원 ON 기준) | **100초** |
| [휴대용 전파 측정기 (RF 미터)](/ko/items/rf_meter) | 약 40분 (스캔 ON 기준) | **100초** |
| [무선 조명 컨트롤 리모컨](/ko/items/lighting_remote) | 300회 전송 | **100초** |
| [스위처 리모컨](/ko/items/switcher_remote) | 400회 전환 | **100초** |
| [휴대용 무선 마이크](/ko/items/wireless_mic) | 약 45분 (음소거 해제) | **112.5초** |
| [착용형 바디팩 무선 마이크](/ko/items/bodypack_mic) | 약 60분 (음소거 해제) | **150초** |
| [현장 기자용 수신 이어폰](/ko/items/reporter_earpiece) | 약 60분 (음소거 해제) | **150초** |

## 팁

- **바디팩 마이크**와 **수신 이어폰**을 함께 착용하면 양손이 자유로워 무선 카메라 조작이 편합니다.
- 충전 스테이션을 빈손으로 우클릭하면 `100%` 완충된 장비부터 우선 꺼내집니다.

## 관련 문서

- [휴대용 무선 카메라](/ko/items/wireless_camera) · [휴대용 무선 마이크](/ko/items/wireless_mic) · [착용형 바디팩 무선 마이크](/ko/items/bodypack_mic)
- [현장 기자용 수신 이어폰](/ko/items/reporter_earpiece) · [배터리 충전 스테이션](/ko/items/battery_charger) · [방송용 수신기](/ko/items/broadcast_receiver)
- [조작키 및 HUD](/ko/reference/controls) · [전력 및 전기 규격](/ko/getting-started/power)
