<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'

const props = defineProps<{
  id: string
}>()

const { lang } = useData()
const router = useRouter()
const isKo = computed(() => lang.value.startsWith('ko'))

interface DiagramNode {
  key: string
  item: string
  x: number
  y: number
  w?: number
  h?: number
  en: string
  ko: string
  subEn?: string
  subKo?: string
}

interface DiagramEdge {
  d: string
  kind?: 'wired' | 'wireless'
  noArrow?: boolean
  labelEn?: string
  labelKo?: string
  lx?: number
  ly?: number
}

interface DiagramDef {
  titleEn: string
  titleKo: string
  width: number
  height: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
}

const DIAGRAMS: Record<string, DiagramDef> = {
  'basic-broadcast': {
    titleEn: 'Basic TV Broadcast Flow',
    titleKo: '기본 TV 방송 연결도',
    width: 700,
    height: 112,
    nodes: [
      { key: 'cam', item: 'camera', x: 16, y: 26, w: 146, en: 'Studio Camera', ko: '방송 카메라' },
      { key: 'tx', item: 'transmitter', x: 204, y: 26, w: 152, en: 'Transmitter', ko: '방송 송출기', subEn: 'CH 1–13', subKo: 'CH 1~13' },
      { key: 'ant', item: 'tv_antenna', x: 404, y: 26, w: 136, en: 'TV Antenna', ko: '수신 안테나' },
      { key: 'tv', item: 'tv', x: 576, y: 26, w: 108, en: 'CRT TV', ko: 'TV' },
    ],
    edges: [
      { d: 'M 162 50 L 204 50', kind: 'wired' },
      { d: 'M 356 50 L 404 50', kind: 'wireless', labelEn: 'RF', labelKo: '전파', lx: 380, ly: 40 },
      { d: 'M 540 50 L 576 50', kind: 'wired' },
    ],
  },

  'studio-multicam': {
    titleEn: 'Multi-Cam Studio & Automation Layout',
    titleKo: '스튜디오 멀티캠 · 자동 편성 구성도',
    width: 720,
    height: 318,
    nodes: [
      { key: 'cam1', item: 'camera', x: 36, y: 16, w: 136, en: 'Camera 1', ko: '카메라 1' },
      { key: 'cam2', item: 'camera', x: 256, y: 16, w: 136, en: 'Camera 2', ko: '카메라 2' },
      { key: 'tv1', item: 'tv', x: 12, y: 98, w: 118, en: 'Monitor TV', ko: '모니터 TV' },
      { key: 'tv2', item: 'tv', x: 298, y: 98, w: 118, en: 'Monitor TV', ko: '모니터 TV' },
      { key: 'mc1', item: 'mc_player', x: 448, y: 98, w: 140, en: 'Tape Deck (MC)', ko: '테이프 데크 (MC)' },
      { key: 'sw', item: 'video_switcher', x: 140, y: 182, w: 156, en: 'Video Switcher', ko: '비디오 스위처' },
      { key: 'pc', item: 'computer', x: 364, y: 182, w: 152, en: 'Broadcast PC', ko: '방송 컴퓨터' },
      { key: 'tx', item: 'transmitter', x: 568, y: 182, w: 136, en: 'Transmitter', ko: '방송 송출기' },
      { key: 'mc2', item: 'mc_player', x: 370, y: 258, w: 140, en: 'Tape Deck (MC)', ko: '테이프 데크 (MC)' },
    ],
    edges: [
      // Cam 1 -> Switcher + branch to Monitor TV 1
      { d: 'M 150 64 L 150 182', kind: 'wired' },
      { d: 'M 150 121 L 130 121', kind: 'wired' },
      // Cam 2 -> Switcher + branch to Monitor TV 2
      { d: 'M 276 64 L 276 182', kind: 'wired' },
      { d: 'M 276 121 L 298 121', kind: 'wired' },
      // MC 1 -> Switcher
      { d: 'M 448 121 L 430 121 L 430 162 L 290 162 L 290 182', kind: 'wired' },
      // Switcher -> Computer -> Transmitter
      { d: 'M 296 206 L 364 206', kind: 'wired' },
      { d: 'M 516 206 L 568 206', kind: 'wired' },
      // MC 2 -> Computer
      { d: 'M 440 258 L 440 230', kind: 'wired' },
    ],
  },

  'audio-flow': {
    titleEn: 'Studio Audio Routing',
    titleKo: '스튜디오 음향 배선도',
    width: 700,
    height: 196,
    nodes: [
      { key: 'dmic', item: 'desk_mic', x: 16, y: 16, w: 148, en: 'Desk Mic', ko: '탁상형 마이크' },
      { key: 'cmic', item: 'ceiling_mic', x: 16, y: 74, w: 148, en: 'Ceiling Mic', ko: '천장형 마이크' },
      { key: 'pad', item: 'sound_pad', x: 16, y: 132, w: 148, en: 'Sound Pad', ko: '사운드 패드' },
      { key: 'mix', item: 'sound_mixer', x: 250, y: 74, w: 150, en: 'Sound Mixer', ko: '사운드 믹서', subEn: '8 Inputs', subKo: '8입력' },
      { key: 'sw', item: 'video_switcher', x: 492, y: 16, w: 188, en: 'Video Switcher', ko: '비디오 스위처', subEn: 'Audio IN', subKo: '오디오 입력' },
      { key: 'tx', item: 'transmitter', x: 492, y: 74, w: 188, en: 'Transmitter / PC', ko: '송출기 / 컴퓨터' },
      { key: 'pa', item: 'pa_speaker', x: 492, y: 132, w: 188, en: 'PA Speaker', ko: '실내방송 스피커' },
    ],
    edges: [
      { d: 'M 164 40 L 210 40 L 210 98 L 250 98', kind: 'wired' },
      { d: 'M 164 98 L 250 98', kind: 'wired' },
      { d: 'M 164 156 L 210 156 L 210 98 L 250 98', kind: 'wired' },
      { d: 'M 400 98 L 444 98 L 444 40 L 492 40', kind: 'wired' },
      { d: 'M 400 98 L 492 98', kind: 'wired' },
      { d: 'M 400 98 L 444 98 L 444 156 L 492 156', kind: 'wired' },
    ],
  },

  'wireless-rf': {
    titleEn: 'Transmitter & Relay Network',
    titleKo: '무선 송출 · 중계망 구성도',
    width: 710,
    height: 158,
    nodes: [
      { key: 'tx', item: 'transmitter', x: 14, y: 54, w: 140, en: 'Transmitter', ko: '방송 송출기' },
      { key: 'ant', item: 'tv_antenna', x: 204, y: 54, w: 134, en: 'TV Antenna', ko: '수신 안테나' },
      { key: 'relay', item: 'relay_station', x: 378, y: 54, w: 142, en: 'Broadcast Relay', ko: '방송 중계기', subEn: 'Up to 6 ch', subKo: '최대 6채널' },
      { key: 'tv', item: 'tv', x: 568, y: 20, w: 126, en: 'CRT TV', ko: 'TV' },
      { key: 'radio', item: 'radio', x: 568, y: 88, w: 126, en: 'FM Radio', ko: 'FM 라디오' },
    ],
    edges: [
      { d: 'M 154 78 L 204 78', kind: 'wireless', labelEn: 'RF', labelKo: '전파', lx: 179, ly: 68 },
      { d: 'M 338 78 L 378 78', kind: 'wired' },
      { d: 'M 520 78 L 544 78 L 544 44 L 568 44', kind: 'wireless' },
      { d: 'M 520 78 L 544 78 L 544 112 L 568 112', kind: 'wireless' },
    ],
  },

  'tv-radio-reception': {
    titleEn: 'TV & FM Radio Reception',
    titleKo: 'TV · 라디오 수신 연결도',
    width: 680,
    height: 192,
    nodes: [
      { key: 'tx', item: 'transmitter', x: 16, y: 72, w: 146, en: 'Transmitter', ko: '방송 송출기', subEn: 'TV / FM', subKo: 'TV / FM' },
      { key: 'ant', item: 'tv_antenna', x: 244, y: 36, w: 142, en: 'TV Antenna', ko: '수신 안테나', subEn: 'Outdoor', subKo: '실외 권장' },
      { key: 'tv', item: 'tv', x: 468, y: 12, w: 176, en: 'CRT TV', ko: 'TV', subEn: 'CH 1–13', subKo: 'CH 1~13' },
      { key: 'radio', item: 'radio', x: 468, y: 72, w: 176, en: 'FM Radio', ko: 'FM 라디오', subEn: '88–108 MHz', subKo: '88~108 MHz' },
      { key: 'pradio', item: 'portable_radio', x: 468, y: 132, w: 176, en: 'Portable Radio', ko: '휴대용 FM 라디오', subEn: 'Direct RF', subKo: '직접 수신' },
    ],
    edges: [
      { d: 'M 162 96 L 200 96 L 200 60 L 244 60', kind: 'wireless' },
      { d: 'M 162 96 L 200 96 L 200 156 L 468 156', kind: 'wireless' },
      { d: 'M 386 60 L 424 60 L 424 36 L 468 36', kind: 'wired' },
      { d: 'M 386 60 L 424 60 L 424 96 L 468 96', kind: 'wired' },
    ],
  },

  'cable-tv': {
    titleEn: 'Cable TV (CATV) Trunk Layout',
    titleKo: '유선 방송 (CATV) 배선도',
    width: 720,
    height: 154,
    nodes: [
      { key: 'src', item: 'computer', x: 12, y: 46, w: 126, en: 'Studio Source', ko: '스튜디오 소스' },
      { key: 'mod', item: 'cable_broadcaster', x: 168, y: 46, w: 140, en: 'CATV Modulator', ko: '유선 방송기', subEn: 'CH 1–13', subKo: 'CH 1~13' },
      { key: 'amp', item: 'cable_amplifier', x: 356, y: 46, w: 138, en: 'CATV Amplifier', ko: '신호 증폭기', subEn: 'Long runs', subKo: '장거리 증폭' },
      { key: 'conn', item: 'cable_connector', x: 526, y: 16, w: 112, en: 'Connector', ko: '커넥터' },
      { key: 'tv1', item: 'tv', x: 648, y: 16, w: 62, en: 'TV', ko: 'TV' },
      { key: 'tv2', item: 'tv', x: 564, y: 88, w: 118, en: 'CRT TV', ko: 'TV', subEn: 'Auto Cable', subKo: '자동 유선' },
    ],
    edges: [
      { d: 'M 138 70 L 168 70', kind: 'wired' },
      { d: 'M 308 70 L 356 70', kind: 'wired', labelEn: 'Coax', labelKo: '동축', lx: 332, ly: 60 },
      { d: 'M 494 70 L 510 70 L 510 40 L 526 40', kind: 'wired' },
      { d: 'M 638 40 L 648 40', kind: 'wired' },
      { d: 'M 494 70 L 510 70 L 510 112 L 564 112', kind: 'wired' },
    ],
  },

  'pa-system': {
    titleEn: 'Indoor PA Speaker Chain',
    titleKo: '실내 방송 (PA) 연결도',
    width: 700,
    height: 144,
    nodes: [
      { key: 'mic', item: 'desk_mic', x: 14, y: 16, w: 136, en: 'Desk Mic', ko: '탁상형 마이크' },
      { key: 'mc', item: 'mc_player', x: 14, y: 78, w: 136, en: 'Tape Deck', ko: '테이프 데크' },
      { key: 'mix', item: 'sound_mixer', x: 194, y: 46, w: 140, en: 'Sound Mixer', ko: '사운드 믹서' },
      { key: 'brk', item: 'line_breaker', x: 374, y: 46, w: 132, en: 'Line Breaker', ko: '방송 차단기', subEn: 'Optional', subKo: '선택 사항' },
      { key: 'sp1', item: 'pa_speaker', x: 546, y: 16, w: 138, en: 'PA Speaker 1', ko: '스피커 1' },
      { key: 'sp2', item: 'pa_speaker', x: 546, y: 78, w: 138, en: 'PA Speaker 2', ko: '스피커 2' },
    ],
    edges: [
      { d: 'M 150 40 L 172 40 L 172 70 L 194 70', kind: 'wired' },
      { d: 'M 150 102 L 172 102 L 172 70 L 194 70', kind: 'wired' },
      { d: 'M 334 70 L 374 70', kind: 'wired' },
      { d: 'M 506 70 L 526 70 L 526 40 L 546 40', kind: 'wired' },
      { d: 'M 506 70 L 526 70 L 526 102 L 546 102', kind: 'wired' },
    ],
  },

  'tapes-automation': {
    titleEn: 'Tapes & 24h Broadcast Automation',
    titleKo: '테이프 제작 · 24시간 자동 편성도',
    width: 710,
    height: 192,
    nodes: [
      { key: 'wb', item: 'tape_workbench', x: 14, y: 14, w: 148, en: 'Tape Workbench', ko: '테이프 작업대' },
      { key: 'cam', item: 'camera', x: 14, y: 72, w: 148, en: 'Studio Camera', ko: '방송 카메라' },
      { key: 'vcr', item: 'vcr', x: 14, y: 130, w: 148, en: 'VCR Deck', ko: 'VCR' },
      { key: 'tape', item: 'recorded_tape', x: 204, y: 72, w: 130, en: 'Recorded Tape', ko: '녹화 테이프' },
      { key: 'mc', item: 'mc_player', x: 370, y: 72, w: 124, en: 'Tape Deck', ko: '테이프 데크' },
      { key: 'pc', item: 'computer', x: 528, y: 40, w: 158, en: 'Broadcast PC', ko: '방송 컴퓨터', subEn: '24h Schedule', subKo: '24시간 편성' },
      { key: 'tx', item: 'transmitter', x: 528, y: 108, w: 158, en: 'Transmitter', ko: '방송 송출기' },
    ],
    edges: [
      { d: 'M 162 38 L 184 38 L 184 96 L 204 96', kind: 'wired' },
      { d: 'M 162 96 L 204 96', kind: 'wired' },
      { d: 'M 162 154 L 184 154 L 184 96 L 204 96', kind: 'wired' },
      { d: 'M 334 96 L 370 96', kind: 'wired' },
      { d: 'M 494 96 L 512 96 L 512 64 L 528 64', kind: 'wired' },
      { d: 'M 607 88 L 607 108', kind: 'wired' },
    ],
  },

  'field-reporting': {
    titleEn: 'Wireless Field Reporting (ENG) Link',
    titleKo: '현장 취재 무선 연결도',
    width: 730,
    height: 192,
    nodes: [
      { key: 'wcam', item: 'wireless_camera', x: 14, y: 14, w: 144, en: 'Wireless Camera', ko: '무선 카메라' },
      { key: 'wmic', item: 'wireless_mic', x: 14, y: 72, w: 144, en: 'Wireless Mic', ko: '무선 마이크' },
      { key: 'bmic', item: 'bodypack_mic', x: 14, y: 130, w: 144, en: 'Bodypack Mic', ko: '바디팩 마이크' },
      { key: 'ftx', item: 'field_transmitter', x: 194, y: 72, w: 138, en: 'Field / Portable TX', ko: '현장 송신기', subEn: 'Optional relay', subKo: '거리 연장 중계' },
      { key: 'rx', item: 'broadcast_receiver', x: 404, y: 72, w: 138, en: 'Receiver', ko: '방송용 수신기', subEn: 'V1–4 / A1–4', subKo: '영상 / 음성 출력' },
      { key: 'sw', item: 'video_switcher', x: 582, y: 40, w: 134, en: 'Video Switcher', ko: '비디오 스위처' },
      { key: 'mix', item: 'sound_mixer', x: 582, y: 108, w: 134, en: 'Sound Mixer', ko: '사운드 믹서' },
    ],
    edges: [
      { d: 'M 158 38 L 176 38 L 176 96 L 194 96', kind: 'wireless' },
      { d: 'M 158 96 L 194 96', kind: 'wireless' },
      { d: 'M 158 154 L 176 154 L 176 96 L 194 96', kind: 'wireless' },
      { d: 'M 332 96 L 404 96', kind: 'wireless', labelEn: '180m', labelKo: '최대 180m', lx: 368, ly: 86 },
      { d: 'M 542 96 L 562 96 L 562 64 L 582 64', kind: 'wired' },
      { d: 'M 542 96 L 562 96 L 562 132 L 582 132', kind: 'wired' },
    ],
  },
}

const diagram = computed(() => DIAGRAMS[props.id])
const hasWireless = computed(() =>
  diagram.value?.edges.some((e) => e.kind === 'wireless')
)
const markerId = computed(() => `bs-arrow-${props.id}`)
const markerWirelessId = computed(() => `bs-arrow-w-${props.id}`)

function nodeHref(item: string) {
  return withBase(isKo.value ? `/ko/items/${item}` : `/items/${item}`)
}

function goToNode(item: string) {
  router.go(nodeHref(item))
}
</script>

<template>
  <div v-if="diagram" class="bs-diagram-wrap">
    <div class="bs-diagram-header">
      <span class="bs-diagram-title">{{ isKo ? diagram.titleKo : diagram.titleEn }}</span>
      <span class="bs-diagram-hint">
        {{ isKo ? '아이콘을 클릭하면 장비 문서로 이동합니다' : 'Click any device to open its page' }}
      </span>
    </div>

    <svg
      class="bs-diagram-svg"
      :viewBox="`0 0 ${diagram.width} ${diagram.height}`"
      role="img"
      :aria-label="isKo ? diagram.titleKo : diagram.titleEn"
    >
      <defs>
        <marker
          :id="markerId"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="bs-arrow-solid" />
        </marker>
        <marker
          :id="markerWirelessId"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="bs-arrow-wireless" />
        </marker>
      </defs>

      <!-- Edges -->
      <g v-for="(edge, idx) in diagram.edges" :key="'e' + idx">
        <path
          :d="edge.d"
          fill="none"
          :class="edge.kind === 'wireless' ? 'bs-edge-wireless' : 'bs-edge-wired'"
          :marker-end="
            edge.noArrow
              ? undefined
              : `url(#${edge.kind === 'wireless' ? markerWirelessId : markerId})`
          "
        />
        <text
          v-if="edge.labelEn"
          :x="edge.lx"
          :y="edge.ly"
          text-anchor="middle"
          class="bs-edge-label"
        >
          {{ isKo ? edge.labelKo : edge.labelEn }}
        </text>
      </g>

      <!-- Nodes -->
      <g
        v-for="node in diagram.nodes"
        :key="node.key"
        class="bs-diagram-node"
        role="link"
        tabindex="0"
        @click="goToNode(node.item)"
        @keydown.enter.prevent="goToNode(node.item)"
      >
        <rect
          :x="node.x"
          :y="node.y"
          :width="node.w || 140"
          :height="node.h || 48"
          rx="8"
          ry="8"
          class="bs-node-rect"
        />
        <image
          :href="withBase(`/img/items/${node.item}.png`)"
          :x="node.x + 8"
          :y="node.y + ((node.h || 48) - 24) / 2"
          width="24"
          height="24"
          preserveAspectRatio="xMidYMid meet"
          style="image-rendering: pixelated"
        />
        <text
          :x="node.x + 38"
          :y="node.subEn ? node.y + 20 : node.y + ((node.h || 48) / 2 + 4)"
          class="bs-node-label"
        >
          {{ isKo ? node.ko : node.en }}
        </text>
        <text
          v-if="node.subEn"
          :x="node.x + 38"
          :y="node.y + 35"
          class="bs-node-sub"
        >
          {{ isKo ? node.subKo : node.subEn }}
        </text>
      </g>
    </svg>

    <div class="bs-diagram-legend">
      <span class="bs-legend-item">
        <span class="bs-legend-line bs-legend-solid"></span>
        {{ isKo ? '케이블 연결' : 'Cable' }}
      </span>
      <span v-if="hasWireless" class="bs-legend-item">
        <span class="bs-legend-line bs-legend-dashed"></span>
        {{ isKo ? '무선 전파 (RF)' : 'Wireless RF' }}
      </span>
    </div>
  </div>
</template>
