# Tape Deck

<ItemCard id="mc_player" />

## Overview & How to Use

The **Tape Deck** is a 6-slot studio cassette player designed for continuous playback and 24-hour automation.

1. Connect **100–350 V** AC power to the Tape Deck's electrical terminals.
2. Wire the Tape Deck's **OUTPUT** terminal with **[Standard Cable](/items/broadcast_cable)** or **[Coaxial Cable](/items/coaxial_cable)** to a **[Broadcast Computer](/items/computer)** (`LINE 1–10`), **[Video Switcher](/items/video_switcher)**, **[Broadcast Transmitter](/items/transmitter)**, **[Sound Mixer](/items/sound_mixer)**, or **[CRT TV](/items/tv)**.
3. Right-click the Tape Deck while holding a **[Recorded Tape](/items/recorded_tape)** to insert it into the next open slot (up to 6 slots).
4. Right-click with an empty hand to open the **Tape Deck** console, choose a slot, select an end-of-playback mode, and press **▶ Play Broadcast**.

> [!TIP]
> When powered and loaded with a tape while stopped, the Tape Deck outputs a `STANDBY` slate showing the selected tape's title. Playing a tape containing camera footage grants nearby players (within 16 blocks) the **"Is That Me?"** advancement.

## Power & Electrical Specs

| Property | Value |
| :--- | :--- |
| **Internal Resistance** | `1000 Ω` |
| **Minimum Operating Voltage** | `100 V` |
| **Normal Operating Range** | `100 V – 350 V` (120–300 V nominal) |
| **Maximum Safe Voltage** | `350 V` (exceeding causes overheating and thermal failure) |
| **Low-Power Grace Period** | `60 ticks` (3 seconds) before active playback stops below `100 V` |

## GUI Controls

| Control | Function |
| :--- | :--- |
| **Header Status** | Displays playback state (`▶ Playing` / `■ Stopped`) and live terminal voltage (`V`). |
| **Slot Rows (`#1`–`#6`)** | Shows each slot's tape title or `#N (Empty)`. |
| **Select / ● Selected / ● ON-AIR** | Selects slot `#1`–`#6`. Switching slots while playing immediately starts the newly selected tape from the beginning. |
| **Eject** | Removes the tape from that slot into your inventory (or drops it if full). Stops playback if ejecting the active slot. |
| **▶ Play Broadcast / ■ Stop Broadcast** | Toggles playback on/off. If the selected slot is empty, automatically selects the first occupied slot. |
| **End-of-Playback Mode** | Cycles through 4 modes:<br>• **End: Repeat One** (default) — Loops the current tape.<br>• **End: Play Next** — Advances to the next occupied slot (`1 → 6`, wrapping around).<br>• **End: Shuffle** — Picks another occupied slot at random.<br>• **End: Freeze Frame** — Holds on the final frame at the end of the tape. |

## Technical Specs & Mechanics

- **Tape Capacity**: `6` slots (`TAPE_SLOTS = 6`). Blank Tapes without a media path are rejected.
- **Default Channel ID**: `2` (internal metadata field `Channel = 2`, `MAX_CHANNEL = 16`).
- **Static Images**: `.png`, `.jpg`, and `.jpeg` tapes have duration `0` and remain displayed indefinitely until stopped or changed.
- **Wall-Clock Drift Sync**: Server playback tracking compensates for server TPS drift against wall-clock time so audio and video stay synchronized.
- **Remote Automation**: When wired to a **[Broadcast Computer](/items/computer)**, the Computer can remotely start/stop playback, switch between slots `T1`–`T6` (`Auto` mode), or cycle to the next loaded tape via the **Music** button.
- **Breaking Behavior**: Drops all loaded tapes and disconnects all downstream broadcast cables.

## Related Pages

- [Tapes & 24h Automation](/guides/tapes-and-automation)
- [Recorded Tape](/items/recorded_tape)
- [Broadcast Computer](/items/computer)
- [VCR Deck](/items/vcr)
- [Video Switcher](/items/video_switcher)
