import { defineConfig } from 'vitepress'
import items from './data/items.json' with { type: 'json' }

const CATEGORIES = [
  { id: 'video', en: 'Video Production', ko: '영상 제작' },
  { id: 'audio', en: 'Audio & Sound', ko: '음향 및 사운드' },
  { id: 'wireless', en: 'Wireless RF & Transmitters', ko: '무선 송출 및 RF' },
  { id: 'reception', en: 'TV & Radio Reception', ko: 'TV 및 라디오 수신' },
  { id: 'catv', en: 'Cable TV (CATV)', ko: '유선 방송 (CATV)' },
  { id: 'pa', en: 'Indoor PA System', ko: '실내 방송 (PA)' },
  { id: 'tapes', en: 'Tapes & Automation', ko: '테이프 및 자동 편성' },
  { id: 'graphics', en: 'Studio Graphics & Signage', ko: '스튜디오 자막 및 사인' },
  { id: 'lighting', en: 'Studio Lighting', ko: '스튜디오 조명' },
  { id: 'field', en: 'Field Reporting & Batteries', ko: '현장 취재 및 배터리' },
  { id: 'cables', en: 'Cables, Connectors & Tools', ko: '케이블, 커넥터 및 도구' },
]

function buildItemSidebarGroups(localePrefix: string, lang: 'en' | 'ko') {
  return CATEGORIES.map((cat) => {
    const catItems = Object.values(items).filter((it) => it.category === cat.id)
    return {
      text: cat[lang],
      collapsed: true,
      items: catItems.map((it) => ({
        text: it.name[lang] + (it.legacy ? (lang === 'ko' ? ' (구버전)' : ' (Legacy)') : ''),
        link: `${localePrefix}/items/${it.id}`,
      })),
    }
  })
}

export default defineConfig({
  title: 'Broadcast Station Wiki',
  description: 'Official documentation for the Broadcast Station Minecraft NeoForge mod',
  base: process.env.WIKI_BASE || '/broadcast-station-wiki/',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${process.env.WIKI_BASE || '/broadcast-station-wiki/'}img/items/camera.png` }],
  ],

  themeConfig: {
    logo: '/img/items/camera.png',
    search: {
      provider: 'local',
      options: {
        locales: {
          ko: {
            translations: {
              button: {
                buttonText: '검색',
                buttonAriaLabel: '검색',
              },
              modal: {
                noResultsText: '검색 결과가 없습니다',
                resetButtonTitle: '검색어 초기화',
                footer: {
                  selectText: '선택',
                  navigateText: '이동',
                  closeText: '닫기',
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/josua/broadcast-station' },
    ],
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        nav: [
          { text: 'Getting Started', link: '/getting-started/installation' },
          { text: 'Guides', link: '/guides/video-production' },
          { text: 'Items & Blocks', link: '/items/' },
          { text: 'Reference', link: '/reference/advancements' },
        ],
        editLink: {
          pattern: 'https://github.com/josua/broadcast-station-wiki/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        sidebar: [
          {
            text: 'Getting Started',
            items: [
              { text: 'Installation & Requirements', link: '/getting-started/installation' },
              { text: 'Your First Broadcast', link: '/getting-started/first-broadcast' },
              { text: 'Power & Electrical Specs', link: '/getting-started/power' },
            ],
          },
          {
            text: 'System Guides',
            items: [
              { text: 'Video Production', link: '/guides/video-production' },
              { text: 'Audio & Sound', link: '/guides/audio' },
              { text: 'Wireless RF & Transmitters', link: '/guides/wireless-rf' },
              { text: 'TV & Radio Reception', link: '/guides/tv-radio-reception' },
              { text: 'Cable TV (CATV)', link: '/guides/cable-tv' },
              { text: 'Indoor PA System', link: '/guides/pa-system' },
              { text: 'Tapes & 24h Automation', link: '/guides/tapes-and-automation' },
              { text: 'Graphics, CG & Signage', link: '/guides/graphics' },
              { text: 'Studio Lighting', link: '/guides/studio-lighting' },
              { text: 'Field Reporting & Batteries', link: '/guides/field-reporting' },
              { text: 'Cables, Connectors & Tools', link: '/guides/cables-and-tools' },
            ],
          },
          {
            text: 'Items & Blocks',
            items: [
              { text: 'All Items & Blocks', link: '/items/' },
              ...buildItemSidebarGroups('', 'en'),
            ],
          },
          {
            text: 'Reference',
            items: [
              { text: 'Advancements', link: '/reference/advancements' },
              { text: 'Controls & HUD', link: '/reference/controls' },
              { text: 'Troubleshooting & FAQ', link: '/reference/faq' },
              { text: 'Changelog', link: '/reference/changelog' },
              { text: 'Contributing', link: '/contributing' },
            ],
          },
        ],
      },
    },

    ko: {
      label: '한국어',
      lang: 'ko-KR',
      link: '/ko/',
      title: 'Broadcast Station 공식 위키',
      description: '마인크래프트 NeoForge 모드 Broadcast Station 공식 한국어 위키',
      themeConfig: {
        nav: [
          { text: '시작하기', link: '/ko/getting-started/installation' },
          { text: '시스템 가이드', link: '/ko/guides/video-production' },
          { text: '아이템 및 블록', link: '/ko/items/' },
          { text: '참고 자료', link: '/ko/reference/advancements' },
        ],
        editLink: {
          pattern: 'https://github.com/josua/broadcast-station-wiki/edit/main/docs/:path',
          text: 'GitHub에서 이 문서 편집하기',
        },
        docFooter: {
          prev: '이전 문서',
          next: '다음 문서',
        },
        outline: {
          label: '목차',
        },
        lastUpdated: {
          text: '최근 수정',
        },
        sidebarMenuLabel: '메뉴',
        returnToTopLabel: '맨 위로',
        langMenuLabel: '언어 변경',
        sidebar: [
          {
            text: '시작하기',
            items: [
              { text: '설치 및 요구 사항', link: '/ko/getting-started/installation' },
              { text: '첫 방송 송출하기', link: '/ko/getting-started/first-broadcast' },
              { text: '전력 및 전기 규격', link: '/ko/getting-started/power' },
            ],
          },
          {
            text: '시스템 가이드',
            items: [
              { text: '영상 제작', link: '/ko/guides/video-production' },
              { text: '음향 및 사운드', link: '/ko/guides/audio' },
              { text: '무선 송출 및 RF', link: '/ko/guides/wireless-rf' },
              { text: 'TV 및 라디오 수신', link: '/ko/guides/tv-radio-reception' },
              { text: '유선 방송 (CATV)', link: '/ko/guides/cable-tv' },
              { text: '실내 방송 (PA)', link: '/ko/guides/pa-system' },
              { text: '테이프 및 24시간 자동 편성', link: '/ko/guides/tapes-and-automation' },
              { text: '자막, 프롬프터 및 사인', link: '/ko/guides/graphics' },
              { text: '스튜디오 조명', link: '/ko/guides/studio-lighting' },
              { text: '현장 취재 및 배터리', link: '/ko/guides/field-reporting' },
              { text: '케이블, 커넥터 및 도구', link: '/ko/guides/cables-and-tools' },
            ],
          },
          {
            text: '아이템 및 블록',
            items: [
              { text: '전체 아이템 목록', link: '/ko/items/' },
              ...buildItemSidebarGroups('/ko', 'ko'),
            ],
          },
          {
            text: '참고 자료',
            items: [
              { text: '발전 과제', link: '/ko/reference/advancements' },
              { text: '조작키 및 HUD', link: '/ko/reference/controls' },
              { text: '문제 해결 및 FAQ', link: '/ko/reference/faq' },
              { text: '변경 내역', link: '/ko/reference/changelog' },
              { text: '위키 기여하기', link: '/ko/contributing' },
            ],
          },
        ],
      },
    },
  },
})
