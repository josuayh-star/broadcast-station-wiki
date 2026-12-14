# Studio Sound Effects Pad

<ItemCard id="sound_pad" />

## Overview & How to Use

The **Studio Sound Effects Pad** is a live broadcast soundboard featuring **8 built-in studio sound effects** (triggered via buttons or number keys `1–8`) and **4 custom [Recorded Tape](/items/recorded_tape) SFX slots** (`MC1`–`MC4`).

1. **Supply Power:** Wire Electro Energetics AC power (**100–350V AC**) to the rear/side terminals.
2. **Wire to a [Sound Mixer](/items/sound_mixer):** Connect a [Standard Cable](/items/broadcast_cable) from the Sound Pad to a [Sound Mixer](/items/sound_mixer) input (or [Broadcast Computer](/items/computer)) so triggered SFX broadcast to TVs, Radios, PA Speakers, and Earpieces.
3. **Load Custom Tapes (Optional):** Right-click the Sound Pad while holding a [Recorded Tape](/items/recorded_tape) (or [Blank Tape](/items/blank_tape)) to quick-insert it into the next free slot (`MC1`–`MC4`), or place tapes directly inside the GUI.
4. **Open & Trigger:** Empty-hand Right-click opens the Sound Pad GUI.
5. **Disconnect Cables:** Right-click with **Shears** to cut connected cables.

## Power & Electrical Specs

| Electrical Property | Value |
| --- | --- |
| **Minimum Operating Voltage** | **100V AC** |
| **Maximum Safe Voltage** | **350V AC** (exceeding causes overheating & explosion) |
| **Load Resistance** | **1200 Ω** |
| **Power Consumption ($P = V^2 / R$)** | **12W** @ 120V · **40.3W** @ 220V · **48W** @ 240V |

## GUI Controls

| Control | Function |
| --- | --- |
| **Power Status Badge (Top-Right)** | Displays `● <Voltage>V` in green when powered (`≥ 100V`), or `● NO PWR` in red when unpowered. |
| **Built-in SFX Pads (`[1]`–`[8]`)** | Plays one of 8 built-in SFX locally and across the connected Sound Mixer network. Supports keyboard shortcuts **`1`–`8`**. |
| **Custom MC Tape Slots (`MC1`–`MC4`)** | Holds 1 tape per slot; click `▶ MC1`–`▶ MC4` next to the slot to play that tape's audio as a one-shot SFX. |
| **`■ STOP` Button / `Space` Key** | Immediately stops custom tape SFX playback across all connected listeners and resets the active audio level. |

### Built-in SFX List (`[1]`–`[8]`)

| Key | Button Label | Sound ID | Subtitle / Description |
| --- | --- | --- | --- |
| `1` | `Clap` | `sfx_applause` | Studio applause |
| `2` | `Laugh` | `sfx_laugh` | Audience laughter |
| `3` | `Aww` | `sfx_aww` | Audience disappointed sigh |
| `4` | `Ding` | `sfx_ding_correct` | Correct answer chime |
| `5` | `Buzz` | `sfx_buzzer_wrong` | Wrong answer buzzer |
| `6` | `Drum` | `sfx_drumroll` | Drumroll fanfare |
| `7` | `Boo` | `sfx_boo` | Crowd booing |
| `8` | `Beep` | `sfx_censor_beep` | Censor beep |

## Technical Specs & Mechanics

- **Built-in SFX Relay:** Plays locally at the Sound Pad (`0.95` volume) and relays via `AmbientMicRelay.relayDirectAudioSourceSound` through connected [Sound Mixers](/items/sound_mixer) / [Broadcast Computers](/items/computer) to active TVs, Radios, PA Speakers, and Earpieces (setting internal VU to `92` for `28` ticks).
- **Custom Tape SFX Relay:** Plays locally within a **14-block** studio monitor radius around the pad (`0.85` volume) and streams via `CustomTapeSfxPayload` to connected network receivers. Active VU is set to `95` for the media duration (clamped `30–2400` ticks, or `60` ticks fallback).
- **Dropping Contents:** Breaking the Sound Pad drops all inserted tapes and disconnects output cables.

## Related Pages

- [Audio & Sound Guide](/guides/audio)
- [Sound Mixer](/items/sound_mixer)
- [Recorded Tape](/items/recorded_tape) · [Tape Workbench](/items/tape_workbench)
- [Power & Electrical Specs](/getting-started/power)
