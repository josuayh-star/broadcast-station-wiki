# 방송용 수신기

<ItemCard id="broadcast_receiver" />

## 개요 및 사용법

**방송용 수신기**는 스튜디오에 설치하는 현장 취재(ENG) 무선 베이스 스테이션입니다. 야외의 무선 카메라, 무선 마이크, 바디팩 마이크, [방송용 현장 송신기](/ko/items/field_transmitter), [휴대용 방송 송신기](/ko/items/portable_transmitter)로부터 신호를 수신해 **영상 4채널(`V1–V4`)**과 **음성 4채널(`A1–A4`)**로 출력합니다.

1. 스튜디오에 설치하고 **`100 V ~ 350 V` AC** 전원을 연결합니다.
2. **무선 장비 페어링**:
   * [휴대용 무선 카메라](/ko/items/wireless_camera), [휴대용 무선 마이크](/ko/items/wireless_mic), [착용형 바디팩 무선 마이크](/ko/items/bodypack_mic), [방송용 현장 송신기](/ko/items/field_transmitter), [휴대용 방송 송신기](/ko/items/portable_transmitter) 아이템을 들고 설치된 방송용 수신기를 우클릭해 페어링하거나,
   * 빈손 우클릭으로 수신기 GUI를 열고 **주변 검색** 버튼을 눌러 범위 내 미등록 무선 장비를 자동 등록합니다.
3. **출력 배선**:
   * 수신기의 **왼쪽(영상 OUT)**을 [일반 케이블](/ko/items/broadcast_cable)로 클릭해 `V1–V4`를 [비디오 스위처](/ko/items/video_switcher), [방송 컴퓨터](/ko/items/computer), [TV](/ko/items/tv), [VCR](/ko/items/vcr) 또는 커넥터로 연결합니다. *(참고: [방송 송출기](/ko/items/transmitter), [방송 중계기](/ko/items/relay_station), [방송용 현장 송신기](/ko/items/field_transmitter), [사운드 믹서](/ko/items/sound_mixer)에는 직결할 수 없습니다.)*
   * 수신기의 **오른쪽(음성 OUT)**을 클릭해 `A1–A4`를 [사운드 믹서](/ko/items/sound_mixer), [방송 컴퓨터](/ko/items/computer) 또는 커넥터로 연결합니다.
4. **가위**로 우클릭하면 연결된 출력 케이블을 분리해 회수합니다.

## 전력 및 전기 규격

* **동작 전압**: 최소 **`100 V` AC**(`MIN_OPERATING_VOLTAGE`), 정격 `220 V`.
* **최대 안전 전압**: **`350 V`**(`BroadcastReceiverDevice`).
* **부하 저항**: **`800 Ω`** 고정 저항 부하.
* **조명**: 전원이 공급되면(`ON = true`) 밝기 `4`의 빛을 냅니다.

## GUI 조작

우클릭 시 **방송용 수신기** 콘솔(`BroadcastReceiverScreen`)이 열립니다.

* **이름 입력칸 및 저장**: 현장 송신기 목록에 표시될 수신기 이름(최대 `32`자)을 저장합니다.
* **주변 검색**: 수신 범위 내 미등록 현장 송신기, 휴대용 송신기, 무선 카메라(설치형·휴대형), 무선/바디팩 마이크를 스캔해 빈 슬롯에 자동 등록합니다.
* **영상 출력 (`V1–V4`) 및 음성 출력 (`A1–A4`)**:
  * **슬롯 정보**: 등록된 입력 소스 이름과 실시간 링크 품질(`60%` 이상 초록, 미만 노랑, `0%` 빨강)을 표시합니다.
  * **출력 대상 버튼 (`---` 또는 기기명)**: 해당 슬롯에 매핑된 출력 케이블 대상을 순환 교체합니다.
  * **`선택` 버튼**: 등록된 입력 소스를 해당 슬롯으로 전환합니다.
  * **`X` 버튼**: 해당 슬롯에 등록된 입력 소스를 비웁니다.

## 세부 메커니즘 및 규격

* **직접 수신 거리**: 무선 카메라·마이크와의 직접 통신 시 최대 **`96 m`**(`DIRECT_WIRELESS_RANGE`).
* **중계 수신 거리**: 무선 카메라·마이크에서 [방송용 현장 송신기](/ko/items/field_transmitter)(`180 m`) 또는 [휴대용 방송 송신기](/ko/items/portable_transmitter)(`120 m`)까지 **`72 m`**(`RELAY_PICKUP_RANGE`).
* **독립된 ENG 대역**: VHF TV(`CH 1~13`) 및 FM 라디오(`88.0~108.0 MHz`)와 완전히 분리된 주파수를 사용하므로 지상파 송출과 간섭하지 않습니다.

## 관련 문서

* [무선 송출 및 RF](/ko/guides/wireless-rf)
* [현장 취재 및 배터리](/ko/guides/field-reporting)
* [방송용 현장 송신기](/ko/items/field_transmitter)
* [휴대용 방송 송신기](/ko/items/portable_transmitter)
* [비디오 스위처](/ko/items/video_switcher)
* [사운드 믹서](/ko/items/sound_mixer)
