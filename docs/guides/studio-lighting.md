# Studio Lighting

Broadcast Station's studio and stage lighting system pairs dual-fixture ceiling rigs with wall-mounted and wireless DMX-style group controllers, supporting **8 lighting groups**, **Studio** color temperatures, **Stage** animated effects (including **Audio Sync**), volumetric beams, and automatic **ON AIR** linking.

## Lighting System Overview

| Device | Role | Range / Capacity | Power |
| --- | --- | --- | --- |
| [Studio & Stage Ceiling Light](/items/studio_light) | Dual PAR + Fresnel ceiling rig; projects room/spot light | Groups `#1–#8` · Tilt `0°–75°` · Dimmer `10%–100%` | **100–350V AC** (`600 Ω` lit / `8000 Ω` standby) |
| [Lighting Control Console](/items/lighting_controller) | Wall-mounted group lighting controller | **96 blocks** radius · Saves last scene | **100–350V AC** (`1500 Ω`) |
| [Wireless Lighting Remote](/items/lighting_remote) | Handheld wireless lighting controller | **96 blocks** radius · **48,000 ticks** battery (`160`/send) | Rechargeable battery |

## Studio Mode vs. Stage Mode

Each [Studio & Stage Ceiling Light](/items/studio_light) carries two articulated fixtures—a compact multi-LED PAR can on the left and a barn-door Fresnel spotlight on the right—and operates in one of two modes:

### Studio Mode (`Mode: STUDIO`)
- Designed for newsrooms, talk shows, and general set illumination.
- Projects an invisible dome of `StudioLightBeamBlock` air-light nodes covering roughly an **11×12** footprint up to **7 blocks** down (respecting solid walls via line-of-sight checks), plus an aimed spotlight beam up to **10.5 blocks** along `22° + tilt × 0.72°`.
- Volumetric haze cones do not render in Studio mode.
- **4 Color Temperature Presets:** `3200K` (`#FFE4B5`), `4500K` (`#FFF4D9` default), `5600K` (`#EFF7FF`), and `COOL` (`#CBE4FF`).

### Stage Mode (`Mode: STAGE`)
- Designed for concerts, game shows, and live performances.
- Focuses illumination into an aimed spotlight cone up to **11.5 blocks** along `30° + tilt × 0.72°` with lateral wash at the target surface.
- Renders translucent volumetric spotlight cones when `Beam: ON` is enabled.
- **9 Stage RGB Presets:** Red (`#FF2233`), Orange (`#FF7711`), Yellow (`#FFD000`), Green (`#22EE55`), Cyan (`#11DDEE`), Blue (`#2266FF`), Purple (`#AA33FF`), Magenta (`#FF22BB`), and White (`#FFFFFF`).
- **6 Dynamic Patterns:**
  - **Solid:** Constant output at the selected RGB color and dimmer level.
  - **Pulse:** Smooth sinusoidal breathing fade (`30%`–`100%` intensity) scaled by Speed (`1–5`).
  - **Strobe:** High-contrast strobe flashes (`period = max(3, 12 - speed × 2)` ticks).
  - **Rainbow:** Smooth continuous HSV hue cycling scaled by Speed.
  - **Sweep:** Moving-head pan (`±32°`) and tilt (`±18°`) sweep animation.
  - **Audio Sync:** Real-time brightness pulsing (`18%`–`100%`) driven by live studio audio peaks (`0–100`) from active [Sound Mixers](/items/sound_mixer) and wireless mics.

## Groups & ON AIR Automation

1. **Assign Lighting Groups (`#1–#8`):** `Shift + Right-click` any [Studio & Stage Ceiling Light](/items/studio_light) with an empty hand to cycle its group from `#1` to `#8`.
2. **Target Groups from a Controller:** In the [Lighting Control Console](/items/lighting_controller) or [Wireless Lighting Remote](/items/lighting_remote) GUI, set the target button to `Target: ALL` or a specific `Group: #1..#8`, adjust presets, and click **Transmit Scene** (most control buttons also transmit immediately).
3. **ON AIR Linking (`OnAir Link: ON`):** Lights with `OnAir Link` enabled automatically turn ON whenever the dimension has an active live broadcast signal (`DeviceRegistry.hasAnyLiveSignal`, polled every 10 ticks) and turn OFF automatically when the station goes off air.
   - Note: Right-clicking a ceiling light directly toggles manual power and clears `OnAir Link` for that fixture.

## Wiring & Power Tips

- Ceiling lights have two Electro Energetics terminals on top of the mounting pipe (`y = 0.9375`). Wire them to a **100–350V AC** supply.
- When turned off (or waiting off-air with `OnAir Link: ON`), each light drops to **8000 Ω** standby resistance so idle fixtures draw minimal power.
- When lit, resistance scales dynamically with dimmer brightness (`max(400 Ω, 600 Ω × 100 / max(20, brightness))`), drawing **600 Ω** at `100%` brightness.
- The [Lighting Control Console](/items/lighting_controller) also requires **100–350V AC** (`1500 Ω`), while the [Wireless Lighting Remote](/items/lighting_remote) runs on a rechargeable battery (`300` transmissions per full charge) recharged in the [Battery Charging Station](/items/battery_charger).

## Related Pages

- [Studio & Stage Ceiling Light](/items/studio_light)
- [Lighting Control Console](/items/lighting_controller)
- [Wireless Lighting Remote](/items/lighting_remote)
- [Sound Mixer](/items/sound_mixer) · [Battery Charging Station](/items/battery_charger)
- [Power & Electrical Specs](/getting-started/power)
