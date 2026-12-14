<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import recipesData from '../../data/recipes.json'

const props = defineProps<{
  id: string
}>()

const { lang } = useData()
const isKo = computed(() => lang.value.startsWith('ko'))
const recipes = computed(() => (recipesData as Record<string, any[]>)[props.id] || [])

function ingName(ing: any) {
  return isKo.value ? ing.ko : ing.en
}

function getGridSlots(recipe: any) {
  const slots: any[] = Array(9).fill(null)
  const pattern = recipe.pattern || []
  for (let r = 0; r < Math.min(3, pattern.length); r++) {
    const row = pattern[r]
    for (let c = 0; c < Math.min(3, row.length); c++) {
      const ch = row[c]
      if (ch !== ' ' && recipe.key?.[ch]) {
        slots[r * 3 + c] = recipe.key[ch]
      }
    }
  }
  return slots
}

function uniqueIngredients(recipe: any) {
  const map = new Map<string, any>()
  const list =
    recipe.type === 'minecraft:crafting_shaped'
      ? Object.values(recipe.key || {})
      : recipe.ingredients || []
  for (const ing of list as any[]) {
    if (!map.has(ing.id)) map.set(ing.id, ing)
  }
  return Array.from(map.values())
}

function recipeLabel(type: string) {
  if (type === 'minecraft:crafting_shaped') {
    return isKo.value ? '제작대 (정형 조합)' : 'Crafting Table (Shaped)'
  }
  if (type === 'minecraft:crafting_shapeless') {
    return isKo.value ? '제작대 (무형 조합)' : 'Crafting Table (Shapeless)'
  }
  return `type: ${type}`
}

function linkForItem(id: string) {
  if (!id.startsWith('broadcaststation:')) return null
  const shortId = id.replace('broadcaststation:', '')
  return withBase(isKo.value ? `/ko/items/${shortId}` : `/items/${shortId}`)
}
</script>

<template>
  <div v-if="recipes.length">
    <div v-for="(recipe, rIdx) in recipes" :key="rIdx" class="bs-recipe-box">
      <div class="bs-recipe-type">{{ recipeLabel(recipe.type) }}</div>

      <div class="bs-recipe-flow">
        <div v-if="recipe.type === 'minecraft:crafting_shaped'" class="bs-crafting-grid">
          <div
            v-for="(slot, sIdx) in getGridSlots(recipe)"
            :key="sIdx"
            class="bs-slot"
            :title="slot ? `${ingName(slot)} (${slot.id})` : ''"
          >
            <template v-if="slot">
              <img
                v-if="slot.icon"
                :src="withBase(slot.icon)"
                :alt="ingName(slot)"
                class="pixel-icon"
              />
              <span v-else class="bs-slot-label">{{ ingName(slot) }}</span>
            </template>
          </div>
        </div>

        <div
          v-else-if="recipe.type === 'minecraft:crafting_shapeless'"
          class="bs-crafting-grid"
        >
          <div
            v-for="sIdx in 9"
            :key="sIdx"
            class="bs-slot"
            :title="
              recipe.ingredients?.[sIdx - 1]
                ? `${ingName(recipe.ingredients[sIdx - 1])} (${recipe.ingredients[sIdx - 1].id})`
                : ''
            "
          >
            <template v-if="recipe.ingredients?.[sIdx - 1]">
              <img
                v-if="recipe.ingredients[sIdx - 1].icon"
                :src="withBase(recipe.ingredients[sIdx - 1].icon)"
                :alt="ingName(recipe.ingredients[sIdx - 1])"
                class="pixel-icon"
              />
              <span v-else class="bs-slot-label">
                {{ ingName(recipe.ingredients[sIdx - 1]) }}
              </span>
            </template>
          </div>
        </div>

        <div v-else class="bs-ingredient-legend">
          <div v-for="ing in uniqueIngredients(recipe)" :key="ing.id">
            {{ ingName(ing) }} (<code>{{ ing.id }}</code>)
          </div>
        </div>

        <span class="bs-recipe-arrow">→</span>

        <div
          class="bs-result-slot"
          :title="`${ingName(recipe.result)} x${recipe.result.count}`"
        >
          <img
            v-if="recipe.result.icon"
            :src="withBase(recipe.result.icon)"
            :alt="ingName(recipe.result)"
            class="pixel-icon"
          />
          <span v-else class="bs-slot-label">{{ ingName(recipe.result) }}</span>
          <span v-if="recipe.result.count > 1" class="bs-result-count">
            {{ recipe.result.count }}
          </span>
        </div>
      </div>

      <div class="bs-ingredient-legend">
        <strong>{{ isKo ? '재료:' : 'Ingredients:' }}</strong>
        <span v-for="(ing, iIdx) in uniqueIngredients(recipe)" :key="ing.id">
          <template v-if="iIdx > 0"> · </template>
          <a v-if="linkForItem(ing.id)" :href="linkForItem(ing.id)!">
            {{ ingName(ing) }}
          </a>
          <span v-else>{{ ingName(ing) }}</span>
        </span>
      </div>
    </div>
  </div>
</template>
