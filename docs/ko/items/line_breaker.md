# 실내·유선 방송 차단기

<ItemCard id="line_breaker" />

## 개요 및 사용법

**실내·유선 방송 차단기**(`line_breaker`)는 [실내 방송 (PA)](/ko/guides/pa-system)·스튜디오 라인과 [유선 방송 (CATV)](/ko/guides/cable-tv) 동축 간선 모두에서 사용할 수 있는 수동/원격 겸용 인라인 차단 스위치입니다.

1. 상위 송출원(또는 CATV 허브)과 하위 구역([실내방송 스피커](/ko/items/pa_speaker) 열이나 [TV](/ko/items/tv) 분기 등) 사이에 차단기를 직렬로 연결합니다.
2. 빈손으로 **우클릭**하면 **열림 (방송 통과)** 상태와 **차단됨 (방송 끊김)** 상태가 전환됩니다.
3. [방송 컴퓨터](/ko/items/computer) 하류에 연결해 두면 컴퓨터 GUI의 버튼(`차단:열림` / `차단:잠금`)으로 원격 일괄 제어도 가능합니다.

## 전력 및 전기 규격

수동 개폐 블록 — **별도의 AC 전원이 필요하지 않습니다**.

## 세부 메커니즘 및 사양

- **이중 네트워크 지원**:
  - **스튜디오 / PA 라인**: `blocking == true`일 때 일반 방향성 오디오·비디오·PA 신호를 차단(`BroadcastSignal.OFF` 반환)합니다.
  - **CATV 동축 망**: `blocking == true`일 때 양방향 다중화 CATV CH 1~13 신호의 BFS/다익스트라 탐색을 중단해 하위 TV로의 전송을 끊습니다.
- **방송 컴퓨터 원격 제어**: [방송 컴퓨터](/ko/items/computer)는 하류 그래프(커넥터, 전광판, 자막기, 타이머, 차단기 포함 최대 256노드)를 탐색해 도달 가능한 모든 차단기를 GUI 버튼 하나로 동시에 열거나 잠급니다.
- **블록 상태**: `BLOCKING`(`true` / `false`) 블록 스테이트가 전환되며, 변경 즉시 `DeviceRegistry.updateOnAirStatus`를 갱신합니다.
- **케이블 분리**: **가위**, [케이블 가위](/ko/items/cable_cutter)로 우클릭하거나 케이블을 들고 **Shift + 우클릭**하면 입력·출력·CATV 케이블을 모두 분리합니다.

## 관련 문서

- [실내 방송 (PA) 가이드](/ko/guides/pa-system)
- [유선 방송 (CATV) 가이드](/ko/guides/cable-tv)
- [실내방송 스피커](/ko/items/pa_speaker)
- [방송 컴퓨터](/ko/items/computer)
- [유선 방송기 (CATV 변조기)](/ko/items/cable_broadcaster)
