<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import advancementsData from '../../data/advancements.json'

const { lang } = useData()
const isKo = computed(() => lang.value.startsWith('ko'))

const list = computed(() => advancementsData as any[])

function frameLabel(frame: string) {
  if (!isKo.value) return frame
  if (frame === 'goal') return '목표 (Goal)'
  if (frame === 'challenge') return '도전 (Challenge)'
  return '일반 (Task)'
}
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>{{ isKo ? '아이콘' : 'Icon' }}</th>
        <th>{{ isKo ? '발전 과제' : 'Advancement' }}</th>
        <th>{{ isKo ? '설명' : 'Description' }}</th>
        <th>{{ isKo ? '등급' : 'Frame' }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="adv in list" :key="adv.id">
        <td>
          <img
            v-if="adv.iconUrl"
            :src="withBase(adv.iconUrl)"
            :alt="adv.icon"
            width="28"
            height="28"
            class="pixel-icon"
          />
        </td>
        <td>
          <strong>{{ isKo ? adv.title.ko : adv.title.en }}</strong>
          <br />
          <code>{{ adv.id }}</code>
        </td>
        <td>{{ isKo ? adv.description.ko : adv.description.en }}</td>
        <td>{{ frameLabel(adv.frame) }}</td>
      </tr>
    </tbody>
  </table>
</template>
