# Indoor PA System

The **Indoor PA (Public Address) System** distributes live voice, announcements, music, sound effects, and even FM radio audio across hallways, studios, and buildings using [Indoor PA Speakers](/items/pa_speaker) and [Broadcast Line Breakers](/items/line_breaker).

## 70V/100V Cable-Powered Architecture

Unlike studio monitors or CRT TVs, the [Indoor PA Speaker](/items/pa_speaker) has **no external AC power terminals**. In the Broadcast Station electrical/audio model, each speaker is powered directly over the connected **70V/100V broadcast audio cable** (`inputSource != null`).

- **No AC wires needed** on individual [Indoor PA Speakers](/items/pa_speaker).
- **Daisy-chainable**: Wire from a source into the first speaker, then from that speaker's output to the next speaker (`PA Speaker -> PA Speaker`), or branch through [Cable Connectors](/items/cable_connector) / [Broadcast Line Breakers](/items/line_breaker).

::: info Wiring Note vs. CATV Amplifier
In actual cable-wiring logic, [CATV Signal Amplifiers](/items/cable_amplifier) only link within CATV coaxial networks (connecting a CATV amplifier directly to a microphone or PA speaker is rejected). Wire [Indoor PA Speakers](/items/pa_speaker) directly from studio audio/signal sources or through connectors and line breakers.
:::

## Supported Audio Sources

You can feed an [Indoor PA Speaker](/items/pa_speaker) chain from any wired studio audio or program source:

- **Live Voice & Ambient Audio**: [Desk Microphone](/items/desk_mic), [Ceiling Microphone](/items/ceiling_mic), or a [Sound Mixer](/items/sound_mixer) (direct `Sound Mixer -> PA Speaker` wiring works even without a media stream, supporting live microphones and auto-ducking).
- **Music & Announcements**: [Tape Deck](/items/mc_player), [Studio Sound Effects Pad](/items/sound_pad), [Broadcast Computer](/items/computer), or [VCR Deck](/items/vcr).
- **Wireless / Radio Relay**: [Broadcast Receiver](/items/broadcast_receiver) or [FM Radio](/items/radio) (if fed by an FM Radio with low signal quality `< 70%` or interference, the PA speaker plays realistic FM static noise alongside the audio).

## Zone Volume Taps & Line Breakers

- **Volume Tap (20%–100% / Mute)**: Right-click any [Indoor PA Speaker](/items/pa_speaker) with an empty hand to cycle its local attenuation tap: `Mute (0%)` → `20%` → `40%` → `60%` → `80%` → `100%` (default: `100%`).
- **Status Check**: **Shift + Right-click** with an empty hand to view connection state (`LIVE (Cable Power)`, `Standby (Cable Power)`, `Interfered`, or `No Cable`), current volume tap, and daisy-chain count.
- **Zone Cutoff**: Place a [Broadcast Line Breaker](/items/line_breaker) before a floor or wing's speaker chain to mute that entire zone on demand—either by right-clicking the breaker directly or toggling it remotely from a connected [Broadcast Computer](/items/computer) (`PA:ON` / `PA:CUT`).

## Acoustics, Range & Feedback

PA speakers model physical acoustics in the world:

- **Audible Range**: `8.0 + (volume / 5) × 28.0` blocks — from **13.6 blocks** at `20%` up to **36.0 blocks** at `100%`.
- **Horn Directivity**: Loudest directly in front of the speaker's facing direction (`1.0x`), tapering to `0.56x–1.0x` to the sides and `0.32x–0.56x` behind the horn.
- **Wall Occlusion & Diffraction**: Solid walls attenuate sound depending on material (e.g., stone/concrete/iron `0.38x`, glass `0.48x`, wool `0.54x`, wood `0.62x`, fences/bars/leaves `0.92x`), while nearby doorways/openings allow partial sound diffraction around corners (`0.68x` bypass factor, minimum occlusion `0.08x`).
- **PA Horn DSP**: Applies a band-limited PA horn filter (`310 Hz` high-pass, `3,600 Hz` low-pass scaled by signal quality).
- **Acoustic Feedback (Howling)**: Placing a live microphone connected to the same [Sound Mixer](/items/sound_mixer) within **8.5 blocks** in front of a loud active PA speaker can trigger escalating acoustic feedback howling. Keep microphones outside the speaker's horn lobe or behind walls.

## Related Pages

- [Indoor PA Speaker](/items/pa_speaker)
- [Broadcast Line Breaker](/items/line_breaker)
- [Audio & Sound](/guides/audio)
- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [Sound Mixer](/items/sound_mixer)
- [Broadcast Computer](/items/computer)
