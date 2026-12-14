# 설치 및 요구 사항

Broadcast Station은 **Minecraft 1.21.1 NeoForge**용 모드이며 Create 및 Create: Electro Energetics를 기반으로 동작합니다.

## 필수 선행 모드

| 항목 | 버전 / 조건 | 역할 |
| --- | --- | --- |
| Minecraft | `1.21.1` | 기반 게임 |
| NeoForge | `>= 21.1.247` | 모드 로더 |
| **Create** | 필수 (`1.21.1`) | 제작 기반 및 Ponder 튜토리얼 연동 |
| **Create: Electro Energetics** | 필수 (`1.21.1`) | AC 전력망 시뮬레이션 (80V~35,000V) |

## 선택적 연동 모드

- **Simple Voice Chat**: 설치되어 있으면 `BroadcastVoicechatPlugin`을 통해 [탁상형 마이크](/ko/items/desk_mic), [천장형 마이크](/ko/items/ceiling_mic), [휴대용 무선 마이크](/ko/items/wireless_mic), [착용형 바디팩 무선 마이크](/ko/items/bodypack_mic)에 입력된 플레이어 목소리가 TV, FM 라디오, 실내방송 스피커, 현장 기자용 이어폰으로 실시간 송출됩니다. 미설치 상태에서도 영상 송출, 테이프 녹화/재생, MP3/MP4 파일 재생, 주변 효과음 및 사운드 패드는 정상 작동합니다.
- **Vista** (및 **Moonlight Lib**): 설치 시 `VistaCameraBridge`를 통해 Sodium/Iris 환경에서도 **640×480(480p)** 라이브 카메라 화면이 렌더링됩니다.
- **Ponder**: 인게임에서 8가지 방송국 시스템 튜토리얼을 바로 확인할 수 있습니다.

## 커스텀 미디어 폴더 (`broadcast_media`)

[테이프 작업대](/ko/items/tape_workbench)에서 나만의 영상이나 음악을 [녹화 테이프](/ko/items/recorded_tape)로 제작하려면:

1. 모드를 적용한 상태로 마인크래프트를 한 번 실행하면 인스턴스 폴더 안에 `broadcast_media/` 폴더가 생성됩니다.
2. `.mp4` 또는 `.mp3` 파일을 `broadcast_media/` 폴더에 넣습니다.
3. [테이프 작업대](/ko/items/tape_workbench) GUI를 열어 [공테이프](/ko/items/blank_tape)에 미디어 파일을 구워 넣습니다.

## 다음 문서

- [첫 방송 송출하기](/ko/getting-started/first-broadcast) — 카메라부터 TV 수신까지 첫 방송망 구축하기
- [전력 및 전기 규격](/ko/getting-started/power) — 장비별 전압 범위, 대기 전력 및 과전압 안전 수칙
