import path from 'node:path'

export const MOD_ID = 'broadcaststation'

export const DEFAULT_MODS_DIR =
  process.env.BS_MODS_DIR ||
  'C:\\Users\\josua\\curseforge\\minecraft\\Instances\\DistributedModTest\\mods'

export const MOD_JAR_PATH =
  process.env.BS_JAR ||
  path.join(DEFAULT_MODS_DIR, 'broadcaststation-1.2.0beta4.jar')

export const MOD_RES_DIR =
  process.env.BS_RES_DIR ||
  'C:\\Users\\josua\\.gemini\\antigravity\\scratch\\broadcast-station\\src\\main\\resources\\assets\\broadcaststation'

export const ROOT_DIR = path.resolve(import.meta.dirname, '..')
export const DATA_OUT_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'data')
export const ICON_OUT_DIR = path.join(ROOT_DIR, 'docs', 'public', 'img', 'items')
