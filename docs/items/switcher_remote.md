# Switcher Remote

<ItemCard id="switcher_remote" />

## Overview & How to Use

The **Switcher Remote** is a handheld wireless controller that lets a director or camera operator cut channels on a paired [Video Switcher](/items/video_switcher) remotely from anywhere on the studio floor.

- **Pairing**: **Right-click** directly on a [Video Switcher](/items/video_switcher) block to link the remote to its coordinates (`✔ Switcher: X, Y, Z`).
- **Quick Cycle Cut**: **Right-click** in the air to advance to the next channel (`1 → 8`), or **Shift + Right-click** to step backward (`8 → 1`).
- **Direct Channel Cut (`1`–`8`)**: While holding the remote in your **main hand or off-hand** (with no GUI open), press number keys **`1`–`8`** (or Numpad **`1`–`8`**) to cut directly to that channel without switching your hotbar slot. Hold **`Shift + 1–8`** to trigger Chroma Key / Background assignment just like Shift-clicking in the switcher GUI.
- **HUD Overlay**: Holding a linked remote displays a compact switcher status bar above your hotbar showing `[🔴 LIVE ON AIR]` or `[Standby (Rehearsal Mode)]`, current output channel, and buttons `1`–`8`.

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| Battery Capacity | **48,000 ticks** (~40 min rating) |
| Cost per Remote Cut | **120 ticks** per cut (**400 cuts** per full charge) |
| Recharging | [Battery Charging Station](/items/battery_charger) |

When depleted, remote cuts are blocked with a battery depleted alert until recharged.

## Technical Specs & Mechanics

- **Operating Range**: **64 blocks** from the paired [Video Switcher](/items/video_switcher) (the switcher's chunk must be loaded).
- **Tooltip**: Displays battery percentage (`Battery: XX%`) and either the linked coordinates (`✔ Switcher: x, y, z`) or `Unlinked`.
- **Battery Bar**: Appears on the item stack whenever charge is below 100% (`Green > 50%`, `Yellow > 20%`, `Red ≤ 20%`).

## Related Pages

- [Video Switcher](/items/video_switcher)
- [Video Production Guide](/guides/video-production)
- [Battery Charging Station](/items/battery_charger)
- [Field Reporting & Batteries](/guides/field-reporting)
