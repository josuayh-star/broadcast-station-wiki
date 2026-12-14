# 첫 방송 송출하기

스튜디오 카메라 촬영부터 거실 TV 시청까지 가장 기본적인 생방송 송출 4단계입니다.

<WiringDiagram id="basic-broadcast" />

## 준비물

- [방송 카메라](/ko/items/camera) × 1
- [방송 송출기](/ko/items/transmitter) × 1
- [TV](/ko/items/tv) × 1
- [수신 안테나](/ko/items/tv_antenna) × 1 *(선택 사항, 원거리 화질 개선)*
- [일반 케이블](/ko/items/broadcast_cable) × 2~4
- **Create: Electro Energetics** 전력선

## 1. 전원 연결

각 장비의 전기 단자 2곳에 AC 전력을 연결합니다:
- [방송 카메라](/ko/items/camera): **100~350V AC** (220V 권장)
- [방송 송출기](/ko/items/transmitter): **80V 이상 AC** (고출력 송출 시 최대 35,000V까지 지원)

## 2. 카메라와 송출기 연결

1. 손에 [일반 케이블](/ko/items/broadcast_cable)을 듭니다.
2. [방송 카메라](/ko/items/camera)를 우클릭한 뒤 [방송 송출기](/ko/items/transmitter)를 우클릭해 연결합니다.
3. *(선택)* 마이크를 추가하려면 먼저 마이크를 [사운드 믹서](/ko/items/sound_mixer)에 연결한 다음, 믹서 출력을 송출기(또는 [비디오 스위처](/ko/items/video_switcher)의 오디오 입력)로 연결하세요. 마이크는 송출기에 직결할 수 없습니다.

## 3. 채널 및 출력 설정

[방송 송출기](/ko/items/transmitter)를 우클릭해 TV 채널(**CH 1~13**)과 출력 단계(**100W** 또는 **1kW**부터 시작 권장)를 고릅니다. 전원과 카메라 신호가 들어오면 송출이 시작됩니다.

## 4. TV 및 안테나 설치

1. [TV](/ko/items/tv)를 놓고 **100~350V AC** 전력을 연결합니다.
2. *(권장)* 지붕이나 실외에 [수신 안테나](/ko/items/tv_antenna)를 설치하고 케이블로 TV에 연결합니다.
3. TV 화면을 **Shift + 우클릭**해 전원을 켭니다.
4. TV 화면을 **우클릭**해 송출기와 같은 채널로 맞추면 화면이 나옵니다!

## 다음 단계

- [영상 제작](/ko/guides/video-production) — 여러 카메라 전환 및 크로마키 합성
- [무선 송출 및 RF](/ko/guides/wireless-rf) — 고출력 송신탑 및 중계기 구축
- [테이프 및 24시간 자동 편성](/ko/guides/tapes-and-automation) — 녹화 방송 및 자동 편성표
