# 음향 및 사운드

Broadcast Station의 음향 장비를 사용하면 플레이어의 실시간 음성, 마인크래프트 주변 환경음, 최대 8채널 믹싱, 생방송 효과음을 TV·FM 라디오·PA 스피커·현장 이어폰으로 송출할 수 있습니다.

<WiringDiagram id="audio-flow" />

::: info Simple Voice Chat (선택 연동)
- **설치 시:** 활성화된 마이크가 플레이어의 실시간 보이스챗 음성을 수음해 방송으로 내보냅니다.
- **미설치 시:** 실시간 육성 수음만 비활성화되며, **주변 월드 사운드 중계**(몹, 문, 발소리, 날씨, 폭발 등)와 [스튜디오 효과음 사운드 패드](/ko/items/sound_pad)는 정상 작동합니다.
:::

## 음향 장비 한눈에 보기

| 장비 | 역할 | 수음 거리 / 용량 | 전력 |
| --- | --- | --- | --- |
| [탁상형 마이크](/ko/items/desk_mic) | 전방 지향성 탁상 마이크 | 음성 **4.5블록** · 환경음 **7.5~20블록** | 불필요 |
| [천장형 마이크](/ko/items/ceiling_mic) | 광역 천장 스튜디오 마이크 | 음성 **7.0블록** · 환경음 **7.5~20블록** | 불필요 |
| [휴대용 무선 마이크](/ko/items/wireless_mic) | 휴대용 취재 무선 마이크 | 수음 **4.5블록** · 배터리 **45분** | 배터리 |
| [착용형 바디팩 무선 마이크](/ko/items/bodypack_mic) | 가슴 착용형 기자용 마이크 | 타인 **4.5블록** / 착용자 상시 · 배터리 **60분** | 배터리 |
| [사운드 믹서](/ko/items/sound_mixer) | 8채널 믹싱 콘솔 | **입력 8채널** (`0%~200%`) + 마스터 (`0%~200%`) | 불필요 |
| [스튜디오 효과음 사운드 패드](/ko/items/sound_pad) | 생방송 효과음·테이프 사운드보드 | **내장 효과음 8종** + **커스텀 테이프 4슬롯** | **100~350V AC** |

## 스튜디오 연결 순서

1. **[사운드 믹서](/ko/items/sound_mixer)에 입력 연결:** [일반 케이블](/ko/items/broadcast_cable)(또는 [동축 케이블](/ko/items/coaxial_cable))로 마이크, [스튜디오 효과음 사운드 패드](/ko/items/sound_pad), [방송용 수신기](/ko/items/broadcast_receiver) 오디오 출력, [테이프 데크](/ko/items/mc_player), [VCR](/ko/items/vcr), [방송 컴퓨터](/ko/items/computer)를 연결하세요.
   - 마이크는 [비디오 스위처](/ko/items/video_switcher)에 직접 꽂을 수 없으므로 반드시 [사운드 믹서](/ko/items/sound_mixer)나 [방송 컴퓨터](/ko/items/computer)를 거쳐야 합니다.
2. **믹서 출력 연결:** 사운드 믹서 출력을 [비디오 스위처](/ko/items/video_switcher)(오디오 입력), [방송 컴퓨터](/ko/items/computer), [방송 송출기](/ko/items/transmitter), [VCR](/ko/items/vcr), [실내방송 스피커](/ko/items/pa_speaker)로 연결하세요.
3. **사운드 패드 전원 공급:** [스튜디오 효과음 사운드 패드](/ko/items/sound_pad)를 사용한다면 **100~350V AC** 전원을 연결하세요.

## 실전 팁

- **벽체 차음:** 문·유리·목재, 특히 돌이나 콘크리트 벽은 방 사이의 음성과 환경음을 크게 막아주며, 열려 있는 문이나 창문으로는 소리가 어느 정도 돌아 나갑니다.
- **하울링(삐 소리) 방지:** 같은 믹서 소리가 나오는 [실내방송 스피커](/ko/items/pa_speaker), [TV](/ko/items/tv), [FM 라디오](/ko/items/radio)를 살아 있는 마이크와 멀리 두거나 스튜디오 벽으로 분리하세요. 스피커 방향을 마이크 반대쪽으로 돌리거나 믹서 페이더를 낮추는 것도 효과적입니다.
- **공간에 맞는 마이크 선택:** 아나운서 데스크처럼 한 방향을 비출 때는 [탁상형 마이크](/ko/items/desk_mic), 여러 명이 둘러앉은 테이블이나 무대 위에는 [천장형 마이크](/ko/items/ceiling_mic)가 좋습니다.

## 관련 문서

- [탁상형 마이크](/ko/items/desk_mic) · [천장형 마이크](/ko/items/ceiling_mic)
- [사운드 믹서](/ko/items/sound_mixer) · [스튜디오 효과음 사운드 패드](/ko/items/sound_pad)
- [현장 취재 및 배터리](/ko/guides/field-reporting) · [실내 방송 (PA)](/ko/guides/pa-system)
