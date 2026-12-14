# Indoor PA System

The **Indoor PA (Public Address) System** plays live voice announcements, background music, sound effects, and FM radio audio across hallways and rooms using [Indoor PA Speakers](/items/pa_speaker) and [Broadcast Line Breakers](/items/line_breaker).

<WiringDiagram id="pa-system" />

## Cable-Powered Wiring

- **No AC Wires Needed**: [Indoor PA Speakers](/items/pa_speaker) have no power terminals—each speaker is powered directly over the connected audio cable.
- **Daisy-Chain & Branch**: Wire from an audio source into your first speaker, then chain from speaker to speaker (`PA Speaker → PA Speaker`), or split runs with [Cable Connectors](/items/cable_connector) and [Broadcast Line Breakers](/items/line_breaker).
- **CATV Amplifier Note**: [CATV Signal Amplifiers](/items/cable_amplifier) are strictly for Cable TV lines and cannot connect to microphones or PA speakers. Always wire PA speakers from your [Sound Mixer](/items/sound_mixer) or audio source.

## Supported Audio Sources

- **Live Voice & Mixing**: [Desk Microphone](/items/desk_mic), [Ceiling Microphone](/items/ceiling_mic), or [Sound Mixer](/items/sound_mixer) (connecting directly from a Sound Mixer supports live microphones and auto-ducking even without a media track playing).
- **Music & Announcements**: [Tape Deck](/items/mc_player), [Studio Sound Effects Pad](/items/sound_pad), [Broadcast Computer](/items/computer), or [VCR Deck](/items/vcr).
- **Radio Relay**: [Broadcast Receiver](/items/broadcast_receiver) or [FM Radio](/items/radio) (if the FM Radio has weak reception or interference, static noise plays through the speakers too).

## Volume, Zone Control & Placement Tips

- **Adjust Volume Taps**: Right-click any [Indoor PA Speaker](/items/pa_speaker) with an empty hand to cycle its volume (`Mute`, `20%`, `40%`, `60%`, `80%`, `100%`). **Shift + Right-click** to inspect connection state, volume, and downstream speaker count.
- **Mute Whole Zones**: Place a [Broadcast Line Breaker](/items/line_breaker) ahead of a floor or hallway chain to cut that zone manually by right-clicking, or remotely from a connected [Broadcast Computer](/items/computer) (`PA:ON` / `PA:CUT`).
- **Direction & Walls**: Speakers project loudest straight ahead (`~14` blocks at `20%` up to `~36` blocks at `100%`). Solid stone, concrete, and iron walls muffle sound heavily, while open doorways let sound carry around corners.
- **Prevent Feedback Howling**: Keep live microphones wired to the same [Sound Mixer](/items/sound_mixer) at least ~8.5 blocks away from active PA speakers, or place them behind a wall or outside the speaker's front direction.

## Related

- [Indoor PA Speaker](/items/pa_speaker)
- [Broadcast Line Breaker](/items/line_breaker)
- [Sound Mixer](/items/sound_mixer)
- [Audio & Sound](/guides/audio)
- [Cables, Connectors & Tools](/guides/cables-and-tools)
