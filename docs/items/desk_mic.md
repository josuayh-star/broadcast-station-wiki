# Desk Microphone

<ItemCard id="desk_mic" />

## Overview & How to Use

The **Desk Microphone** is a directional gooseneck studio microphone built for anchor desks, podcast tables, and interview sets. It captures nearby world sounds automatically and, when the optional **Simple Voice Chat** mod is installed, picks up live player speech.

1. **Place on a desk or block:** Places in **8 horizontal directions** (45° increments) facing the player who placed it. Placing any broadcast microphone grants the *"Sing For Me"* advancement.
2. **Wire to a [Sound Mixer](/items/sound_mixer):** Connect a [Standard Cable](/items/broadcast_cable) (or [Coaxial Cable](/items/coaxial_cable)) from the Desk Microphone to a [Sound Mixer](/items/sound_mixer) input channel (or [Broadcast Computer](/items/computer) / [Cable Connector](/items/cable_connector)).
   - Microphones cannot be wired directly into a [Video Switcher](/items/video_switcher).
3. **Toggle Mute:** Right-click the microphone with an empty hand to switch between **Active** and **Muted**.
4. **Disconnect Cables:** Right-click with **Shears** to cut connected cables.

::: info Optional Integration: Simple Voice Chat
Live player voice pickup requires **Simple Voice Chat**. Without it, the Desk Microphone still captures and relays ambient Minecraft world sounds (mobs, doors, footsteps, blocks, weather, etc.) through connected mixers.
:::

## Technical Specs & Mechanics

| Property | Value |
| --- | --- |
| **Power Requirement** | None (passive wired audio source) |
| **Placement Angles** | 8-way horizontal (`0–7`, 45° steps) |
| **Live Voice Range** | **4.5 blocks** max (Simple Voice Chat) |
| **Live Voice Polar Pattern** | Front-biased cardioid (`0.65 + 0.35 × dot`) |
| **Ambient Sound Range** | **7.5–20.0 blocks** (scaled by sound volume; cardioid `0.75 + 0.25 × dot`) |
| **Wall Occlusion** | Ray-casted transmission + doorway/window diffraction (`AcousticHelper`) |
| **Status LED Colors** | Gray = Offline · Amber = On-Air Standby · Green = Live Audio (VU > 5) · Red = Muted |

### Acoustic & Feedback Behavior
- Distance attenuation follows `1 - (distance / maxRange)^1.4`, combined with horizontal cardioid directionality and wall transmission loss (e.g., stone/concrete `0.38×`, glass `0.48×`, wool `0.54×`, wood `0.62×`, fences `0.92×`).
- Keep live microphones clear of [Indoor PA Speakers](/items/pa_speaker), [CRT TVs](/items/tv), or [FM Radios](/items/radio) playing the same mixer's audio to avoid resonant acoustic feedback howling.

## Related Pages

- [Audio & Sound Guide](/guides/audio)
- [Ceiling Microphone](/items/ceiling_mic)
- [Sound Mixer](/items/sound_mixer)
- [Handheld Wireless Microphone](/items/wireless_mic)
