# Studio Chroma Key Screen

<ItemCard id="chroma_key_screen" />

## Overview & How to Use

The **Studio Chroma Key Screen** is a matte studio backdrop block designed for real-time green-screen and blue-screen compositing through a [Video Switcher](/items/video_switcher).

- **Smart Placement**: Placing a screen block against or next to an existing Chroma Key Screen automatically copies its current color mode (Green or Blue).
- **Toggle Color (Green ↔ Blue)**: **Shift + Right-click** any block in a wall with an empty hand to switch the entire connected backdrop (up to **2,048** connected blocks, including diagonals) between **Studio Chroma Green (`#0CA422`)** and **Studio Chroma Blue (`#0A20A8`)**.
- **Live Compositing**: Point a [Studio Camera](/items/camera) (or [Handheld Wireless Camera](/items/wireless_camera)) at the backdrop, route it into a [Video Switcher](/items/video_switcher), assign a [Tape Deck](/items/mc_player) channel as the background, and enable Chroma Key on the camera channel.

## Power & Electrical Specs

The **Studio Chroma Key Screen** is a passive building block and **requires no power or cables**.

## Technical Specs & Mechanics

- **Blockstate**: `BLUE` (`false` = Chroma Green `#0CA422`, `true` = Chroma Blue `#0A20A8`).
- **Flood-Fill Limit**: Toggling searches 26-connected neighbors (`dx, dy, dz ∈ [-1, 1]`) up to `MAX_CONNECTED_BLOCKS = 2048`.
- **Automatic Key Color Detection**: During rendering, `LiveCameraFeedManager` samples a 5×3 grid of rays (`yaw ±22°`, `pitch ±14°`, depth `2–24` blocks) from the active camera lens and chooses Blue key masking if more rays hit `BLUE=true` blocks than `BLUE=false` blocks.
- **Masking Thresholds**:
  - **Green**: Keys pixels with `G ≥ 42`, `G > 2.5 × R`, `G > 2.5 × B`, and `G - max(R, B) ≥ 28` (full transparency at `diff ≥ 48`, edge spill suppression below `48`).
  - **Blue**: Keys pixels with `B ≥ 44`, `B > 2.8 × R`, `B > 2.6 × G`, and `B - max(R, G) ≥ 30` (full transparency at `diff ≥ 50`, edge spill suppression below `50`).

## Related Pages

- [Video Production Guide](/guides/video-production)
- [Video Switcher](/items/video_switcher)
- [Studio Camera](/items/camera)
- [Tape Deck](/items/mc_player)
