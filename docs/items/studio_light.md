# Studio & Stage Ceiling Light

<ItemCard id="studio_light" />

## Overview & How to Use

The **Studio & Stage Ceiling Light** is an overhead mounting pipe carrying twin articulated fixtures—a compact multi-LED PAR can on the left and a 4-flap barn-door Fresnel spotlight on the right. It operates in either **Studio** mode (broad, even set lighting) or **Stage** mode (colored spotlights, animated patterns, volumetric haze cones, and audio-reactive pulsing).

1. **Mount on the ceiling:** Faces opposite the placer's horizontal direction (`FACING`).
2. **Connect AC Power:** Wire the two top mounting-pipe terminals (`y = 0.9375`) to **100–350V AC**.
3. **Assign a Lighting Group (`#1–#8`):** Empty-hand `Shift + Right-click` cycles the fixture's group from `#1` to `#8` (default `#1`).
4. **Manual Toggle:** Empty-hand `Right-click` toggles Power ON/OFF directly (and disables `OnAir Link` for that light).
5. **Remote / Group Control:** Use a [Lighting Control Console](/items/lighting_controller) or [Wireless Lighting Remote](/items/lighting_remote) within **96 blocks** to change color, mode, pattern, tilt, dimmer, beam cone, and `OnAir Link`.

## Power & Electrical Specs

| Electrical Property | Value |
| --- | --- |
| **Minimum Operating Voltage** | **100V AC** |
| **Maximum Safe Voltage** | **350V AC** (exceeding causes overheating & explosion) |
| **Standby Resistance (Off / Idle)** | **8000 Ω** |
| **Active Load Resistance** | `max(400 Ω, 600 Ω × 100 / max(20, brightness))` (**600 Ω** at `100%` brightness; **3000 Ω** at `≤ 20%`) |
| **Power Consumption at 100% Brightness** | **24W** @ 120V · **80.7W** @ 220V · **96W** @ 240V |

## Technical Specs & Mechanics

- **Groups:** `#1`–`#8` (`1–8`, default `#1`).
- **Room Illumination Projection (`StudioLightBeamBlock`):**
  - Projects invisible, non-colliding, replaceable air-light nodes at block light level **2–15** (`clamp(round(brightness / 100 × 15), 2, 15)`).
  - **Studio Mode:** Illuminates a wide ~**11×12** canopy/room dome up to **7 blocks** down with line-of-sight wall occlusion checks, plus an aimed spotlight ray up to **10.5 blocks** (`22° + tilt × 0.72°`).
  - **Stage Mode:** Projects an aimed spotlight beam up to **11.5 blocks** (`30° + tilt × 0.72°`) with lateral wash at the impact point, and renders translucent volumetric spotlight cones (`coneLen = 4.3` blocks) when `Beam: ON`.
- **Stage Patterns (6):**
  - `Solid` (`0`), `Pulse` (`1`, `30%–100%` sine fade), `Strobe` (`2`, period `max(3, 12 - speed × 2)` ticks), `Rainbow` (`3`, HSV hue cycle), `Sweep` (`4`, animated pan `±32°` & tilt `±18°`), `Audio Sync` (`5`, `18%–100%` brightness driven by live studio audio energy `0–100` from active [Sound Mixers](/items/sound_mixer) and wireless mics).
- **Articulation & Dimmer:** Tilt `0°–75°`, Speed `1–5` (default `3`), Brightness `10%–100%` (default `100%`).
- **ON AIR Auto Link (`OnAir Link`):** When enabled, automatically lights up whenever `DeviceRegistry.hasAnyLiveSignal(level)` is active (checked every `10` ticks) and turns off when off air.

## Related Pages

- [Studio Lighting Guide](/guides/studio-lighting)
- [Lighting Control Console](/items/lighting_controller)
- [Wireless Lighting Remote](/items/lighting_remote)
- [Power & Electrical Specs](/getting-started/power)
