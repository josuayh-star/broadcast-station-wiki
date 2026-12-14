# Audio & Sound

Broadcast Station lets you capture live player speech, relay Minecraft world sounds, mix up to 8 audio channels, and trigger live sound effects across TVs, FM radios, PA speakers, and reporter earpieces.

<WiringDiagram id="audio-flow" />

::: info Simple Voice Chat (Optional)
- **Installed:** Active microphones pick up live player speech in real time and send it on air.
- **Not installed:** Live player voice is disabled, while **world sound capture** (mobs, doors, footsteps, weather, explosions) and the [Studio Sound Effects Pad](/items/sound_pad) still work normally.
:::

## Audio Gear Overview

| Device | Role | Pickup / Capacity | Power |
| --- | --- | --- | --- |
| [Desk Microphone](/items/desk_mic) | Front-facing tabletop mic | **4.5 blocks** voice · **7.5–20 blocks** world sounds | None |
| [Ceiling Microphone](/items/ceiling_mic) | Wide overhead room mic | **7.0 blocks** voice · **7.5–20 blocks** world sounds | None |
| [Handheld Wireless Microphone](/items/wireless_mic) | Portable reporter mic | **4.5 blocks** pickup · **45 min** battery | Battery |
| [Wearable Bodypack Wireless Mic](/items/bodypack_mic) | Chest-worn reporter mic | **4.5 blocks** (others) / self · **60 min** battery | Battery |
| [Sound Mixer](/items/sound_mixer) | 8-channel mixing console | **8 inputs** (`0%–200%`) + Master (`0%–200%`) | None |
| [Studio Sound Effects Pad](/items/sound_pad) | Live SFX & tape soundboard | **8 built-in SFX** + **4 tape slots** | **100–350V AC** |

## Studio Setup

1. **Wire sources to a [Sound Mixer](/items/sound_mixer):** Use [Standard Cable](/items/broadcast_cable) (or [Coaxial Cable](/items/coaxial_cable)) from microphones, a [Studio Sound Effects Pad](/items/sound_pad), [Broadcast Receiver](/items/broadcast_receiver) Audio OUT, [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), or [Broadcast Computer](/items/computer).
   - Microphones cannot plug straight into a [Video Switcher](/items/video_switcher)—route them through a [Sound Mixer](/items/sound_mixer) or [Broadcast Computer](/items/computer) first.
2. **Route the Mixer output:** Connect the mixer to a [Video Switcher](/items/video_switcher) (Audio IN), [Broadcast Computer](/items/computer), [Broadcast Transmitter](/items/transmitter), [VCR Deck](/items/vcr), or [Indoor PA Speaker](/items/pa_speaker).
3. **Power your Sound Pad (if used):** Connect **100–350V AC** power to the [Studio Sound Effects Pad](/items/sound_pad).

## Practical Tips

- **Walls muffle sound:** Closed doors, glass, wood, and especially solid stone or concrete block voice and ambient sound between rooms; open doorways let some sound spill around corners.
- **Avoid feedback howling:** Keep [Indoor PA Speakers](/items/pa_speaker), [CRT TVs](/items/tv), and [FM Radios](/items/radio) away from live microphones playing the same mixer, aim PA speakers away from mics, or turn down mixer faders if a high-pitched screech starts.
- **Match the mic to the room:** Use [Desk Microphones](/items/desk_mic) for anchor desks facing the speaker, and [Ceiling Microphones](/items/ceiling_mic) above wide interview tables or stages.

## Related Pages

- [Desk Microphone](/items/desk_mic) · [Ceiling Microphone](/items/ceiling_mic)
- [Sound Mixer](/items/sound_mixer) · [Studio Sound Effects Pad](/items/sound_pad)
- [Field Reporting & Batteries](/guides/field-reporting) · [Indoor PA System](/guides/pa-system)
