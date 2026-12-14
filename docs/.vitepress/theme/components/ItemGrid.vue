<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import itemsData from '../../data/items.json'

const props = defineProps<{
  category?: string
}>()

const { lang } = useData()
const isKo = computed(() => lang.value.startsWith('ko'))

const filteredItems = computed(() => {
  const all = Object.values(itemsData as Record<string, any>)
  if (!props.category) return all
  return all.filter((it) => it.category === props.category)
})

function itemHref(id: string) {
  return withBase(isKo.value ? `/ko/items/${id}` : `/items/${id}`)
}
</script>

<template>
  <div class="bs-grid-cards">
    <a
      v-for="it in filteredItems"
      :key="it.id"
      :href="itemHref(it.id)"
      class="bs-grid-card"
    >
      <img
        v-if="it.icon"
        :src="withBase(it.icon)"
        :alt="isKo ? it.name.ko : it.name.en"
        class="pixel-icon"
      />
      <div>
        <div class="bs-grid-card-name">
          {{ isKo ? it.name.ko : it.name.en }}
        </div>
        <div class="bs-grid-card-sub">
          <code>{{ it.id }}</code>
        </div>
      </div>
    </a>
  </div>
</template>
