# Recorded Tape

<ItemCard id="recorded_tape" />

## Overview & How to Use

The **Recorded Tape** stores recorded broadcast feeds, camera footage, or external media files for playback on studio and home equipment.

> [!IMPORTANT]
> **No Crafting Recipe:** The Recorded Tape cannot be crafted directly at a Crafting Table (`hasRecipe: false`). You must create one from a **[Blank Tape](/items/blank_tape)** using one of the three methods below.

### How to Obtain
- **[Tape Workbench](/items/tape_workbench)**: Burn external `.mp4`, `.bvid`, `.gif`, `.png`, `.jpg`/`.jpeg`, `.wav`, `.mp3`, or `.ogg` files from `broadcast_media/`. Displayed with prefix `[Broadcast Tape] <Title>`.
- **[VCR Deck](/items/vcr)**: Record a live **[CRT TV](/items/tv)** channel (except CH 14) or a wired cable input onto an inserted Blank Tape. Displayed with prefix `[VCR Recording] <Title>`.
- **[Studio Camera](/items/camera)**: Load a Blank Tape into a Studio Camera, enter the viewfinder, and press **`C`** to record a `.bvid` clip. Displayed with prefix `[Broadcast Tape] <Title>`.

### Where to Use It
- **[Tape Deck](/items/mc_player)**: Right-click to load into one of 6 cassette slots for manual or **[Broadcast Computer](/items/computer)**-scheduled playback.
- **[VCR Deck](/items/vcr)**: Right-click to insert and play back directly on a connected TV (Channel 14) or wired output.
- **[Studio Sound Effects Pad](/items/sound_pad)**: Load into one of the 4 Custom MC Tape SFX Slots (`MC1`–`MC4`) to trigger custom sound effects from its media file.
- **[Tape Workbench](/items/tape_workbench)**: Can be placed back into the input slot to overwrite it with a different media file.

## Technical Specs & Mechanics

- **Max Stack Size**: `1` (unstackable; stores per-item NBT custom data).
- **Source Types**:
  - `FILE` — Burned on the Tape Workbench.
  - `CAMERA` — Recorded inside a Studio Camera (`HasCameraFootage: true`).
  - `VCR_AIR` — Recorded on a VCR Deck.
- **Timeline Segments (`TapeSegment`)**:
  - Single-file burns contain 1 segment; VCR recordings store up to **256 segments** capturing media file paths, media start offsets, camera positions, station name, top/bottom ticker text & style, OSD clock/LIVE flags, signal level (`1–4`) & quality, and in-game day time (`RecDayTime` / `RecEndDayTime`).
- **Tooltip Info**: Displays the program title, station/channel, ticker text, media filename, duration (`MM:SS` or `H:MM:SS`), or a multi-scene timeline summary (first 4 scenes + remaining count).

## Related Pages

- [Tapes & 24h Automation](/guides/tapes-and-automation)
- [Blank Tape](/items/blank_tape)
- [Tape Workbench](/items/tape_workbench)
- [Tape Deck](/items/mc_player)
- [VCR Deck](/items/vcr)
- [Studio Sound Effects Pad](/items/sound_pad)
