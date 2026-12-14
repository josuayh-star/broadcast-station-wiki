# 첫 방송 송출하기

이 가이드는 인게임 **기초 TV 방송(Basic TV Broadcasting)** 및 **TV 및 안테나 수신(TV & Antenna Reception)** Ponder 장면을 기준으로, 스튜디오 촬영부터 TV 시청까지 가장 기본적인 생방송 송출 구성을 안내합니다.

## 준비물

1. [방송 카메라](/ko/items/camera) × 1
2. [방송 송출기](/ko/items/transmitter) × 1
3. [TV](/ko/items/tv) × 1
4. [수신 안테나](/ko/items/tv_antenna) × 1 *(원거리 수신 품질 향상 권장)*
5. [일반 케이블](/ko/items/broadcast_cable) × 2~4 *(거리가 멀면 [케이블 커넥터](/ko/items/cable_connector) 활용)*
6. **Create: Electro Energetics** 전원 설비 (스튜디오 장비 및 TV는 100V~350V AC, 송출기는 출력 단계에 따라 80V~35,000V AC)

> 여러 대의 카메라 전환이나 마이크 오디오 연결까지 확장하려면 이 가이드를 마친 뒤 [영상 제작](/ko/guides/video-production) 및 [음향 및 사운드](/ko/guides/audio)를 참고하세요.

## 1단계: 스튜디오 장비 전력 연결

Create: Electro Energetics 전선으로 각 장비의 전력 단자 2곳에 AC 전원을 연결합니다.
- [방송 카메라](/ko/items/camera): **100V~350V AC** (220V 기준 약 48.4W 소비)
- [방송 송출기](/ko/items/transmitter): 출력 단계에 따라 최소 **80V / 120V AC** 이상 (고출력 송출용 최대 **35,000V AC**까지 지원)

## 2단계: 카메라와 송출기 배선

1. 손에 [일반 케이블](/ko/items/broadcast_cable)을 듭니다.
2. [방송 카메라](/ko/items/camera)(출력 단자)를 우클릭한 뒤, [방송 송출기](/ko/items/transmitter)(입력 단자)를 우클릭해 연결합니다.
3. *(선택)* [탁상형 마이크](/ko/items/desk_mic)나 [천장형 마이크](/ko/items/ceiling_mic)가 있다면 먼저 [사운드 믹서](/ko/items/sound_mixer)에 연결해 믹싱한 뒤, 사운드 믹서 출력을 송출기(또는 [비디오 스위처](/ko/items/video_switcher)의 전용 `AUDIO IN` 단자)로 연결하세요. 마이크는 송출기나 스위처에 직접 연결할 수 없습니다.
4. 거리가 길면 벽이나 천장에 [케이블 커넥터](/ko/items/cable_connector)를 설치해 중계 배선할 수 있습니다.

## 3단계: 송출기 채널 및 출력 설정

1. [방송 송출기](/ko/items/transmitter)를 우클릭하여 **송출 채널**(VHF TV **CH 1~13**)과 **RF 출력 단계**(TV 모드 **100W** ~ **100kW**)를 설정합니다.
2. 전원과 카메라 신호가 정상 입력되면 송출기 상태가 **ON AIR** (`● LIVE 송출 중`)로 전환됩니다.

## 4단계: TV 및 수신 안테나 설치

1. [TV](/ko/items/tv)를 배치하고 전력 단자에 **100V~350V AC**를 연결합니다.
2. *(권장)* 야외나 지붕 위에 [수신 안테나](/ko/items/tv_antenna)를 설치하고 [일반 케이블](/ko/items/broadcast_cable)로 TV의 안테나 단자에 연결합니다.
3. TV 상단 화면을 **Shift + 우클릭**하여 전원을 켭니다.
4. TV 화면을 **우클릭**해 송출기에서 설정한 채널과 동일한 채널로 맞추면 화면이 수신됩니다!

## 다음 단계

- [영상 제작](/ko/guides/video-production) — [비디오 스위처](/ko/items/video_switcher), [스위처 리모컨](/ko/items/switcher_remote), [스튜디오 크로마키 스크린](/ko/items/chroma_key_screen) 활용하기
- [무선 송출 및 RF](/ko/guides/wireless-rf) — 송출 출력별 도달 거리, [방송 중계기](/ko/items/relay_station), 동일 채널 혼선 이해하기
- [테이프 및 24시간 자동 편성](/ko/guides/tapes-and-automation) — [방송 컴퓨터](/ko/items/computer)와 [VCR](/ko/items/vcr)로 24시간 편성표 자동 송출하기
