# Wearable Bodypack Wireless Mic

<ItemCard id="bodypack_mic" />

## Overview & How to Use

The **Wearable Bodypack Wireless Mic** is a lapel/chest-worn wireless microphone that equips into the **Chest** armor slot, leaving both hands free to operate a [Handheld Wireless Camera](/items/wireless_camera) or interact with studio equipment. It also functions if held in your main hand or offhand.

- **Equip**: **Right-click** in the air to equip onto (or swap with) your **Chest** armor slot.
- **Pair**: Hold the bodypack mic and **Right-click** (or `Shift + Right-click`) a [Broadcast Receiver](/items/broadcast_receiver) or [Broadcast Field Transmitter](/items/field_transmitter) / [Portable Broadcast Transmitter](/items/portable_transmitter) to bind it to an audio slot (`A1`–`A4`) or relay.
- **Mute / Unmute**:
  - While **worn in Chest slot**: press **`M`** (`Bodypack Mic Mute` keybind) at any time without holding the item.
  - While **held in hand**: `Shift + Right-click` in the air.

## Battery & Power Specs

| Specification | Value |
| --- | --- |
| Power Source | Internal rechargeable battery (no AC wiring) |
| Battery Capacity | `72,000` ticks (~**60 minutes** unmuted) |
| Drain Rate | `20` ticks per second (`1` tick/tick) while worn in Chest slot (or held) and unmuted |
| Recharge Station | [Battery Charging Station](/items/battery_charger) (`24x` rate → `3,000` ticks / **150 seconds** from `0%` to `100%`) |
| Depleted Behavior | Automatically mutes at `0%` |

## HUD Indicator

When worn in the **Chest** slot, a compact status badge appears in the top-right corner (`EarpieceHudOverlay`, positioned neatly below the earpiece panel if both are worn):

- Shows **`● BP MIC LIVE [M]`** (green) or **`● BP MIC MUTED [M]`** (gray) along with the remaining **battery percentage** (turns red at `≤ 15%`).
- Border turns **red** when unmuted and paired to a receiver/relay, **green** when unmuted and unpaired, and **gray** when muted.

## Technical Specs & Mechanics

- **Voice Pickup**: Captures the wearer's voice (`0.95` gain) and nearby interviewees within **`4.5` blocks** (with distance attenuation and wall occlusion), plus ambient Minecraft world sounds up to `18.0` blocks (`6.5 × volume`).
- **Wireless Range**: **`96` blocks** direct to [Broadcast Receiver](/items/broadcast_receiver), or **`72` blocks** to a [Broadcast Field Transmitter](/items/field_transmitter) (`180` blocks) / [Portable Broadcast Transmitter](/items/portable_transmitter) (`120` blocks).
- **Advancement**: Speaking while unmuted and paired grants *Ghostly Voice*.

## Related Pages

- [Field Reporting & Batteries](/guides/field-reporting)
- [Handheld Wireless Microphone](/items/wireless_mic) · [Field Reporter Earpiece](/items/reporter_earpiece)
- [Battery Charging Station](/items/battery_charger) · [Controls & HUD](/reference/controls)
