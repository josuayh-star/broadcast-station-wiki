# 영상 제작

실시간 3D 카메라 화면, 즉각적인 컷 전환, 크로마키 합성, 테이프 직접 녹화까지 지원하는 다중 카메라 TV 스튜디오를 구축해 보세요.

<WiringDiagram id="studio-multicam" />

## 스튜디오 구성 순서

1. **카메라 전원 공급**: 각 [방송 카메라](/ko/items/camera)에 **100~350V AC**(**220V** 권장) 전력을 연결합니다.
2. **스위처 입력 배선**: [비디오 스위처](/ko/items/video_switcher)에 [방송 카메라](/ko/items/camera), [테이프 데크](/ko/items/mc_player), [VCR](/ko/items/vcr), [방송용 수신기](/ko/items/broadcast_receiver) 등 최대 **8개**의 영상 소스를 연결합니다.
3. **스튜디오 오디오 추가**: [사운드 믹서](/ko/items/sound_mixer)를 스위처에 연결하면 비디오 슬롯을 차지하지 않고 전용 오디오 단자로 자동 연결됩니다.
4. **출력 배선**: 스위처 출력을 [방송 송출기](/ko/items/transmitter), [방송 컴퓨터](/ko/items/computer), [자동 자막기](/ko/items/auto_ticker) 또는 스튜디오 표시 장치로 연결합니다.
5. **생방송 전환**: [비디오 스위처](/ko/items/video_switcher)를 열어 채널과 화면 CG를 제어하거나, **Shift + 우클릭**으로 다음 입력으로 넘기세요. 페어링된 [스위처 리모컨](/ko/items/switcher_remote)을 쓰면 최대 **64블록** 거리에서도 원격 전환할 수 있습니다.

## 멀티캠 조작 및 녹화

- **뷰파인더**: 전원이 켜진 [방송 카메라](/ko/items/camera)를 우클릭하면 화면을 회전하고 휠로 최대 약 **8.3배**까지 확대할 수 있습니다. **`X`** 키로 각도를 고정하고 **`Shift`** 키로 나갑니다.
- **테이프 녹화**: 카메라에 [공테이프](/ko/items/blank_tape)(또는 [녹화 테이프](/ko/items/recorded_tape))를 넣고 뷰파인더 안에서 **`C`** 키를 누르면 바로 녹화됩니다.
- **탈리 램프**: 카메라 상단 램프는 송출 중 **빨간색**, 전원 대기 중 **초록색**, 미연결/전원 차단 시 **꺼짐**으로 표시됩니다.

## 실시간 크로마키 합성

1. 피사체 뒤에 [스튜디오 크로마키 스크린](/ko/items/chroma_key_screen)으로 배경 벽을 세웁니다. 빈손 **Shift + 우클릭**으로 연결된 블록 최대 **2,048개**를 **그린**과 **블루** 사이에서 전환할 수 있습니다.
2. 전경용 카메라와 배경용 [테이프 데크](/ko/items/mc_player)를 [비디오 스위처](/ko/items/video_switcher)의 서로 다른 채널에 연결합니다.
3. 스위처 화면에서 [테이프 데크](/ko/items/mc_player) 채널을 **Shift + 클릭**해 배경으로 지정한 뒤, 카메라 채널을 **Shift + 클릭**하면 크로마키가 켜집니다.

## 팁

- 뷰파인더에서 **`X`** 키로 각도를 고정해 두면 실수로 **Shift + 우클릭**을 해도 카메라 방향이 돌아가지 않습니다.
- [테이프 데크](/ko/items/mc_player) 채널로 전환하거나 크로마키 배경으로 지정하면 데크가 자동으로 재생되고, 비활성 데크는 자동 정지됩니다.

## 관련 문서

- [방송 카메라](/ko/items/camera)
- [비디오 스위처](/ko/items/video_switcher)
- [스위처 리모컨](/ko/items/switcher_remote)
- [스튜디오 크로마키 스크린](/ko/items/chroma_key_screen)
- [자막, 프롬프터 및 사인](/ko/guides/graphics)
