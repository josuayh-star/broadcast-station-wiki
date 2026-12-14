# Handheld Wireless Camera

<ItemCard id="wireless_camera" />

## Overview & How to Use

The **Handheld Wireless Camera** is a portable ENG broadcast camera held in your main hand or offhand. It streams live first-person video over the ENG wireless band to a paired [Broadcast Receiver](/items/broadcast_receiver) — either directly or through a [Broadcast Field Transmitter](/items/field_transmitter) / [Portable Broadcast Transmitter](/items/portable_transmitter).

- **Pair**: Hold the camera and **Right-click** a [Broadcast Receiver](/items/broadcast_receiver) (assigns to `V1`–`V4`) or a [Broadcast Field Transmitter](/items/field_transmitter) / [Portable Broadcast Transmitter](/items/portable_transmitter).
- **Toggle Live Feed**: `Shift + Right-click` (in air or against non-receiver blocks) toggles between `LIVE ON` and `LIVE OFF`.
- **Viewfinder**: **Right-click** to enter the live 4:3 CRT Viewfinder overlay; **Right-click** again or hold `Shift` to exit.
- **Weight Penalty**: Holding the camera applies a **`-30%` Movement Speed** modifier (`-0.30` total multiplier) and grants the *You Want Me to Carry This?* advancement.

> [!NOTE]
> Although registered with a block counterpart (`broadcaststation:wireless_camera`), `WirelessCameraItem` overrides block placement to operate directly in your hand. In normal gameplay it is used as handheld gear rather than placed in the world.

## Battery & Power Specs

| Specification | Value |
| --- | --- |
| Power Source | Internal rechargeable battery (no AC wiring) |
| Battery Capacity | `36,000` ticks (~**30 minutes** continuous `LIVE ON`) |
| Drain Rate | `20` ticks per second (`1` tick/tick) while held with `LIVE ON` |
| Recharge Station | [Battery Charging Station](/items/battery_charger) (`24x` rate → `1,500` ticks / **75 seconds** from `0%` to `100%`) |
| Depleted Behavior | Automatically switches to `LIVE OFF` at `0%` |

## Viewfinder & Overlay Controls

While `items.json` flags the underlying block registry entry, the handheld camera uses a **Viewfinder HUD Overlay** rather than a container GUI:

| Input / Indicator | Behavior |
| --- | --- |
| **Mouse Move** | Aim freely while walking (unless angle-locked) |
| **Mouse Scroll** | Adjust zoom (`0.12x`–`1.0x` FOV modifier on `70°` vertical FOV; tooltip displays `1.0x`, `2.0x`, `3.5x` steps) |
| **`X`** | Toggle view angle lock (`Angle Locked` / `Angle Free`) |
| **`Shift`** or **Right-click** | Exit Viewfinder |
| **Top-Left Tally Square** | Shown while holding the camera outside the viewfinder: **Red** = Live On-Air, **Green** = Standby connected, **Gray** = Inactive / Off |

*(Unlike the mounted [Studio Camera](/items/camera), local tape recording with `C` is disabled in handheld mode.)*

## Technical Specs & Mechanics

- **Direct Range**: Up to **`96` blocks** to a paired [Broadcast Receiver](/items/broadcast_receiver) in open air.
- **Relay Range**: Up to **`72` blocks** to a [Broadcast Field Transmitter](/items/field_transmitter) (`180`-block TX→RX range) or [Portable Broadcast Transmitter](/items/portable_transmitter) (`120`-block TX→RX range).
- **Lens Offset**: Projects `0.42` blocks forward from the holder's eye position, collision-clamped against solid blocks (`computeSafeLensPos`).
- **Link Alerts**: Action bar notifies you when link quality drops below `55%` (`Weak signal`), hits `0%` (`Signal lost`), or recovers (`Signal OK`).

## Related Pages

- [Field Reporting & Batteries](/guides/field-reporting)
- [Broadcast Receiver](/items/broadcast_receiver) · [Broadcast Field Transmitter](/items/field_transmitter)
- [Battery Charging Station](/items/battery_charger) · [Studio Camera](/items/camera)
- [Controls & HUD](/reference/controls)
