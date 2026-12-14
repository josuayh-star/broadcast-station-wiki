# Blank Tape

<ItemCard id="blank_tape" />

## Overview & How to Use

The **Blank Tape** is the unrecorded cassette medium used to capture in-game broadcasts, camera footage, or external media files. Crafting produces **2 Blank Tapes** per recipe, and up to 16 Blank Tapes can stack together.

There are three ways to record onto a Blank Tape:

1. **Burn External Media on the [Tape Workbench](/items/tape_workbench)**:
   - Place a Blank Tape in the left input slot, pick a media file from `broadcast_media/`, and click **Record Tape** to convert it into a **[Recorded Tape](/items/recorded_tape)**.
2. **Record Live Broadcasts with a [VCR Deck](/items/vcr)**:
   - Right-click a VCR Deck while holding a Blank Tape to insert it.
   - Right-click the VCR Deck with an empty hand to start/stop recording the connected TV's channel (except Channel 14) or a wired cable input.
   - `Shift + Right-click` with an empty hand to eject the finished **Recorded Tape**.
3. **Record Directly in a [Studio Camera](/items/camera)**:
   - Right-click a Studio Camera while holding a Blank Tape to load it.
   - Right-click with an empty hand to open the viewfinder, then press **`C`** to start and stop recording (`640×480`, `15 FPS`, up to 120 seconds / 1,200 frames).
   - `Shift + Right-click` the camera with an empty hand to eject the finished **Recorded Tape**.

> [!NOTE]
> Blank Tapes without a media path cannot be inserted into a **[Tape Deck](/items/mc_player)**. Record or burn them first.

## Technical Specs & Mechanics

- **Max Stack Size**: `16`
- **Item Type**: `BroadcastTapeItem` (`isBlank = true`)
- **Camera Recording Limits**: `640×480` resolution, `15 FPS`, maximum `1,200 frames` (120 seconds), saved as `camera_rec_MMdd_HHmmss.bvid` in `broadcast_media/`.
- **VCR Recording Limits**: Up to `256` timeline segments (`MAX_SEGMENTS`); live camera capture saves at `15 FPS` up to `4,500 frames` (5 minutes) as `vcr_rec_<x>_<y>_<z>_<MMdd_HHmmss>.bvid` plus optional 48 kHz mono `.wav` audio (up to 5 minutes).

## Related Pages

- [Tapes & 24h Automation](/guides/tapes-and-automation)
- [Recorded Tape](/items/recorded_tape)
- [Tape Workbench](/items/tape_workbench)
- [VCR Deck](/items/vcr)
- [Studio Camera](/items/camera)
