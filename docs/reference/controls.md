# Controls, Keybinds & HUD Overlays

## Registered Keybinds

All keybinds can be customized in Minecraft's **Options → Controls → Key Binds** under the **Broadcast Station** category (`key.categories.broadcaststation`):

| Keybind | Default Key | Target Gear | Action |
| --- | --- | --- | --- |
| Earpiece Channel | `K` | [Field Reporter Earpiece](/items/reporter_earpiece) (worn in Head slot) | Cycle receiving TV channel |
| Earpiece Mute | `J` | [Field Reporter Earpiece](/items/reporter_earpiece) (worn in Head slot) | Toggle earpiece audio mute |
| Bodypack Mic Mute | `M` | [Wearable Bodypack Wireless Mic](/items/bodypack_mic) (worn in Chest slot) | Toggle live chest mic mute |
| Teleprompter Step Up | `Page Up` | Aimed-at or nearest powered [News Anchor Teleprompter](/items/teleprompter) (within 8 blocks horizontally / ±3 vertically / 10 blocks total) | Scroll script one line up |
| Teleprompter Step Down | `Page Down` | Aimed-at or nearest powered [News Anchor Teleprompter](/items/teleprompter) (within 8 blocks horizontally / ±3 vertically / 10 blocks total) | Scroll script one line down |

## Camera Viewfinder Controls

When viewing through a [Studio Camera](/items/camera) or [Handheld Wireless Camera](/items/wireless_camera) viewfinder:

| Input | Action |
| --- | --- |
| **Mouse Move** | Pan & tilt camera (`±80°` pitch clamp on mounted studio cameras) |
| **Mouse Scroll** | Zoom in / out (`0.12x`–`1.0x` FOV modifier) |
| **`X`** | Toggle camera angle lock (locks/unlocks pan & tilt) |
| **`C`** | Start / stop recording to inserted [Blank Tape](/items/blank_tape) *(Studio Camera only)* |
| **`Shift`** | Exit viewfinder |

## Switcher Remote Controls

While holding a paired [Switcher Remote](/items/switcher_remote) in your main hand or offhand:

- **Keys `1`–`8`** (number row or numpad): Switch PGM (or PVW/cut depending on `Shift` modifier) to input channel 1–8 without changing your selected hotbar slot.
- **HUD**: Displays a bottom-center overlay above the hotbar showing **LIVE ON AIR / STANDBY**, active channel name, and channels `1`–`8`.

## HUD Overlays

1. **Viewfinder Overlay** (`ViewfinderOverlay`): Renders a 4:3 broadcast CRT mask with scanlines, corner framing brackets (red while recording), and tally indicator when holding a Handheld Wireless Camera.
2. **Earpiece & Bodypack HUD** (`EarpieceHudOverlay`): Top-right IFB status card showing `IFB CH XX`, signal bars, station name, `● LIVE` / audio indicator, and live ticker cue text while wearing the earpiece/bodypack.
3. **RF Field Meter HUD** (`RfMeterHudOverlay`): Right-side spectrum analyzer showing VHF TV CH 1–13 signal bars, active band (`TV`, `FM`, or `TV+FM`), battery percentage, top 4 detected stations, and directional arrow (`↑ ↗ → ...`) to the target transmitter.
4. **Cable Terminal Overlay** (`CableTerminalOverlay`): Highlights valid input/output cable terminals when holding cables or the [Cable Cutter](/items/cable_cutter).
