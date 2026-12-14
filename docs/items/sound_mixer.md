# Sound Mixer

<ItemCard id="sound_mixer" />

## Overview & How to Use

The **Sound Mixer** is an 8-channel broadcast mixing console that combines microphones, sound effects pads, wireless receivers, and playback decks into a single balanced Master bus (`0%–200%` faders per channel and master).

1. **Place the console:** Placing a Sound Mixer grants the *"Pump This Party"* advancement. You can rotate it in-place with a **Create Wrench** without breaking connected cables or losing settings.
2. **Connect up to 8 audio inputs (`C1`–`C8`):** Wire [Standard Cable](/items/broadcast_cable) (or [Coaxial Cable](/items/coaxial_cable)) from any valid audio source:
   - [Desk Microphone](/items/desk_mic), [Ceiling Microphone](/items/ceiling_mic), [Handheld Wireless Microphone](/items/wireless_mic)
   - [Studio Sound Effects Pad](/items/sound_pad)
   - [Broadcast Receiver](/items/broadcast_receiver) (Audio OUT port)
   - [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), [Broadcast Computer](/items/computer)
   - Another **Sound Mixer** (sub-mixing), or connectors ([Cable Connector](/items/cable_connector), [2-Channel](/items/multi_connector_2) / [4-Channel Cable Connector](/items/multi_connector_4))
   - Attempting to connect a video-only device such as a Studio Camera displays `"Sound Mixer inputs only accept microphones."`
3. **Connect the Master Output:** Wire the Sound Mixer's output to a [Video Switcher](/items/video_switcher) (dedicated Audio input), [Broadcast Computer](/items/computer), [Broadcast Transmitter](/items/transmitter), [VCR Deck](/items/vcr), [Cable TV Modulator](/items/cable_broadcaster), or [Indoor PA Speaker](/items/pa_speaker).
4. **Interact in world:**
   - **Right-click (empty hand):** Open the Sound Mixer console GUI.
   - **Shift + Right-click (empty hand):** Quick-toggle **Master Mute**.
   - **Shears:** Cut connected cables.

## GUI Controls

| Control | Function |
| --- | --- |
| **Channel Header (`C1`–`C8`)** | Click to select the channel and edit its custom name; hover to view the connected device name and label. |
| **Channel Faders (`C1`–`C8`)** | Drag vertically (`0%`–`200%`, gold tick at `100%`), scroll mouse wheel (`±5%`), or **Right-click** the fader track to reset to `100%`. |
| **Channel Mute (`ON` / `MUTE`)** | Toggles mute for that individual channel (`0` peak when muted). |
| **Master Strip (`MST`)** | `0%`–`200%` Master volume fader (drag, scroll `±5%`, Right-click reset to `100%`), stereo `L / R` 14-segment VU meters, and Master `ON` / `MUTE` button. |
| **Channel Naming Box + Save** | Enter up to **32 characters** for the selected channel and click **Save** (or press `Enter` / `Esc`). |
| **Status Indicators** | Top-right badge shows `LIVE ON AIR` / `STANDBY`; bottom-right shows `OUT OK` (output wired) or `NO OUT`. |
| **14-Segment VU Meters** | Real-time level meters per channel and Master `L / R` (Green `0–8`, Yellow `9–11`, Red `12–13`) plus tally dot (Red = Muted, Green = Peak > 5, Amber = Linked, Dark = Unlinked). |

## Technical Specs & Mechanics

- **Power Requirement:** None (no Electro Energetics terminals).
- **Input Capacity:** `8` channels (`MAX_INPUTS = 8`), default volume `100%`, max `200%`.
- **Effective Gain Formula:** Per active channel, `gain = (channelVolume / 100) × (masterVolume / 100) × signalQuality`, summed across channels sharing a mic source and capped at **`2.5×` (`250%`)**.
- **Voicechat & Audio Sync:** Updates cached thread-safe mic gains every server tick for [Simple Voice Chat](/guides/audio) packet mixing, [Ambient Sound Relay](/guides/audio), and [Stage Audio-Sync Lighting](/guides/studio-lighting) (`DeviceRegistry.getLiveAudioEnergy`).
- **Acoustic Feedback:** If an active PA speaker (`≤ 8.5` blocks), CRT TV (`≤ 6.5` blocks), or FM Radio (`≤ 5.5` blocks) feeds back into a live microphone routed to the same mixer with loop gain `≥ 1.0`, resonant feedback howling occurs until gain is lowered or devices are separated.

## Related Pages

- [Audio & Sound Guide](/guides/audio)
- [Desk Microphone](/items/desk_mic) · [Ceiling Microphone](/items/ceiling_mic)
- [Studio Sound Effects Pad](/items/sound_pad)
- [Video Switcher](/items/video_switcher) · [Indoor PA Speaker](/items/pa_speaker)
