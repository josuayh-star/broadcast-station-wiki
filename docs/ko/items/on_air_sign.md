# ON AIR 전광판

<ItemCard id="on_air_sign" />

## 개요 및 사용 방법

**ON AIR 전광판**은 연결된 방송 신호선이 실제로 생방송 송출 상태에 도달했을 때 자동으로 붉게 점등되는 벽걸이 스튜디오 상태 표시등입니다.

- **설치 방향**: 벽면에 부착해 설치합니다(클릭한 수평 벽면을 바라보며, 바닥에 설치 시 플레이어를 향함).
- **신호 배선**: [방송 카메라](/ko/items/camera), [사운드 믹서](/ko/items/sound_mixer), [비디오 스위처](/ko/items/video_switcher), [방송 컴퓨터](/ko/items/computer) 등의 신호선 중간에 **직렬**로 연결하거나 분기 커넥터에 [일반 케이블](/ko/items/broadcast_cable)로 연결합니다. **1개의 입력**과 **여러 개의 출력 타겟**을 지원합니다.
- **케이블 회수**: 가위로 **우클릭**하면 전광판에 연결된 케이블을 분리해 회수합니다.

## 전력 및 전기 규격

**ON AIR 전광판**은 수동 신호 연동 표시등이므로 **별도의 AC 전원이 필요하지 않습니다**. 점등 시(`LIT = true`) **밝기 14**의 빛을 냅니다.

## 세부 사양 및 메커니즘

- **실제 송출 회선 판별**: 단순히 앞단 카메라나 데크가 켜져 있거나 [TV](/ko/items/tv)(수신 소비자)에 연결된 상태에서는 켜지지 않습니다. 현재 신호 경로가 실제로 생방송 송출 중인 [방송 송출기](/ko/items/transmitter), [방송 중계기](/ko/items/relay_station) 또는 [유선 방송기](/ko/items/cable_broadcaster)에 도달할 때만 점등되며, [비디오 스위처](/ko/items/video_switcher)의 활성 채널, [방송 컴퓨터](/ko/items/computer)의 활성 라인, [사운드 믹서](/ko/items/sound_mixer)의 음소거 해제 상태, [자동 자막기](/ko/items/auto_ticker)의 전원, [실내·유선 방송 차단기](/ko/items/line_breaker)의 개방 여부를 모두 반영합니다.
- **신호 통과(Pass-through)**: 입력으로 들어온 방송 신호와 원본 소스 정보를 손실 없이 하위 출력 장비들로 그대로 전달합니다.
- **발전 과제**: ON AIR 전광판을 점등시키면 **Going in 5! 4! 3!...** 발전 과제를 달성합니다.

## 관련 문서

- [자막, 프롬프터 및 사인 가이드](/ko/guides/graphics)
- [스튜디오 타이머](/ko/items/studio_timer)
- [비디오 스위처](/ko/items/video_switcher)
- [방송 송출기](/ko/items/transmitter)
- [케이블, 커넥터 및 도구](/ko/guides/cables-and-tools)
