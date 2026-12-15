import fs from 'node:fs'
import path from 'node:path'
import AdmZip from 'adm-zip'
import {
  MOD_ID,
  DEFAULT_MODS_DIR,
  MOD_JAR_PATH,
  DATA_OUT_DIR,
  ICON_OUT_DIR,
} from './config.mjs'

/**
 * Canonical registered item/block IDs from BroadcastStation.java (v1.2.0beta4).
 * Excludes internal-only registrations (menus, sounds, entities, studio_light_beam).
 */
const REGISTERED_ITEMS = [
  // Video Production
  { id: 'camera', type: 'block', category: 'video', hasMenu: true },
  { id: 'video_switcher', type: 'block', category: 'video', hasMenu: true },
  { id: 'switcher_remote', type: 'item', category: 'video', hasMenu: false },
  { id: 'chroma_key_screen', type: 'block', category: 'video', hasMenu: false },

  // Audio & Sound
  { id: 'desk_mic', type: 'block', category: 'audio', hasMenu: false },
  { id: 'ceiling_mic', type: 'block', category: 'audio', hasMenu: false },
  { id: 'sound_mixer', type: 'block', category: 'audio', hasMenu: true },
  { id: 'sound_pad', type: 'block', category: 'audio', hasMenu: true },

  // Wireless RF & Transmitters
  { id: 'transmitter', type: 'block', category: 'wireless', hasMenu: false },
  { id: 'relay_station', type: 'block', category: 'wireless', hasMenu: true },
  { id: 'field_transmitter', type: 'block', category: 'wireless', hasMenu: true },
  { id: 'portable_transmitter', type: 'block', category: 'wireless', hasMenu: true },
  { id: 'broadcast_receiver', type: 'block', category: 'wireless', hasMenu: true },
  { id: 'rf_meter', type: 'item', category: 'wireless', hasMenu: false },

  // TV & Radio Reception
  { id: 'tv', type: 'block', category: 'reception', hasMenu: false },
  { id: 'tv_antenna', type: 'block', category: 'reception', hasMenu: false },
  { id: 'radio', type: 'block', category: 'reception', hasMenu: false },
  { id: 'portable_radio', type: 'item', category: 'reception', hasMenu: false },

  // Cable TV (CATV)
  { id: 'cable_broadcaster', type: 'block', category: 'catv', hasMenu: false },
  { id: 'cable_amplifier', type: 'block', category: 'catv', hasMenu: false },

  // Indoor PA System
  { id: 'pa_speaker', type: 'block', category: 'pa', hasMenu: false },
  { id: 'line_breaker', type: 'block', category: 'pa', hasMenu: false },

  // Tapes & Automation
  { id: 'tape_workbench', type: 'block', category: 'tapes', hasMenu: true },
  { id: 'blank_tape', type: 'item', category: 'tapes', hasMenu: false },
  { id: 'recorded_tape', type: 'item', category: 'tapes', hasMenu: false },
  { id: 'mc_player', type: 'block', category: 'tapes', hasMenu: true },
  { id: 'vcr', type: 'block', category: 'tapes', hasMenu: false },
  { id: 'computer', type: 'block', category: 'tapes', hasMenu: true },

  // Studio Graphics & Signage
  { id: 'auto_ticker', type: 'block', category: 'graphics', hasMenu: true },
  { id: 'teleprompter', type: 'block', category: 'graphics', hasMenu: false },
  { id: 'on_air_sign', type: 'block', category: 'graphics', hasMenu: false },
  { id: 'studio_timer', type: 'block', category: 'graphics', hasMenu: false },

  // Studio Lighting
  { id: 'studio_light', type: 'block', category: 'lighting', hasMenu: false },
  { id: 'lighting_controller', type: 'block', category: 'lighting', hasMenu: false },
  { id: 'lighting_remote', type: 'item', category: 'lighting', hasMenu: false },

  // Field Reporting & Batteries
  { id: 'wireless_camera', type: 'block', category: 'field', hasMenu: true },
  { id: 'wireless_mic', type: 'block', category: 'field', hasMenu: false },
  { id: 'bodypack_mic', type: 'item', category: 'field', hasMenu: false },
  { id: 'reporter_earpiece', type: 'item', category: 'field', hasMenu: false },
  { id: 'battery_charger', type: 'block', category: 'field', hasMenu: false },

  // Cables, Connectors & Tools
  { id: 'broadcast_cable', type: 'item', category: 'cables', hasMenu: false },
  { id: 'coaxial_cable', type: 'item', category: 'cables', hasMenu: false },
  { id: 'cable_connector', type: 'block', category: 'cables', hasMenu: false },
  { id: 'multi_connector_2', type: 'block', category: 'cables', hasMenu: false },
  { id: 'multi_connector_4', type: 'block', category: 'cables', hasMenu: false },
  { id: 'cable_cutter', type: 'item', category: 'cables', hasMenu: false },
]

const VANILLA_NAMES = {
  'minecraft:black_wool': { en: 'Black Wool', ko: '검은색 양털' },
  'minecraft:chain': { en: 'Chain', ko: '사슬' },
  'minecraft:clock': { en: 'Clock', ko: '시계' },
  'minecraft:coal': { en: 'Coal', ko: '석탄' },
  'minecraft:comparator': { en: 'Redstone Comparator', ko: '레드스톤 비교기' },
  'minecraft:compass': { en: 'Compass', ko: '나침반' },
  'minecraft:copper_block': { en: 'Block of Copper', ko: '구리 블록' },
  'minecraft:copper_ingot': { en: 'Copper Ingot', ko: '구리 주괴' },
  'minecraft:crafting_table': { en: 'Crafting Table', ko: '제작대' },
  'minecraft:glass_pane': { en: 'Glass Pane', ko: '유리판' },
  'minecraft:glowstone': { en: 'Glowstone', ko: '발광석' },
  'minecraft:glowstone_dust': { en: 'Glowstone Dust', ko: '발광석 가루' },
  'minecraft:gold_ingot': { en: 'Gold Ingot', ko: '금 주괴' },
  'minecraft:iron_bars': { en: 'Iron Bars', ko: '철창' },
  'minecraft:iron_ingot': { en: 'Iron Ingot', ko: '철 주괴' },
  'minecraft:iron_nugget': { en: 'Iron Nugget', ko: '철 조각' },
  'minecraft:jukebox': { en: 'Jukebox', ko: '주크박스' },
  'minecraft:lever': { en: 'Lever', ko: '레버' },
  'minecraft:lightning_rod': { en: 'Lightning Rod', ko: '피뢰침' },
  'minecraft:lime_dye': { en: 'Lime Dye', ko: '연두색 염료' },
  'minecraft:lime_wool': { en: 'Lime Wool', ko: '연두색 양털' },
  'minecraft:note_block': { en: 'Note Block', ko: '소리 블록' },
  'minecraft:red_stained_glass': { en: 'Red Stained Glass', ko: '빨간색 색유리' },
  'minecraft:redstone': { en: 'Redstone Dust', ko: '레드스톤 가루' },
  'minecraft:redstone_block': { en: 'Block of Redstone', ko: '레드스톤 블록' },
  'minecraft:redstone_lamp': { en: 'Redstone Lamp', ko: '레드스톤 조명' },
  'minecraft:redstone_torch': { en: 'Redstone Torch', ko: '레드스톤 횃불' },
  'minecraft:repeater': { en: 'Redstone Repeater', ko: '레드스톤 중계기' },
  'minecraft:shears': { en: 'Shears', ko: '가위' },
  'minecraft:smooth_stone': { en: 'Smooth Stone', ko: '매끄러운 돌' },
  'minecraft:smooth_stone_slab': { en: 'Smooth Stone Slab', ko: '매끄러운 돌 반 블록' },
  'minecraft:stone_button': { en: 'Stone Button', ko: '돌 버튼' },
}

const TOOLTIP_ALIAS = {
  broadcast_cable: ['tooltip.broadcaststation.cable.standard'],
  coaxial_cable: ['tooltip.broadcaststation.cable.coaxial'],
  cable_cutter: [
    'tooltip.broadcaststation.cable_cutter.desc1',
    'tooltip.broadcaststation.cable_cutter.desc2',
    'tooltip.broadcaststation.cable_cutter.desc3',
  ],
  switcher_remote: [
    'tooltip.broadcaststation.switcher_remote.desc1',
    'tooltip.broadcaststation.switcher_remote.desc2',
    'tooltip.broadcaststation.switcher_remote.desc3',
  ],
  tv: ['tooltip.broadcaststation.tv_reception', 'tooltip.broadcaststation.tv_antenna_hint'],
  tv_antenna: [
    'tooltip.broadcaststation.antenna_desc1',
    'tooltip.broadcaststation.antenna_desc2',
    'tooltip.broadcaststation.antenna_desc3',
  ],
  transmitter: [
    'tooltip.broadcaststation.transmitter_desc1',
    'tooltip.broadcaststation.transmitter_desc2',
    'tooltip.broadcaststation.transmitter_warning',
  ],
  relay_station: [
    'tooltip.broadcaststation.relay_desc1',
    'tooltip.broadcaststation.relay_desc2',
    'tooltip.broadcaststation.relay_warning',
  ],
  computer: ['tooltip.broadcaststation.computer_specs'],
  blank_tape: [
    'tooltip.broadcaststation.tape_blank_desc1',
    'tooltip.broadcaststation.tape_blank_vcr',
    'tooltip.broadcaststation.tape_blank_bench',
    'tooltip.broadcaststation.tape_blank_cam',
  ],
  field_transmitter: [
    'tooltip.broadcaststation.field_tx.usage',
    'tooltip.broadcaststation.field_tx.directional',
  ],
  portable_transmitter: [
    'tooltip.broadcaststation.field_tx.usage',
    'tooltip.broadcaststation.field_tx.directional',
  ],
  broadcast_receiver: [
    'tooltip.broadcaststation.receiver.usage1',
    'tooltip.broadcaststation.receiver.usage2',
  ],
  wireless_camera: [
    'tooltip.broadcaststation.handheld_cam.usage1',
    'tooltip.broadcaststation.handheld_cam.usage2',
  ],
  wireless_mic: [
    'tooltip.broadcaststation.handheld_mic.usage1',
    'tooltip.broadcaststation.handheld_mic.usage2',
  ],
  reporter_earpiece: ['tooltip.broadcaststation.earpiece.hint'],
  portable_radio: ['tooltip.broadcaststation.portable_radio.desc'],
  bodypack_mic: ['tooltip.broadcaststation.bodypack.hint'],
  rf_meter: ['tooltip.broadcaststation.rf_meter.hint'],
  lighting_remote: ['tooltip.broadcaststation.lighting_remote.hint'],
  chroma_key_screen: ['tooltip.broadcaststation.chroma_key.desc'],
  multi_connector_2: ['tooltip.broadcaststation.multi_connector'],
  multi_connector_4: ['tooltip.broadcaststation.multi_connector'],
}

function stripMcCodes(str) {
  return String(str || '').replace(/§[0-9a-fk-or]/gi, '').trim()
}

function readJsonEntry(zip, entryName) {
  const entry = zip.getEntry(entryName)
  if (!entry) return null
  return JSON.parse(zip.readAsText(entry, 'utf8'))
}

function loadCompanionModLangs(modsDir) {
  const en = {}
  const ko = {}
  if (!fs.existsSync(modsDir)) return { en, ko }
  for (const file of fs.readdirSync(modsDir)) {
    if (!file.endsWith('.jar')) continue
    try {
      const z = new AdmZip(path.join(modsDir, file))
      for (const entry of z.getEntries()) {
        const mEn = entry.entryName.match(/^assets\/([^/]+)\/lang\/en_us\.json$/)
        if (mEn) {
          const parsed = JSON.parse(z.readAsText(entry, 'utf8'))
          Object.assign(en, parsed)
        }
        const mKo = entry.entryName.match(/^assets\/([^/]+)\/lang\/ko_kr\.json$/)
        if (mKo) {
          const parsed = JSON.parse(z.readAsText(entry, 'utf8'))
          Object.assign(ko, parsed)
        }
      }
    } catch {
      // Ignore unreadable jars
    }
  }
  return { en, ko }
}

function resolveModelTextures(zip, modelRef, depth = 0) {
  if (!modelRef || depth > 8) return {}
  const clean = modelRef.replace(/^broadcaststation:/, '')
  if (clean.startsWith('minecraft:')) return {}
  const modelJson = readJsonEntry(zip, `assets/${MOD_ID}/models/${clean}.json`)
  if (!modelJson) return {}
  const parentTextures = modelJson.parent
    ? resolveModelTextures(zip, modelJson.parent, depth + 1)
    : {}
  return { ...parentTextures, ...(modelJson.textures || {}) }
}

function resolveIconEntry(zip, id) {
  const directItemTex = `assets/${MOD_ID}/textures/item/${id}.png`
  if (zip.getEntry(directItemTex)) return directItemTex

  const textures = resolveModelTextures(zip, `item/${id}`)
  const preferredKeys = [
    'layer0',
    'front',
    'screen',
    'lens',
    'side',
    'all',
    'top',
    'body',
    'stand',
    'particle',
  ]
  const orderedValues = []
  for (const k of preferredKeys) {
    if (textures[k]) orderedValues.push(textures[k])
  }
  for (const v of Object.values(textures)) {
    if (v) orderedValues.push(v)
  }

  for (let val of orderedValues) {
    let hops = 0
    while (val.startsWith('#') && hops < 5) {
      val = textures[val.slice(1)] || ''
      hops++
    }
    if (!val || val.startsWith('#') || val.startsWith('minecraft:')) continue
    const texRel = val.replace(/^broadcaststation:/, '')
    const texPath = `assets/${MOD_ID}/textures/${texRel}.png`
    if (zip.getEntry(texPath)) return texPath
  }
  return null
}

function resolveIngredientName(rawId, modEn, modKo, allEn, allKo, warnings) {
  const isTag = rawId.startsWith('#')
  if (isTag) return { id: rawId, en: rawId, ko: rawId, isTag: true }
  if (VANILLA_NAMES[rawId]) {
    return { id: rawId, ...VANILLA_NAMES[rawId], isTag: false }
  }
  const [ns, name] = rawId.split(':')
  if (ns === MOD_ID) {
    const bKey = `block.${MOD_ID}.${name}`
    const iKey = `item.${MOD_ID}.${name}`
    return {
      id: rawId,
      en: modEn[bKey] || modEn[iKey] || rawId,
      ko: modKo[bKey] || modKo[iKey] || modEn[bKey] || modEn[iKey] || rawId,
      isTag: false,
    }
  }
  const bKey = `block.${ns}.${name}`
  const iKey = `item.${ns}.${name}`
  const enName = allEn[bKey] || allEn[iKey]
  const koName = allKo[bKey] || allKo[iKey]
  if (!enName) {
    warnings.push(`Unresolved ingredient name: ${rawId}`)
  }
  return {
    id: rawId,
    en: enName || rawId,
    ko: koName || enName || rawId,
    isTag: false,
  }
}

function getIconUrlForItemId(fullId) {
  const [ns, name] = fullId.split(':')
  if (ns === MOD_ID) return `/img/items/${name}.png`
  return null
}

function main() {
  if (!fs.existsSync(MOD_JAR_PATH)) {
    throw new Error(`Mod jar not found: ${MOD_JAR_PATH}`)
  }
  fs.mkdirSync(DATA_OUT_DIR, { recursive: true })
  fs.mkdirSync(ICON_OUT_DIR, { recursive: true })

  const warnings = []
  const zip = new AdmZip(MOD_JAR_PATH)
  const modEn = readJsonEntry(zip, `assets/${MOD_ID}/lang/en_us.json`) || {}
  const modKo = readJsonEntry(zip, `assets/${MOD_ID}/lang/ko_kr.json`) || {}
  const { en: allEn, ko: allKo } = loadCompanionModLangs(DEFAULT_MODS_DIR)

  // 1. Parse recipes
  const recipesByResult = {}
  const recipeFiles = zip
    .getEntries()
    .filter((e) => /^data\/broadcaststation\/recipe\/.*\.json$/.test(e.entryName))
    .sort((a, b) => a.entryName.localeCompare(b.entryName))

  for (const entry of recipeFiles) {
    const r = JSON.parse(zip.readAsText(entry, 'utf8'))
    const resultId = r.result?.id
    if (!resultId) continue
    const shortResult = resultId.replace(`${MOD_ID}:`, '')
    const recipeObj = {
      file: path.basename(entry.entryName, '.json'),
      type: r.type,
      result: {
        id: resultId,
        count: r.result.count || 1,
        ...resolveIngredientName(resultId, modEn, modKo, allEn, allKo, warnings),
        icon: getIconUrlForItemId(resultId),
      },
    }

    if (r.type === 'minecraft:crafting_shaped') {
      recipeObj.pattern = r.pattern || []
      recipeObj.key = {}
      for (const [k, v] of Object.entries(r.key || {})) {
        const raw = v.item ? v.item : `#${v.tag}`
        recipeObj.key[k] = {
          ...resolveIngredientName(raw, modEn, modKo, allEn, allKo, warnings),
          icon: getIconUrlForItemId(raw),
        }
      }
    } else if (r.type === 'minecraft:crafting_shapeless') {
      recipeObj.ingredients = (r.ingredients || []).map((v) => {
        const raw = v.item ? v.item : `#${v.tag}`
        return {
          ...resolveIngredientName(raw, modEn, modKo, allEn, allKo, warnings),
          icon: getIconUrlForItemId(raw),
        }
      })
    } else {
      recipeObj.raw = r
      warnings.push(`Unsupported recipe type ${r.type} in ${entry.entryName}`)
    }

    if (!recipesByResult[shortResult]) recipesByResult[shortResult] = []
    recipesByResult[shortResult].push(recipeObj)
  }

  // 2. Build items.json and copy icons
  const items = {}
  for (const reg of REGISTERED_ITEMS) {
    const keyEn = `${reg.type}.${MOD_ID}.${reg.id}`
    const altKeyEn = `${reg.type === 'block' ? 'item' : 'block'}.${MOD_ID}.${reg.id}`
    const nameEn = modEn[keyEn] || modEn[altKeyEn] || null
    const nameKo = modKo[keyEn] || modKo[altKeyEn] || null
    if (!nameEn) warnings.push(`Missing en_us lang name for ${reg.id}`)
    if (!nameKo) warnings.push(`Missing ko_kr lang name for ${reg.id}`)

    const tooltipKeys = new Set(TOOLTIP_ALIAS[reg.id] || [])
    for (const k of Object.keys(modEn)) {
      if (
        k === `tooltip.${MOD_ID}.${reg.id}` ||
        k.startsWith(`tooltip.${MOD_ID}.${reg.id}.`)
      ) {
        tooltipKeys.add(k)
      }
    }
    const tooltipsEn = []
    const tooltipsKo = []
    for (const tk of tooltipKeys) {
      const enVal = stripMcCodes(modEn[tk])
      const koVal = stripMcCodes(modKo[tk])
      const hasPlaceholder = (s) => /%[0-9]+\$[sd]|%[sd]/.test(s)
      if (enVal && !hasPlaceholder(enVal)) tooltipsEn.push(enVal)
      if (koVal && !hasPlaceholder(koVal)) tooltipsKo.push(koVal)
    }

    const iconEntry = resolveIconEntry(zip, reg.id)
    let iconUrl = null
    if (iconEntry) {
      const outPng = path.join(ICON_OUT_DIR, `${reg.id}.png`)
      fs.writeFileSync(outPng, zip.readFile(iconEntry))
      iconUrl = `/img/items/${reg.id}.png`
    } else {
      warnings.push(`Missing icon for ${reg.id}`)
    }

    if (!recipesByResult[reg.id] && reg.id !== 'recorded_tape') {
      warnings.push(`No crafting recipe for ${reg.id}`)
    }

    items[reg.id] = {
      id: reg.id,
      fullId: `${MOD_ID}:${reg.id}`,
      type: reg.type,
      category: reg.category,
      hasMenu: reg.hasMenu,
      legacy: Boolean(reg.legacy),
      name: {
        en: nameEn || reg.id,
        ko: nameKo || nameEn || reg.id,
      },
      tooltip: {
        en: tooltipsEn,
        ko: tooltipsKo,
      },
      icon: iconUrl,
      iconSource: iconEntry,
      hasRecipe: Boolean(recipesByResult[reg.id]?.length),
    }
  }

  // 3. Parse advancements
  const advFiles = zip
    .getEntries()
    .filter((e) => /^data\/broadcaststation\/advancement\/.*\.json$/.test(e.entryName))
    .sort((a, b) => a.entryName.localeCompare(b.entryName))

  const advancements = []
  for (const entry of advFiles) {
    const id = path.basename(entry.entryName, '.json')
    const a = JSON.parse(zip.readAsText(entry, 'utf8'))
    const d = a.display || {}
    if (d.hidden) continue
    const titleKey = d.title?.translate || `advancement.${MOD_ID}.${id}.title`
    const descKey = d.description?.translate || `advancement.${MOD_ID}.${id}.desc`
    const iconId = (d.icon?.id || '').replace(`${MOD_ID}:`, '')
    advancements.push({
      id,
      parent: a.parent ? a.parent.replace(`${MOD_ID}:`, '') : null,
      icon: iconId,
      iconUrl: iconId ? getIconUrlForItemId(`${MOD_ID}:${iconId}`) : null,
      frame: d.frame || 'task',
      hidden: Boolean(d.hidden),
      title: {
        en: modEn[titleKey] || id,
        ko: modKo[titleKey] || modEn[titleKey] || id,
      },
      description: {
        en: modEn[descKey] || '',
        ko: modKo[descKey] || modEn[descKey] || '',
      },
    })
  }

  // 4. Extra lang metadata (keybinds, ponder headers, sfx subtitles, messages)
  const soundsJson = readJsonEntry(zip, `assets/${MOD_ID}/sounds.json`) || {}
  const keybinds = Object.keys(modEn)
    .filter((k) => k.startsWith(`key.${MOD_ID}.`))
    .map((k) => ({
      key: k,
      en: modEn[k],
      ko: modKo[k] || modEn[k],
    }))
  const sfx = Object.keys(soundsJson)
    .filter((k) => k.startsWith('sfx_'))
    .map((k) => {
      const subKey = soundsJson[k].subtitle
      return {
        id: k,
        en: modEn[subKey] || k,
        ko: modKo[subKey] || modEn[subKey] || k,
      }
    })

  fs.writeFileSync(path.join(DATA_OUT_DIR, 'items.json'), JSON.stringify(items, null, 2))
  fs.writeFileSync(
    path.join(DATA_OUT_DIR, 'recipes.json'),
    JSON.stringify(recipesByResult, null, 2)
  )
  fs.writeFileSync(
    path.join(DATA_OUT_DIR, 'advancements.json'),
    JSON.stringify(advancements, null, 2)
  )
  fs.writeFileSync(
    path.join(DATA_OUT_DIR, 'lang-extra.json'),
    JSON.stringify({ keybinds, sfx }, null, 2)
  )

  console.log(
    `Extracted ${Object.keys(items).length} items, ${recipeFiles.length} recipes, ${advancements.length} advancements.`
  )
  if (warnings.length) {
    console.log(`\nWarnings (${warnings.length}):`)
    for (const w of warnings) console.log(`  - ${w}`)
  } else {
    console.log('No warnings!')
  }
}

main()
