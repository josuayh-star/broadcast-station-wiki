# Studio Camera

<ItemCard id="camera" />

## Overview & How to Use

The **Studio Camera** captures a live 3D video feed from its lens for live broadcasting via [Video Switcher](/items/video_switcher), [Broadcast Computer](/items/computer), [Broadcast Field Transmitter](/items/field_transmitter), or directly to a [Broadcast Transmitter](/items/transmitter), and can also record footage directly onto a tape.

- **Placement**: Faces the horizontal direction you are looking when placed so the lens points at your subject.
- **Enter Viewfinder**: **Right-click** with an empty hand (requires **≥ 100 V** AC power or Creative mode).
- **Load / Eject Tape**: **Right-click** with a [Blank Tape](/items/blank_tape) or [Recorded Tape](/items/recorded_tape) to load it; **Shift + Right-click** with an empty hand to eject the loaded tape.
- **Rotate 90°**: With no tape loaded and angle unlocked, **Shift + Right-click** with an empty hand rotates the camera 90° clockwise.
- **Signal Wiring**: Connect the camera's output using [Standard Cable](/items/broadcast_cable) (or [Coaxial Cable](/items/coaxial_cable)) to downstream studio equipment.

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| Minimum Operating Voltage | **100 V** AC |
| Normal Operating Range | **120 V – 300 V** AC (nominal **220 V**) |
| Maximum Safe Voltage | **350 V** AC |
| Internal Load Resistance | **1,000 Ω** |

Exceeding **350 V** causes thermal buildup and can destroy the camera (triggering the **Technical Difficulties** advancement if live). Attempting to open the viewfinder without sufficient power triggers the **Is It Plugged In?** advancement.

## Viewfinder & GUI Controls

### Live Viewfinder Controls

| Input | Action |
| --- | --- |
| **Mouse** | Pan yaw (`0°–359°`) and tilt pitch (**-80° to +80°**) |
| **Scroll Wheel** | Zoom (`1.0x` to ~`8.3x`, zoom factor `1.0` down to `0.12` in `0.08` steps; FOV `70°` down to `8.4°`) |
| **`X` Key** | Lock or unlock camera angle (locked cameras cannot be rotated by Shift + Right-click) |
| **`C` Key** | Start / stop recording to the loaded tape (`CAMERA` genre `.bvid` clip) |
| **`Shift`** | Exit Viewfinder and sync final yaw, pitch, zoom, and lock state to the server |

While in the Viewfinder, a 4:3 CRT monitor overlay displays rule-of-thirds guides, crosshair, tally/recording status (`● STBY`, `□ NO TAPE`, or `REC MM:SS`), zoom level, yaw/pitch angles, and lock status.

> [!NOTE]
> `Studio Camera` also defines a `CameraScreen` GUI (`LINE 1`–`LINE 4` channel buttons, **🎥 Viewfinder**, and **🔄 Rotate Camera**), though in current gameplay right-clicking the camera block enters the Viewfinder directly.

## Technical Specs & Mechanics

- **Feed Resolution**: `480 × 360` (4:3 aspect ratio). Uses **Vista** if loaded, otherwise a standalone OpenGL FBO renderer (skipped if an Iris/Oculus shader pack is active without Vista).
- **Lens Position**: `0.95` blocks forward along the lens barrel from pivot `(x + 0.5, y + 1.45, z + 0.5)`.
- **Tally Lamp**: Top tally light shows **Red** (`2`) when live on air, **Green** (`1`) when powered and connected to a standby studio chain, or **Dark Gray/Off** (`0`) when offline.
- **Chroma Key Backdrop Detection**: When keyed in a [Video Switcher](/items/video_switcher), casts a 5×3 ray grid (`2–24` blocks ahead) to automatically detect [Studio Chroma Key Screen](/items/chroma_key_screen) Green vs Blue.
- **Channels (`MAX_CHANNEL`)**: `1`–`4` (`LINE 1`–`LINE 4`, default `1`).
- **Advancements**: Violently shaking the camera angle in the Viewfinder (`≥ 500°` or `≥ 300°` over 15+ updates within 40 ticks) unlocks **Motion Sickness Worthy of an Action Movie**. Pointing a camera at a TV showing its own feed unlocks **my TV TV TV TV TV TV like me**.

## Related Pages

- [Video Production Guide](/guides/video-production)
- [Video Switcher](/items/video_switcher)
- [Studio Chroma Key Screen](/items/chroma_key_screen)
- [News Anchor Teleprompter](/items/teleprompter)
- [Power & Electrical Specs](/getting-started/power)
