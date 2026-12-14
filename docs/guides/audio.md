# Audio & Sound

Broadcast Station includes a studio audio pipeline covering microphones, an 8-channel mixing console, a sound effects pad, ambient world-sound capture, acoustic wall occlusion, receiver DSP filtering, and optional **Simple Voice Chat** live voice broadcasting.

::: info Optional Mod Integration: Simple Voice Chat
**Simple Voice Chat** is an **optional** integration:
- **With Simple Voice Chat installed:** Active microphones pick up live player speech (and voicechat audio) in real time and stream it through the [Sound Mixer](/items/sound_mixer) to [CRT TVs](/items/tv), [FM Radios](/items/radio), [Portable FM Radios](/items/portable_radio), [Indoor PA Speakers](/items/pa_speaker), [Field Reporter Earpieces](/items/reporter_earpiece), and [VCR Deck](/items/vcr) recordings.
- **Without Simple Voice Chat:** Live player voice capture is inactive, while **ambient Minecraft world sound capture**, the [Studio Sound Effects Pad](/items/sound_pad) (8 built-in SFX + 4 custom [Recorded Tape](/items/recorded_tape) SFX slots), and recorded tape/media playback continue to work normally.
:::

## Audio Devices at a Glance

| Device | Role | Range / Capacity | AC Power Required |
| --- | --- | --- | --- |
| [Desk Microphone](/items/desk_mic) | Directional desktop voice & ambient mic | **4.5 blocks** live voice · **7.5–20 blocks** ambient | None |
| [Ceiling Microphone](/items/ceiling_mic) | Overhead wide-pickup studio mic | **7.0 blocks** live voice · **7.5–20 blocks** ambient | None |
| [Handheld Wireless Microphone](/items/wireless_mic) | Portable tabletop/held wireless mic | **4.5 blocks** pickup · **54,000 ticks** battery | Battery |
| [Wearable Bodypack Wireless Mic](/items/bodypack_mic) | Chest-worn reporter wireless mic | **4.5 blocks** (others) / self-pickup · **72,000 ticks** battery | Battery |
| [Sound Mixer](/items/sound_mixer) | 8-channel audio mixing console + master bus | **8 inputs** (`0%–200%`) · **1 master out** (`0%–200%`) | None |
| [Studio Sound Effects Pad](/items/sound_pad) | Live SFX & custom tape soundboard | **8 built-in SFX** + **4 custom tape slots** | **100–350V AC** (`1200 Ω`) |

## Signal Routing & Studio Setup

```mermaid
flowchart LR
  M1["Desk / Ceiling Mic"] --> MX["Sound Mixer (CH 1-8)"]
  SP["Studio Sound Effects Pad"] --> MX
  RX["Broadcast Receiver (Audio OUT)"] --> MX
  TD["Tape Deck / VCR / Computer"] --> MX
  MX --> SW["Video Switcher (Audio IN)"]
  MX --> TX["Broadcast Transmitter / Computer"]
  MX --> PA["Indoor PA Speaker"]
```

1. **Connect sources to the [Sound Mixer](/items/sound_mixer):** Use [Standard Cable](/items/broadcast_cable) (or [Coaxial Cable](/items/coaxial_cable)) from microphones, a [Studio Sound Effects Pad](/items/sound_pad), [Broadcast Receiver](/items/broadcast_receiver) Audio OUT, [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), or [Broadcast Computer](/items/computer) into the Sound Mixer.
   - Microphones cannot connect directly to a [Video Switcher](/items/video_switcher); they must pass through a [Sound Mixer](/items/sound_mixer) or [Broadcast Computer](/items/computer) first.
   - Up to **8 inputs** can be connected per Sound Mixer, and mixers can also be chained into another Sound Mixer for sub-mixing.
2. **Route the Mixer output:** Connect the Sound Mixer output to a [Video Switcher](/items/video_switcher) (dedicated Audio IN), [Broadcast Computer](/items/computer), [Broadcast Transmitter](/items/transmitter), [VCR Deck](/items/vcr), or directly to [Indoor PA Speakers](/items/pa_speaker).
3. **Power the Sound Pad (if used):** Connect the [Studio Sound Effects Pad](/items/sound_pad) to **100–350V AC** (`1200 Ω` load) using Electro Energetics terminals.

## Live Voice, Ambient Capture & Wall Occlusion

### Directional & Distance Attenuation
- **Live Voice (Simple Voice Chat):** Pickup falls off smoothly over distance (`1 - (dist / maxRange)^1.4`) and follows a horizontal cardioid pattern based on the microphone's 8-way facing angle:
  - [Desk Microphone](/items/desk_mic): `4.5` blocks max range, front-focused cardioid (`0.65 + 0.35 * dot`).
  - [Ceiling Microphone](/items/ceiling_mic): `7.0` blocks max range, wider overhead cardioid (`0.80 + 0.20 * dot`).
- **Ambient World Sounds:** Active, unmuted microphones automatically capture nearby world sound events (mobs, doors, pistons, explosions, weather, block breaks, player footsteps—excluding music, voice, TV static, and built-in `sfx_*` events) at **7.5–20.0 blocks** scaled by event volume, and relay them to remote listeners who cannot already hear the unoccluded sound directly.

### Acoustic Wall Occlusion & Diffraction
Both live voice pickup and ambient sound relay pass through `AcousticHelper` ray-casting:
- **Material transmission multipliers:** Fences/iron bars/scaffolding/leaves (`0.92×`), planks/wood/doors (`0.62×`), wool/carpet/moss (`0.54×`), glass/panes/ice (`0.48×`), concrete/brick/stone/iron/obsidian/deepslate (`0.38×`), with a minimum floor of `0.08×`.
- **Doorway & window diffraction:** If a direct ray is blocked, perpendicular bypass paths (`±1.15` blocks horizontally and `+1.0` block up) are sampled with a `0.68×` corner diffraction factor.

## Receiver DSP & Acoustic Feedback (Howling)

### Speaker Coloration & RF Noise
- **FM Radio & Earpiece DSP (`FM_RADIO`):** Applies a `175 Hz` high-pass filter and `6400 Hz` low-pass ceiling (narrowing down to `45%` bandwidth and blending stereo to mono as signal quality drops below `70%`), plus `5.5 Hz` multipath flutter below `65%` quality and RF static noise below `62%` (or `80%` on TV/VCR).
- **PA Horn DSP (`PA_HORN`):** Applies a `310 Hz` high-pass filter, `3600 Hz` low-pass ceiling, and nasal horn midrange emphasis with mild soft saturation (`1.35×` drive).

### Acoustic Feedback Prevention
If an active [Indoor PA Speaker](/items/pa_speaker) (within `8.5` blocks), [CRT TV](/items/tv) (`6.5` blocks), or [FM Radio](/items/radio) (`5.5` blocks) plays audio originating from the same [Sound Mixer](/items/sound_mixer) that is feeding a nearby live microphone, open-loop feedback gain reaches `≥ 1.0` and synthesizes escalating resonant howling (`~1580–2000 Hz` + harmonic).

To prevent howling:
- Keep speakers/TVs/radios separated from live microphones or behind sound-blocking walls (stone, concrete, or glass).
- Aim [Indoor PA Speakers](/items/pa_speaker) away from microphones (behind the horn, directional gain drops to `0.32×–0.56×`).
- Lower channel or master faders on the [Sound Mixer](/items/sound_mixer), or reduce the receiver's volume.
- Note: Speakers within `2.0` blocks of the speaking player automatically filter out that speaker's own voice when not howling to prevent self-echo.

## Related Pages

- [Desk Microphone](/items/desk_mic) · [Ceiling Microphone](/items/ceiling_mic)
- [Sound Mixer](/items/sound_mixer) · [Studio Sound Effects Pad](/items/sound_pad)
- [Field Reporting & Batteries](/guides/field-reporting) · [Indoor PA System](/guides/pa-system)
- [Video Production](/guides/video-production) · [Power & Electrical Specs](/getting-started/power)
