# News Anchor Teleprompter

<ItemCard id="teleprompter" />

## Overview & How to Use

The **News Anchor Teleprompter** mounts an open-back 45° beamsplitter glass hood at eye height so a news anchor can read live scripts directly in front of a [Studio Camera](/items/camera) without blocking the shot.

- **Open Script Editor**: **Right-click** with an empty hand.
- **Quick Play / Step**: **Shift + Right-click** with an empty hand (when powered):
  - In **AUTO** mode: Toggles **Play / Pause**.
  - In **MANUAL** mode: Advances down **1 line**.
- **Remote Stepping Keybinds**: With no GUI open, press **`PageUp`** (`Teleprompter Step Up`) or **`PageDown`** (`Teleprompter Step Down`) while looking at a teleprompter or standing near a powered one (within **8 blocks** horizontally, **±3 blocks** vertically, and **≤ 10 blocks** total distance).
- **Camera Shoot-Through**: Place a [Studio Camera](/items/camera) directly behind the teleprompter—when the camera renders within `1.8` blocks of the hood center, the hood, glass, and script automatically hide for the camera pass so the shot stays unobstructed.

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| Minimum Operating Voltage | **100 V** AC |
| Maximum Safe Voltage | **350 V** AC |
| Internal Load Resistance | **1,200 Ω** |
| Light Emission | **5** when powered (`0` when unpowered) |

When unpowered (`< 100 V`), the glass displays **`NO POWER`** in red and playback/stepping actions are blocked.

## GUI Controls (`News Anchor Teleprompter`)

- **Script Editor Box**: Multi-line editor supporting up to **16,384** characters. Header shows `LINE X/Y` or `No Electrical Power (<100V)`.
- **Row 1 — Playback & Stepping**:
  - **`Mode: AUTO` / `Mode: MANUAL`**: Switches between smooth auto-scroll and manual line-by-line stepping.
  - **`▶ Play` / `❚❚ Pause`**: Starts or pauses auto-scrolling (disabled in `MANUAL` mode).
  - **`▲` / `▼`**: Steps scroll position up or down by **1 line**.
  - **`↺ Top`**: Resets scroll position to line 1 and pauses playback.
- **Row 2 — Formatting & Import**:
  - **`Speed: 1`–`10`**: Cycles auto-scroll speed (default `3`; advances `0.014 × speed` lines per server tick).
  - **`Size: Small` / `Med` / `Large`**: Wraps lines at **26** (`Small`), **20** (`Med`), or **16** (`Large`) character units (CJK/wide characters count as `2` units).
  - **`Mirror: ON/OFF`**: Horizontally flips the rendered script text on the beamsplitter glass.
  - **`Import .txt`**: Opens a native file dialog to load a `.txt` script (auto-detects UTF-8 BOM, UTF-16 LE/BE, UTF-8, and MS949).
- **Row 3**: **`Apply`** (saves & closes) and **`Close`**.

## Technical Specs & Mechanics

- **Blockstate**: `FACING` (faces toward the anchor / opposite placement look direction) and `POWERED`.
- **Auto-Stop at End**: In `AUTO` mode, playback automatically stops when reaching the last wrapped line.

## Related Pages

- [Graphics, CG & Signage Guide](/guides/graphics)
- [Studio Camera](/items/camera)
- [Controls & HUD](/reference/controls)
- [Power & Electrical Specs](/getting-started/power)
