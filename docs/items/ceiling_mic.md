# Ceiling Microphone

<ItemCard id="ceiling_mic" />

## Overview & How to Use

The **Ceiling Microphone** is an overhead studio condenser microphone designed to hang above panel desks, performance stages, or multi-speaker rooms where a single desktop mic cannot cover everyone.

1. **Mount overhead:** Places in **8 horizontal directions** (45° increments) suspended from ceiling space (`y = 0.18–1.0`). Placing any broadcast microphone grants the *"Sing For Me"* advancement.
2. **Wire to a [Sound Mixer](/items/sound_mixer):** Connect a [Standard Cable](/items/broadcast_cable) (or [Coaxial Cable](/items/coaxial_cable)) from the Ceiling Microphone to a [Sound Mixer](/items/sound_mixer) input (or [Broadcast Computer](/items/computer) / [Cable Connector](/items/cable_connector)).
   - Microphones cannot connect directly to a [Video Switcher](/items/video_switcher).
3. **Toggle Mute:** Empty-hand Right-click toggles between **Active** and **Muted**.
4. **Disconnect Cables:** Right-click with **Shears** to cut connected cables.

::: info Optional Integration: Simple Voice Chat
Live player voice pickup requires **Simple Voice Chat**. Without it, the Ceiling Microphone still captures and relays ambient Minecraft world sounds through connected mixers.
:::

## Technical Specs & Mechanics

| Property | Value |
| --- | --- |
| **Power Requirement** | None (passive wired audio source) |
| **Placement Angles** | 8-way horizontal (`0–7`, 45° steps) |
| **Live Voice Range** | **7.0 blocks** max (Simple Voice Chat) |
| **Live Voice Polar Pattern** | Wide overhead cardioid (`0.80 + 0.20 × dot`) |
| **Ambient Sound Range** | **7.5–20.0 blocks** (scaled by sound volume; cardioid `0.85 + 0.15 × dot`) |
| **Wall Occlusion** | Ray-casted transmission + doorway/window diffraction (`AcousticHelper`) |
| **Status LED Colors** | Gray = Offline · Amber = On-Air Standby · Green = Live Audio (VU > 5) · Red = Muted |

### Desk Mic vs. Ceiling Mic
- Compared to the [Desk Microphone](/items/desk_mic) (`4.5` blocks, `0.65 + 0.35 × dot`), the **Ceiling Microphone** extends live voice reach to **7.0 blocks** and uses a much rounder polar pattern (`0.80 + 0.20 × dot`) so speakers behind or beside the fixture are still picked up cleanly.

## Related Pages

- [Audio & Sound Guide](/guides/audio)
- [Desk Microphone](/items/desk_mic)
- [Sound Mixer](/items/sound_mixer)
- [Wearable Bodypack Wireless Mic](/items/bodypack_mic)
