<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import itemsData from '../../data/items.json'
import Recipe from './Recipe.vue'

const props = withDefaults(
  defineProps<{
    id: string
    showRecipe?: boolean
  }>(),
  {
    showRecipe: true,
  }
)

const { lang } = useData()
const isKo = computed(() => lang.value.startsWith('ko'))
const item = computed(() => (itemsData as Record<string, any>)[props.id])

const primaryName = computed(() =>
  item.value ? (isKo.value ? item.value.name.ko : item.value.name.en) : props.id
)
const secondaryName = computed(() =>
  item.value ? (isKo.value ? item.value.name.en : item.value.name.ko) : ''
)
const tooltips = computed(() => {
  if (!item.value) return []
  const list = isKo.value ? item.value.tooltip.ko : item.value.tooltip.en
  return list.length ? list : item.value.tooltip.en
})
</script>

<template>
  <div v-if="item" class="bs-item-card">
    <div class="bs-item-header">
      <div class="bs-item-icon-box">
        <img
          v-if="item.icon"
          :src="withBase(item.icon)"
          :alt="primaryName"
          class="pixel-icon"
        />
      </div>
      <div class="bs-item-meta">
        <div class="bs-item-title">{{ primaryName }}</div>
        <div class="bs-item-sub">
          {{ secondaryName }} · <code>{{ item.fullId }}</code>
        </div>
        <div class="bs-item-badges">
          <span class="bs-badge">
            {{ item.type === 'block' ? (isKo ? '블록' : 'Block') : (isKo ? '아이템' : 'Item') }}
          </span>
          <span v-if="item.hasMenu" class="bs-badge">
            {{ isKo ? 'GUI 메뉴 있음' : 'Has GUI' }}
          </span>
          <span v-if="item.legacy" class="bs-badge bs-badge-warn">
            {{ isKo ? '구버전 (자동 변환)' : 'Legacy (Auto-converts)' }}
          </span>
        </div>
      </div>
    </div>

    <div v-if="tooltips.length" class="bs-item-tooltips">
      <p v-for="(line, idx) in tooltips" :key="idx">{{ line }}</p>
    </div>

    <div v-if="showRecipe !== false && item.hasRecipe" class="bs-recipe-wrap">
      <Recipe :id="item.id" />
    </div>
  </div>
</template>
