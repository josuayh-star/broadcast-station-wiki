# Handheld Wireless Microphone

<ItemCard id="wireless_mic" />

## Overview & How to Use

The **Handheld Wireless Microphone** is a portable interview mic held in your main hand or offhand. It captures the holder's voice as well as nearby interviewees within `4.5` blocks and relays audio to a paired [Broadcast Receiver](/items/broadcast_receiver) (`A1`–`A4` audio outputs).

- **Pair**: Hold the microphone and **Right-click** a [Broadcast Receiver](/items/broadcast_receiver) (binds to `A1`–`A4`) or a [Broadcast Field Transmitter](/items/field_transmitter) / [Portable Broadcast Transmitter](/items/portable_transmitter).
- **Mute / Unmute**: **Right-click** (when not aiming at a Receiver or Field Transmitter) to toggle between active (`ON`) and muted (`MUTE`).
- **Advancement**: Speaking into a paired, unmuted wireless mic grants the *Ghostly Voice* advancement.

> [!NOTE]
> Like the [Handheld Wireless Camera](/items/wireless_camera), `WirelessMicItem` operates directly while held in hand rather than placing as a block during normal use.

## Battery & Power Specs

| Specification | Value |
| --- | --- |
| Power Source | Internal rechargeable battery (no AC wiring) |
| Battery Capacity | `54,000` ticks (~**45 minutes** unmuted) |
| Drain Rate | `20` ticks per second (`1` tick/tick) while held and unmuted |
| Recharge Station | [Battery Charging Station](/items/battery_charger) (`24x` rate → `2,250` ticks / **112.5 seconds** from `0%` to `100%`) |
| Depleted Behavior | Automatically mutes at `0%` |

## Technical Specs & Mechanics

- **Voice Pickup**:
  - **Holder**: Captured cleanly at `0.95` gain whenever unmuted and powered.
  - **Nearby Interviewees**: Captures other speaking players within **`4.5` blocks** of the holder's eye position, factored by distance attenuation (`1 - (dist / 4.5)^1.4`) and solid wall occlusion.
  - **World Ambient Sounds**: Relays nearby Minecraft sound events within `6.5 × volume` blocks (capped at `18.0` blocks).
- **Direct Range**: Up to **`96` blocks** to a paired [Broadcast Receiver](/items/broadcast_receiver).
- **Relay Range**: Up to **`72` blocks** to a [Broadcast Field Transmitter](/items/field_transmitter) (`180` blocks to RX) or [Portable Broadcast Transmitter](/items/portable_transmitter) (`120` blocks to RX).
- **Link Feedback**: Action bar alerts display `Weak signal` (`< 55%`), `Signal lost` (`0%`), and `Signal OK` when reconnected.

## Related Pages

- [Field Reporting & Batteries](/guides/field-reporting)
- [Wearable Bodypack Wireless Mic](/items/bodypack_mic) · [Battery Charging Station](/items/battery_charger)
- [Broadcast Receiver](/items/broadcast_receiver) · [Audio & Sound](/guides/audio)
