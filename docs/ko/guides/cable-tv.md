# 유선 방송 (CATV)

**유선 방송(CATV)**은 무선 전파 대신 케이블 망을 통해 **최대 13개 TV 채널(CH 1~13)**을 전송하는 시스템입니다. 지상파 방송과 달리 비나 번개 등 악천후의 영향을 받지 않으며, 외부로 전파가 새어 나가지 않습니다.

<WiringDiagram id="cable-tv" />

## 주요 장비

| 장비 | 역할 | 필요 전력 |
| --- | --- | --- |
| [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster) | 스튜디오 입력, 안테나, 무선 수신 신호를 CH 1~13으로 송출 | **100–350V AC** |
| [케이블 커넥터](/ko/items/cable_connector) | 방향 구분 없이 유선 라인을 연결하거나 분배 | 없음 |
| [유선방송 신호 증폭기](/ko/items/cable_amplifier) | 장거리 배선에서 약해진 신호를 다시 증폭 | **80–350V AC** |
| [실내·유선 방송 차단기](/ko/items/line_breaker) | 수동 또는 컴퓨터 원격으로 구간 신호 차단/통과 | 없음 |
| [TV](/ko/items/tv) | CATV 라인 연결 시 자동으로 **유선 케이블 모드** 전환 | **100–350V AC** |

## CATV 망 구축 방법

1. **전원 연결**: [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster)를 설치하고 **100–350V AC** 전원을 공급합니다.
2. **입력 소스 연결**: [방송 카메라](/ko/items/camera), [비디오 스위처](/ko/items/video_switcher), [방송 컴퓨터](/ko/items/computer), [VCR](/ko/items/vcr), [방송용 수신기](/ko/items/broadcast_receiver) 또는 [수신 안테나](/ko/items/tv_antenna)를 입력에 연결하거나, 메뉴에서 **입력: 지상파 무선 수신**으로 바꿔 무선 채널을 바로 중계합니다.
3. **채널 선택**: 빈손으로 우클릭해 출력할 채널(**CH 1~13**)을 지정합니다. 채널만 서로 다르면 여러 대의 유선 방송기를 같은 케이블 망에 함께 물릴 수 있습니다.
4. **케이블 배선**: [일반 케이블](/ko/items/broadcast_cable)이나 [동축 케이블](/ko/items/coaxial_cable)로 [케이블 커넥터](/ko/items/cable_connector), [유선방송 신호 증폭기](/ko/items/cable_amplifier), [실내·유선 방송 차단기](/ko/items/line_breaker)를 거쳐 배선합니다.
5. **TV 연결**: 각 [TV](/ko/items/tv)에 유선 라인을 연결하면 자동으로 **유선 케이블 방송 모드**로 전환되어 **CH 1~13**을 수신합니다.

::: warning 동일 채널 충돌
하나의 연결된 케이블 망 안에서 전원이 켜진 두 대 이상의 [유선 방송기](/ko/items/cable_broadcaster)가 **같은 채널**로 송출하면 화면에 심한 노이즈 간섭이 발생합니다.
:::

## 케이블 도달 거리, 분배 및 증폭

- **케이블 도달 거리**: [일반 케이블](/ko/items/broadcast_cable)은 약 **64m**까지 선명하게 전달되며, [동축 케이블](/ko/items/coaxial_cable)은 도달 거리가 2배인 약 **128m**까지 늘어납니다. 건물 간 장거리 간선에는 동축 케이블을 쓰세요.
- **분배 손실**: [케이블 커넥터](/ko/items/cable_connector)에서 한 번에 여러 갈래로 나눌수록 신호가 더 빨리 약해지므로, 분기가 많을수록 남은 도달 거리가 짧아집니다.
- **장거리 증폭**: 화질이 흐려지기 전에 **80–350V AC** 전원을 연결한 [유선방송 신호 증폭기](/ko/items/cable_amplifier)를 배치해 신호를 보강하세요. 증폭기를 너무 여러 대 연속으로 이어 붙이면 잡음이 쌓이고, 전원이 꺼진 증폭기는 신호를 완전히 차단하니 주의하세요.
- **신호 상태 점검**: 빈손으로 **Shift + 우클릭**하면 유선 방송기, 증폭기, CATV 커넥터에서 현재 활성 채널과 신호 품질(%)을 확인할 수 있습니다.

## 관련 문서

- [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster)
- [유선방송 신호 증폭기](/ko/items/cable_amplifier)
- [실내·유선 방송 차단기](/ko/items/line_breaker)
- [케이블, 커넥터 및 도구](/ko/guides/cables-and-tools)
- [TV 및 라디오 수신](/ko/guides/tv-radio-reception)
