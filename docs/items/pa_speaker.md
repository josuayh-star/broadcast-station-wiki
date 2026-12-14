# Indoor PA Speaker

<ItemCard id="pa_speaker" />

## Overview & How to Use

The **Indoor PA Speaker** (`pa_speaker`) is a wall/desk-mountable horn speaker for the [Indoor PA System](/guides/pa-system). It plays live voice chat microphones, ambient world sounds, Sound Pad effects, Tape Deck/VCR/Computer media, and FM radio broadcasts in 3D space with realistic directional horn acoustics and wall occlusion.

1. Place speakers facing the room or hallway you want to cover.
2. Wire an audio/signal source (such as [Desk Microphone](/items/desk_mic), [Ceiling Microphone](/items/ceiling_mic), [Sound Mixer](/items/sound_mixer), [Tape Deck](/items/mc_player), [Sound Effects Pad](/items/sound_pad), [Broadcast Computer](/items/computer), [FM Radio](/items/radio), or [Broadcast Line Breaker](/items/line_breaker)) to the speaker's input using a [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable).
3. To cover multiple rooms, wire from one speaker's output to the next speaker (`PA Speaker -> PA Speaker`) in a daisy chain.
4. **Right-click** with an empty hand to cycle the speaker's local volume tap (`Mute`, `20%`, `40%`, `60%`, `80%`, `100%`).
5. **Shift + Right-click** with an empty hand to check status (`LIVE (Cable Power)`, `Standby (Cable Power)`, `Interfered`, or `No Cable`), volume tap, and downstream chain count.

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| External AC Terminals | **None** (no power wires needed) |
| Power Delivery | **70V/100V Broadcast Audio Cable** (powered whenever an upstream signal cable is connected) |

Because power is delivered over the 70V/100V audio line itself, you do not need to wire Electro Energetics power lines to individual speakers.

## Technical Specs & Mechanics

- **Volume Tap Levels**: 6 steps (`0 = Mute`, `1 = 20%`, `2 = 40%`, `3 = 60%`, `4 = 80%`, `5 = 100%`, default `100%`).
- **Audible Radius**: `8.0 + (volume / 5) × 28.0` blocks (`13.6` blocks at `20%` up to `36.0` blocks at `100%`).
- **Directional Radiation Lobe**: Full output (`1.0x`) along the speaker's `FACING` front cone (`dot ≥ 0.45`), `0.56x–1.0x` to the sides, and `0.32x–0.56x` behind the horn (`dot < -0.15`).
- **Wall Occlusion & Doorway Diffraction**: Solid blocks between the speaker and listener attenuate audio by material (`0.38x` concrete/brick/stone/iron, `0.48x` glass, `0.54x` wool/carpet, `0.62x` wood/doors, `0.92x` fences/bars/leaves), with partial doorway/window diffraction (`0.68x` bypass factor, minimum occlusion `0.08x`).
- **PA Horn DSP**: Processed through the `PA_HORN` band-pass profile (`310 Hz` high-pass, `3,600 Hz` low-pass scaled by signal quality, `1.32F–1.35F` drive).
- **Direct Mixer & FM Radio Support**:
  - Wiring directly from a [Sound Mixer](/items/sound_mixer) works even when no media track is playing (for live microphones and auto-ducking).
  - Wiring from an [FM Radio](/items/radio) reproduces FM static noise when signal quality is below `70%` or interfered.
- **Acoustic Feedback**: Active speakers placed within `8.5` blocks of a live microphone on the same mixer can trigger resonant howling if open-loop acoustic gain reaches `≥ 1.0`.
- **Cable Retrieval**: Right-click with **Shears**, use a [Cable Cutter](/items/cable_cutter), or **Shift + Right-click** with a cable to detach connected wires.

## Related Pages

- [Indoor PA System Guide](/guides/pa-system)
- [Broadcast Line Breaker](/items/line_breaker)
- [Sound Mixer](/items/sound_mixer)
- [Desk Microphone](/items/desk_mic)
- [Ceiling Microphone](/items/ceiling_mic)
- [Audio & Sound](/guides/audio)
