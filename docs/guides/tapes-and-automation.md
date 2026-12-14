# Tapes & 24-Hour Automation

Record live broadcasts or camera footage onto tapes, burn media files from your PC, and run an automated 24-hour station schedule.

<WiringDiagram id="tapes-automation" />

## 3 Ways to Make a Recorded Tape

A **[Recorded Tape](/items/recorded_tape)** has no crafting recipe—start with a **[Blank Tape](/items/blank_tape)** (crafted in pairs) and record onto it in one of three ways:

1. **Burn PC Media ([Tape Workbench](/items/tape_workbench))** — Drop `.mp4`, `.mp3`, `.wav`, `.ogg`, `.gif`, `.png`, or `.jpg` files into your Minecraft `broadcast_media/` folder (click **Folder** in the Workbench to open it). If FFmpeg is installed on your PC, unsupported video formats convert automatically. Pick a file, set a title, and click **Record Tape**.
2. **Record Live TV or Studio Feeds ([VCR Deck](/items/vcr))** — Insert a Blank Tape, make sure your connected **[CRT TV](/items/tv)** (on any channel except Channel 14) or cable input is active, then right-click with an empty hand to start/stop recording (up to **5 minutes** for live camera feeds).
3. **Record on Location ([Studio Camera](/items/camera))** — Right-click a Studio Camera with a Blank Tape, open the viewfinder, and press **`C`** to record up to **2 minutes**. `Shift + Right-click` with an empty hand to eject.

## Tape Deck vs. VCR Deck

| Feature | [VCR Deck](/items/vcr) | [Tape Deck](/items/mc_player) |
| :--- | :--- | :--- |
| **Role** | Home TV recording & single-tape playback | Studio 6-slot playback & 24h automation |
| **Power** | Powered by connected TV or studio device | **100–350V AC** |
| **Tape Slots** | 1 slot (Blank or Recorded) | 6 slots (Recorded Tapes only) |
| **Playback** | Outputs to TV **Channel 14** or wired cable | Continuous playback with **Repeat One**, **Play Next**, **Shuffle**, or **Freeze Frame** modes |

## 24-Hour Automation ([Broadcast Computer](/items/computer))

The **Broadcast Computer** (`100–350V AC`) manages up to **10 input lines (`LINE 1–10`)** and switches between them automatically across Minecraft's 20-minute day cycle (**1 in-game hour = 50 real-world seconds**).

- **Wiring**: Connect **[Tape Decks](/items/mc_player)**, Cameras, Mixers, Microphones, or **[Auto Tickers](/items/auto_ticker)** to `LINE 1–10`, and wire the Computer's **OUTPUT** to your **[Broadcast Transmitter](/items/transmitter)** or **[Cable TV Modulator](/items/cable_broadcaster)**.
- **Chunk Loading**: While powered, the Computer automatically keeps its own chunk and all connected `LINE 1–10` studio chunks loaded.
- **Scheduling**: Add up to **48 time slots** (`HH:MM` start/end, `L1–L10` or `Off-Air`, Tape Slot `T1–T6`, and `Auto`/`Manual` tape start). Ranges crossing midnight work cleanly, and equal start/end times (`00:00 ~ 00:00`) run 24 hours.
- **Studio Tools**: Enable **Duck:ON** to automatically lower Tape Deck music to `25%` when live mic/mixer audio plays, or toggle downstream **[Broadcast Line Breakers](/items/line_breaker)** with **PA:ON / PA:CUT**.

## Related

- [Tape Workbench](/items/tape_workbench) · [Blank Tape](/items/blank_tape) · [Recorded Tape](/items/recorded_tape)
- [Tape Deck](/items/mc_player) · [VCR Deck](/items/vcr) · [Broadcast Computer](/items/computer)
- [Video Production](/guides/video-production) · [Audio & Sound](/guides/audio)
