# Tape Workbench

<ItemCard id="tape_workbench" />

## Overview & How to Use

The **Tape Workbench** burns external video, audio, and image files from your local `broadcast_media` folder onto a **[Blank Tape](/items/blank_tape)** to produce a **[Recorded Tape](/items/recorded_tape)** (`SourceType: FILE`).

1. Right-click the Tape Workbench with an empty hand to open its GUI.
2. Click **Folder** to open the `broadcast_media` directory inside your Minecraft game directory, and place your media files inside it.
3. Insert a **Blank Tape** (or an existing **Recorded Tape** to overwrite it) into the left **Blank Tape** slot.
4. Click **`◀`** / **`▶`** to cycle through detected files—or type the exact filename into the **File** field—and optionally edit the **Title**.
5. Make sure the right **Finished Tape** slot is empty, then click **Record Tape**.

> [!TIP]
> Burning a tape on the Tape Workbench grants the **"Where Did You Get This?"** advancement and requires no electrical power.

## GUI Controls

| Control | Function |
| :--- | :--- |
| **Blank Tape** (Left Slot) | Input slot accepting any tape item (`Blank Tape` or `Recorded Tape`). Consumes 1 item per burn. |
| **Finished Tape** (Right Slot) | Output slot where the newly burned **Recorded Tape** appears. Must be empty before burning. |
| **Title** (`Broadcast Title`) | Sets the tape's program title (max 48 characters in UI, up to 64 characters server-side). Auto-fills from the filename (without extension) when cycling files; defaults to the filename if left blank. |
| **File** (`File Name`) | Filename inside `broadcast_media/` (max 128 characters in UI, up to 256 server-side). Directory paths are stripped to the base filename for safety. |
| **`◀` / `▶`** | Refreshes `broadcast_media/` and cycles through supported media files alphabetically. |
| **Folder** | Opens the `broadcast_media` directory in your OS file manager. |
| **Record Tape** | Encodes the metadata onto 1 input tape and places the resulting **Recorded Tape** in the output slot. |

## Technical Specs & Mechanics

- **Power Requirement**: None (mechanical workbench block; does not connect to electrical wires).
- **Media Directory**: `<gameDir>/broadcast_media`
- **Supported Extensions** (scanned in UI): `.mp4`, `.bvid`, `.gif`, `.png`, `.jpg`, `.jpeg`, `.wav`, `.mp3`, `.ogg`
- **FFmpeg Auto-Transcoding**: When `ffmpeg` is available on `PATH`, WinGet (`%LOCALAPPDATA%\Microsoft\WinGet\Links` or `Packages`), `C:\Program Files\ffmpeg\bin\ffmpeg.exe`, or `C:\ffmpeg\bin\ffmpeg.exe`, Broadcast Station automatically transcodes non-H.264 `.mp4`, `.webm`, `.mkv`, and `.avi` files into `<name>_converted.mp4` (`libx264` `yuv420p` + AAC `128k`) and `<name>_converted.wav` (`48 kHz` stereo PCM).
- **Playback Libraries**: `.mp4` video is decoded in pure Java via **JCodec** (H.264/AVC, scaled to max `640×480` 4:3); `.mp3` audio via **JLayer**; `.ogg` via LWJGL **STB Vorbis**; `.mp4` AAC audio via **JAAD** (or a companion `.wav`).
- **Breaking Behavior**: Drops items left in both the input and output slots.

## Related Pages

- [Tapes & 24h Automation](/guides/tapes-and-automation)
- [Blank Tape](/items/blank_tape)
- [Recorded Tape](/items/recorded_tape)
- [Tape Deck](/items/mc_player)
- [VCR Deck](/items/vcr)
