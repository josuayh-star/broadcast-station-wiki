# Studio Lighting

Broadcast Station's lighting system pairs ceiling-mounted dual fixtures with wall and wireless controllers, giving you **8 lighting groups**, **Studio** color temperatures, **Stage** effects (including **Audio Sync**), spotlight cones, and automatic **ON AIR** linking.

## Lighting Gear Overview

| Device | Role | Range / Limits | Power |
| --- | --- | --- | --- |
| [Studio & Stage Ceiling Light](/items/studio_light) | Dual PAR + Fresnel ceiling light | Groups `#1–#8` · Tilt `0°–75°` · Dimmer `10%–100%` | **100–350V AC** |
| [Lighting Control Console](/items/lighting_controller) | Wall-mounted group controller | **96 blocks** radius · Saves last scene | **100–350V AC** |
| [Wireless Lighting Remote](/items/lighting_remote) | Handheld group controller | **96 blocks** radius · **300 uses** per charge | Rechargeable battery |

## Studio Mode vs. Stage Mode

- **Studio Mode (`STUDIO`):** Best for news desks and talk shows. Floods an ~**11×12** room area up to **7 blocks** down (blocked by solid walls) with an aimed beam up to **10.5 blocks**, using **4 color temperatures** (`3200K`, `4500K`, `5600K`, `COOL`).
- **Stage Mode (`STAGE`):** Best for concerts and game shows. Focuses a spotlight up to **11.5 blocks**, renders translucent spotlight cones when `Beam: ON` is enabled, and supports **9 RGB colors** plus **6 patterns**:
  - **Solid** · **Pulse** (smooth breathing) · **Strobe** (fast flashes) · **Rainbow** (color cycle) · **Sweep** (moving pan/tilt) · **Audio Sync** (pulses to live [Sound Mixer](/items/sound_mixer) and wireless mic audio).

## Setup & Group Control

1. **Mount & power lights:** Place [Studio & Stage Ceiling Lights](/items/studio_light) overhead and wire **100–350V AC** to the top terminals.
2. **Assign groups (`#1–#8`):** `Shift + Right-click` a ceiling light with an empty hand to cycle its group (`#1`–`#8`).
3. **Control scenes:** Open a powered [Lighting Control Console](/items/lighting_controller) or hold a [Wireless Lighting Remote](/items/lighting_remote) and Right-click, pick `Target: ALL` or `Group: #1–#8`, adjust settings, and transmit within **96 blocks**.
4. **Optional ON AIR linking:** Enable `OnAir Link: ON` in the console so lights turn on automatically whenever your station is live on air and turn off when you go off air.

## Practical Tips

- Clicking a ceiling light directly with an empty hand toggles its power manually and turns off `OnAir Link` for that light.
- Lights turned off (or waiting off air) draw almost no power, so you can keep large studio rigs wired without draining your grid.
- Recharge your [Wireless Lighting Remote](/items/lighting_remote) in a powered [Battery Charging Station](/items/battery_charger) (about **100 seconds** from empty to full).

## Related Pages

- [Studio & Stage Ceiling Light](/items/studio_light) · [Lighting Control Console](/items/lighting_controller)
- [Wireless Lighting Remote](/items/lighting_remote) · [Sound Mixer](/items/sound_mixer)
- [Battery Charging Station](/items/battery_charger) · [Power & Electrical Specs](/getting-started/power)
