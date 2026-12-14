# Wireless Lighting Remote

<ItemCard id="lighting_remote" />

## Overview & How to Use

The **Wireless Lighting Remote** is a handheld, battery-powered lighting controller that opens the exact same unified Studio & Stage Lighting Console GUI anywhere on set—ideal for directors, stagehands, and camera operators adjusting lights in real time.

1. **Open the Console:** Hold the remote in your main hand or offhand and **Right-click** to open the Lighting Control GUI.
2. **Adjust & Transmit:** Select `Target: ALL` or `Group: #1–#8`, configure Studio/Stage presets, patterns, tilt, speed, dimmer, beam, or `OnAir Link`, and transmit to all matching [Studio & Stage Ceiling Lights](/items/studio_light) within **96 blocks** of your position.
3. **Recharge:** When the battery runs low, insert the remote into a powered [Battery Charging Station](/items/battery_charger) (`≥ 80V AC`) to recharge it.

## GUI Controls

The Wireless Lighting Remote shares the unified interface with the [Lighting Control Console](/items/lighting_controller):

- **Target Group:** `Target: ALL` or `Group: #1–#8`
- **Power & Mode:** `Power: ON/OFF`, `Mode: STUDIO/STAGE`
- **Presets:** 4 Studio color temps (`3200K`, `4500K`, `5600K`, `COOL`) and 9 Stage RGB colors
- **Stage Controls:** `Pattern` (`Solid`, `Pulse`, `Strobe`, `Rainbow`, `Sweep`, `Audio Sync`), `Tilt` (`0°–75°` in `15°` steps), `Speed` (`1–5`), `Dimmer` (`25%–100%` in `25%` steps), `Beam` (`ON/OFF`), and `OnAir Link` (`ON/OFF`)
- **Transmit Scene:** Applies settings to matching fixtures within **96 blocks** of the player and saves the preset directly onto the remote item.

## Technical Specs & Mechanics

| Property | Value |
| --- | --- |
| **Control Range** | **96 blocks** (`CONTROL_RANGE = 96.0`) centered on the player |
| **Battery Capacity** | **48,000 ticks** (`LIGHTING_REMOTE_MAX = 48000`) |
| **Battery Drain** | **160 ticks per transmission** (**300 transmissions** per full charge) |
| **Recharge Speed** | **24 ticks/tick** in [Battery Charging Station](/items/battery_charger) (`2,000 ticks` / `100s` empty → full) |
| **Tooltip & Preset Storage** | Displays remaining battery `%`, current target group (`ALL` or `#1–#8`), and saves last scene in item `CUSTOM_DATA` |

## Related Pages

- [Studio Lighting Guide](/guides/studio-lighting)
- [Studio & Stage Ceiling Light](/items/studio_light)
- [Lighting Control Console](/items/lighting_controller)
- [Battery Charging Station](/items/battery_charger)
