# Installation & Requirements

Broadcast Station is a NeoForge mod for **Minecraft 1.21.1** built around Create and Create: Electro Energetics.

## Required Mods

| Mod | Version / Requirement | Purpose |
| --- | --- | --- |
| Minecraft | `1.21.1` | Base game |
| NeoForge | `>= 21.1.247` | Mod loader |
| **Create** | Required (`1.21.1`) | Mechanical/industrial progression & Ponder integration |
| **Create: Electro Energetics** | Required (`1.21.1`) | AC electrical power simulation (80V–35,000V) |

## Optional Integrations

- **Simple Voice Chat**: When installed, Broadcast Station registers a Voice Chat plugin (`BroadcastVoicechatPlugin`) so players speaking into Desk Mics, Ceiling Mics, Wireless Mics, and Bodypack Mics are transmitted live to TVs, FM Radios, PA Speakers, and Field Reporter Earpieces. Without Simple Voice Chat, video, tapes, MP3/MP4 media, ambient block/step sound relay, and studio sound effects still function.
- **Vista** (and **Moonlight Lib**): When installed, live studio and wireless camera feeds render through `VistaCameraBridge` at **640×480 (480p)** with Sodium/Iris support.
- **Ponder**: Broadcast Station includes 8 Ponder storyboards accessible in-game via the Ponder index.

## Custom Media Folder (`broadcast_media`)

To play your own videos or music on [Recorded Tapes](/items/recorded_tape) using the [Tape Workbench](/items/tape_workbench):

1. Launch Minecraft once with the mod installed; it creates a `broadcast_media/` directory inside your Minecraft instance folder.
2. Place `.mp4` or `.mp3` files into `broadcast_media/`.
3. Open the [Tape Workbench](/items/tape_workbench) GUI to burn a media file onto a [Blank Tape](/items/blank_tape).

## Next Steps

- [Your First Broadcast](/getting-started/first-broadcast) — Build a working camera-to-TV broadcast chain.
- [Power & Electrical Specs](/getting-started/power) — Understand voltage ranges, standby loads, and overvoltage safety.
