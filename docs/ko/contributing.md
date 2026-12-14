# 위키 기여하기

**Broadcast Station** 공식 위키를 개선하는 데 참여해 주셔서 감사합니다!

## 모드 버그 제보 vs 위키 문서 수정

- **모드 버그 및 기능 제안**: [Broadcast Station 이슈 트래커](https://github.com/josua/broadcast-station/issues)를 이용해 주세요.
- **위키 문서 수정**: 위키 저장소의 `docs/`(영문) 및 `docs/ko/`(한국어) 마크다운 문서를 수정한 뒤 Pull Request를 보내 주세요.

## 새 모드 버전 출시 시 데이터 갱신

아이템 이름, 툴팁, 조합법, 아이콘, 발전 과제 데이터는 `scripts/extract.mjs`가 모드 `.jar`에서 자동으로 추출합니다.

```bash
npm install
npm run extract
npm run docs:build
```

영문(`docs/`)과 한국어(`docs/ko/`) 페이지 구조를 항상 동일하게 유지해 주시고, `docs/.vitepress/data/` 안의 JSON 파일은 직접 편집하지 말고 `npm run extract`로 재생성해 주세요.
