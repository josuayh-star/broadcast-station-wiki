# Lighting Control Console

<ItemCard id="lighting_controller" />

## Overview & How to Use

The **Lighting Control Console** is a wall-mounted DMX-style lighting desk that controls all [Studio & Stage Ceiling Lights](/items/studio_light) within a **96-block** spherical radius, either across **all groups** or targeted to a specific group (`#1–#8`).

1. **Mount on a studio or control-room wall:** Attaches facing the clicked wall face (emits subtle block light level `4` when powered).
2. **Connect AC Power:** Wire the rear wall terminals (`y = 0.3125`) to **100–350V AC**.
3. **Open the Console:** Right-click with an empty hand to open the Lighting Control GUI.
   - The console saves your last transmitted scene settings in block data.
   - If unpowered (`< 100V AC`), the GUI displays a red `No Electrical Power (<100V)` warning and transmitting is blocked until power is restored.

## Power & Electrical Specs

| Electrical Property | Value |
| --- | --- |
| **Minimum Operating Voltage** | **100V AC** |
| **Maximum Safe Voltage** | **350V AC** (exceeding causes overheating & explosion) |
| **Load Resistance** | **1500 Ω** |
| **Power Consumption ($P = V^2 / R$)** | **9.6W** @ 120V · **32.3W** @ 220V · **38.4W** @ 240V |

## GUI Controls

| Control | Options / Behavior |
| --- | --- |
| **Target Group (`Target: ALL` / `Group: #1–#8`)** | Cycles between controlling all lights in range or only fixtures assigned to group `#1`–`#8`. *(Does not auto-transmit on click so you can pick the target first.)* |
| **Power (`Power: ON` / `OFF`)** | Turns target fixtures ON or OFF manually (clears `OnAir Link`). |
| **Mode (`Mode: STUDIO` / `STAGE`)** | Switches between Studio lighting (`4500K`, `Solid`, `0°` tilt) and Stage lighting. |
| **Studio Color Temp Presets** | `3200K` (`#FFE4B5`), `4500K` (`#FFF4D9`), `5600K` (`#EFF7FF`), `COOL` (`#CBE4FF`). Switches to Studio mode and transmits. |
| **Stage RGB Swatches (9 colors)** | Red, Orange, Yellow, Green, Cyan, Blue, Purple, Magenta, White. Switches to Stage mode and transmits. |
| **Pattern** | Cycles `Solid` → `Pulse` → `Strobe` → `Rainbow` → `Sweep` → `Audio Sync` (switches to Stage mode). |
| **Tilt** | Cycles **`0°` → `15°` → `30°` → `45°` → `60°` → `75°`**. |
| **Speed** | Cycles **`1` → `2` → `3` → `4` → `5`**. |
| **Dimmer** | Cycles **`25%` → `50%` → `75%` → `100%`**. |
| **Beam (`Beam: ON` / `OFF`)** | Toggles translucent volumetric spotlight cones (rendered in Stage mode). |
| **OnAir Link (`OnAir Link: ON` / `OFF`)** | Links target fixtures to turn ON automatically whenever the station has a live broadcast signal. |
| **Transmit Scene / Close** | Sends the current configuration to all matching lights within **96 blocks** (top-right swatch previews the active RGB color). |

## Technical Specs & Mechanics

- **Control Range:** **96 blocks** (`CONTROL_RANGE = 96.0`) spherical distance from the console block.
- **Persistence:** Scene parameters (`TargetGroup`, `PowerEnabled`, `StageMode`, `ColorRgb`, `Pattern`, `TiltDeg`, `Speed`, `Brightness`, `ShowBeam`, `OnAirAuto`) are stored on the console's NBT.

## Related Pages

- [Studio Lighting Guide](/guides/studio-lighting)
- [Studio & Stage Ceiling Light](/items/studio_light)
- [Wireless Lighting Remote](/items/lighting_remote)
- [Power & Electrical Specs](/getting-started/power)
