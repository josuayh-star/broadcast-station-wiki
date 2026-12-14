import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'
import { MOD_ID, MOD_RES_DIR, ICON_OUT_DIR, DATA_OUT_DIR } from './config.mjs'

const OUT_SIZE = 128

const texCache = new Map()

function loadPng(texRef) {
  const clean = texRef.replace(`${MOD_ID}:`, '')
  if (texCache.has(clean)) return texCache.get(clean)
  const filePath = path.join(MOD_RES_DIR, 'textures', `${clean}.png`)
  if (!fs.existsSync(filePath)) {
    texCache.set(clean, null)
    return null
  }
  const png = PNG.sync.read(fs.readFileSync(filePath))
  texCache.set(clean, png)
  return png
}

function readModelJson(modelRef) {
  const clean = modelRef.replace(`${MOD_ID}:`, '')
  if (clean.startsWith('minecraft:')) return null
  const filePath = path.join(MOD_RES_DIR, 'models', `${clean}.json`)
  if (!fs.existsSync(filePath)) return null
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function resolveModelChain(modelRef, depth = 0) {
  if (!modelRef || depth > 8) return { textures: {}, elements: null }
  const model = readModelJson(modelRef)
  if (!model) return { textures: {}, elements: null }
  const parent = model.parent ? resolveModelChain(model.parent, depth + 1) : { textures: {}, elements: null }
  return {
    textures: { ...parent.textures, ...(model.textures || {}) },
    elements: model.elements || parent.elements,
  }
}

function resolveTextureRef(ref, textures) {
  let cur = ref
  for (let i = 0; i < 6 && cur && cur.startsWith('#'); i++) {
    cur = textures[cur.slice(1)]
  }
  if (!cur || cur.startsWith('#') || cur.startsWith('minecraft:')) return null
  return cur
}

function rotatePoint(p, origin, axis, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180
  const c = Math.cos(rad)
  const s = Math.sin(rad)
  let [x, y, z] = [p[0] - origin[0], p[1] - origin[1], p[2] - origin[2]]
  if (axis === 'x') {
    const ny = y * c - z * s
    const nz = y * s + z * c
    y = ny
    z = nz
  } else if (axis === 'y') {
    const nx = x * c + z * s
    const nz = -x * s + z * c
    x = nx
    z = nz
  } else if (axis === 'z') {
    const nx = x * c - y * s
    const ny = x * s + y * c
    x = nx
    y = ny
  }
  return [x + origin[0], y + origin[1], z + origin[2]]
}

function projectPoint(p, yawDeg = 220, pitchDeg = 28) {
  // Center around (8, 8, 8)
  let x = p[0] - 8
  let y = p[1] - 8
  let z = p[2] - 8

  const ry = (yawDeg * Math.PI) / 180
  const cy = Math.cos(ry)
  const sy = Math.sin(ry)
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy
  const y1 = y

  const rx = (pitchDeg * Math.PI) / 180
  const cx = Math.cos(rx)
  const sx = Math.sin(rx)
  const y2 = y1 * cx - z1 * sx
  const z2 = y1 * sx + z1 * cx
  const x2 = x1

  // Screen coordinates: x right, y down (so -y2), z toward camera (+z2)
  return [x2, -y2, z2]
}

const FACE_SHADE = {
  up: 1.0,
  north: 0.9,
  east: 0.78,
  west: 0.78,
  south: 0.72,
  down: 0.55,
}

function buildFacesForElement(el, textures) {
  const [x0, y0, z0] = el.from
  const [x1, y1, z1] = el.to
  const defs = {
    north: {
      pts: [
        [x1, y1, z0],
        [x0, y1, z0],
        [x0, y0, z0],
        [x1, y0, z0],
      ],
      defUv: [16 - x1, 16 - y1, 16 - x0, 16 - y0],
    },
    south: {
      pts: [
        [x0, y1, z1],
        [x1, y1, z1],
        [x1, y0, z1],
        [x0, y0, z1],
      ],
      defUv: [x0, 16 - y1, x1, 16 - y0],
    },
    east: {
      pts: [
        [x1, y1, z1],
        [x1, y1, z0],
        [x1, y0, z0],
        [x1, y0, z1],
      ],
      defUv: [16 - z1, 16 - y1, 16 - z0, 16 - y0],
    },
    west: {
      pts: [
        [x0, y1, z0],
        [x0, y1, z1],
        [x0, y0, z1],
        [x0, y0, z0],
      ],
      defUv: [z0, 16 - y1, z1, 16 - y0],
    },
    up: {
      pts: [
        [x0, y1, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
      defUv: [x0, z0, x1, z1],
    },
    down: {
      pts: [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y0, z0],
        [x0, y0, z0],
      ],
      defUv: [x0, 16 - z1, x1, 16 - z0],
    },
  }

  const out = []
  for (const [dir, face] of Object.entries(el.faces || {})) {
    if (!face || !defs[dir]) continue
    const texRef = resolveTextureRef(face.texture, textures)
    if (!texRef) continue
    const png = loadPng(texRef)
    if (!png) continue

    let pts = defs[dir].pts
    if (el.rotation && el.rotation.angle) {
      const { origin = [8, 8, 8], axis = 'y', angle = 0 } = el.rotation
      pts = pts.map((p) => rotatePoint(p, origin, axis, angle))
    }

    const uv = face.uv || defs[dir].defUv
    let uvs = [
      [uv[0], uv[1]],
      [uv[2], uv[1]],
      [uv[2], uv[3]],
      [uv[0], uv[3]],
    ]
    const rot = face.rotation || 0
    if (rot === 90) uvs = [uvs[3], uvs[0], uvs[1], uvs[2]]
    else if (rot === 180) uvs = [uvs[2], uvs[3], uvs[0], uvs[1]]
    else if (rot === 270) uvs = [uvs[1], uvs[2], uvs[3], uvs[0]]

    out.push({
      dir,
      shade: FACE_SHADE[dir] ?? 0.85,
      png,
      pts: pts.map((p) => projectPoint(p)),
      uvs,
    })
  }
  return out
}

function edgeFn(ax, ay, bx, by, px, py) {
  return (px - ax) * (by - ay) - (py - ay) * (bx - ax)
}

function rasterizeTriangle(buf, zbuf, v0, v1, v2, uv0, uv1, uv2, png, shade) {
  const minX = Math.max(0, Math.floor(Math.min(v0[0], v1[0], v2[0])))
  const maxX = Math.min(OUT_SIZE - 1, Math.ceil(Math.max(v0[0], v1[0], v2[0])))
  const minY = Math.max(0, Math.floor(Math.min(v0[1], v1[1], v2[1])))
  const maxY = Math.min(OUT_SIZE - 1, Math.ceil(Math.max(v0[1], v1[1], v2[1])))

  const area = edgeFn(v0[0], v0[1], v1[0], v1[1], v2[0], v2[1])
  if (Math.abs(area) < 1e-4) return
  // Backface check: in screen space (x right, y down), front-facing clockwise or counter-clockwise
  // Let's compute 3D normal z from projected coords: cross((v1-v0),(v2-v0)).z
  const nz = (v1[0] - v0[0]) * (v2[1] - v0[1]) - (v1[1] - v0[1]) * (v2[0] - v0[0])
  if (nz <= 0) return

  const invArea = 1 / area
  for (let py = minY; py <= maxY; py++) {
    for (let px = minX; px <= maxX; px++) {
      const cx = px + 0.5
      const cy = py + 0.5
      const w0 = edgeFn(v1[0], v1[1], v2[0], v2[1], cx, cy) * invArea
      const w1 = edgeFn(v2[0], v2[1], v0[0], v0[1], cx, cy) * invArea
      const w2 = edgeFn(v0[0], v0[1], v1[0], v1[1], cx, cy) * invArea
      if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue

      const z = w0 * v0[2] + w1 * v1[2] + w2 * v2[2]
      const idx = py * OUT_SIZE + px
      if (z <= zbuf[idx]) continue

      const u = (w0 * uv0[0] + w1 * uv1[0] + w2 * uv2[0]) / 16
      const v = (w0 * uv0[1] + w1 * uv1[1] + w2 * uv2[1]) / 16
      // Wrap / clamp UV inside 0..1
      const cu = Math.min(0.9999, Math.max(0, u))
      const cv = Math.min(0.9999, Math.max(0, v))
      const tx = Math.floor(cu * png.width)
      const ty = Math.floor(cv * png.height)
      const tidx = (ty * png.width + tx) * 4
      const alpha = png.data[tidx + 3]
      if (alpha < 12) continue

      zbuf[idx] = z
      const o = idx * 4
      buf[o] = Math.min(255, Math.round(png.data[tidx] * shade))
      buf[o + 1] = Math.min(255, Math.round(png.data[tidx + 1] * shade))
      buf[o + 2] = Math.min(255, Math.round(png.data[tidx + 2] * shade))
      buf[o + 3] = alpha
    }
  }
}

function renderModelToPng(id) {
  const { textures, elements } = resolveModelChain(`item/${id}`)
  if (!elements || !elements.length) return false

  const faces = []
  for (const el of elements) {
    faces.push(...buildFacesForElement(el, textures))
  }
  if (!faces.length) return false

  // Compute screen-space bounding box to auto-fit into OUT_SIZE with 8% padding
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const f of faces) {
    for (const p of f.pts) {
      if (p[0] < minX) minX = p[0]
      if (p[0] > maxX) maxX = p[0]
      if (p[1] < minY) minY = p[1]
      if (p[1] > maxY) maxY = p[1]
    }
  }
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const scale = (OUT_SIZE * 0.84) / span
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  const half = OUT_SIZE / 2

  const pngOut = new PNG({ width: OUT_SIZE, height: OUT_SIZE })
  const buf = pngOut.data
  const zbuf = new Float32Array(OUT_SIZE * OUT_SIZE).fill(-Infinity)

  for (const f of faces) {
    const sp = f.pts.map((p) => [
      half + (p[0] - cx) * scale,
      half + (p[1] - cy) * scale,
      p[2],
    ])
    rasterizeTriangle(buf, zbuf, sp[0], sp[1], sp[2], f.uvs[0], f.uvs[1], f.uvs[2], f.png, f.shade)
    rasterizeTriangle(buf, zbuf, sp[0], sp[2], sp[3], f.uvs[0], f.uvs[2], f.uvs[3], f.png, f.shade)
  }

  fs.writeFileSync(path.join(ICON_OUT_DIR, `${id}.png`), PNG.sync.write(pngOut))
  return true
}

function main() {
  if (!fs.existsSync(MOD_RES_DIR)) {
    console.warn(`MOD_RES_DIR not found (${MOD_RES_DIR}), skipping 3D icon render.`)
    return
  }
  const items = JSON.parse(
    fs.readFileSync(path.join(DATA_OUT_DIR, 'items.json'), 'utf8')
  )
  let rendered = 0
  let kept2d = 0
  for (const [id, item] of Object.entries(items)) {
    if (item.type === 'block') {
      const ok = renderModelToPng(id)
      if (ok) rendered++
      else console.warn(`Could not 3D-render ${id}, keeping 2D fallback.`)
    } else {
      kept2d++
    }
  }
  console.log(`3D rendered ${rendered} block icons (${kept2d} 2D item icons kept).`)
}

main()
