# Standard Cable

<ItemCard id="broadcast_cable" />

## Overview & How to Use

**Standard Cable** is the universal point-to-point signal wire used to connect Broadcast Station studio equipment, antennas, CATV networks, and indoor PA speakers. (Power wiring uses *Create: Electro Energetics* wires instead.)

- **Wire Two Devices**:
  1. Aim at a device's terminal (highlighted in **Cyan/Blue** for `INPUT` or **Orange/Gold** for `OUTPUT`) and **Right-click** to select the first endpoint (`[Pending: ...]`).
  2. **Right-click** the second device to complete the link. Consumes `1` cable item in Survival mode.
- **Cancel Pending Selection**: **Right-click** the air, any non-terminal block, or the same starting block again.
- **Quick Disconnect**: `Shift + Right-click` a wired block while holding a cable to disconnect and retrieve an active cable.

## Technical Specs & Mechanics

| Specification | Value |
| --- | --- |
| Appearance | Thin charcoal cable (`radius 0.022`) |
| Render Distance | `48` blocks from cable midpoint |
| Studio Signal Links | `100%` quality (no distance attenuation) |
| CATV Distance Multiplier | `1.0x` physical distance |
| CATV Clean Range (`≥ 91%`) | Up to **`~64` blocks** (`100%` up to `28` blocks) |
| CATV Max Unamplified Range | `~125` blocks (attenuates down to `4%` floor) |

- **Polarity & Loop Protection**: Rejects `OUTPUT → OUTPUT`, `INPUT → INPUT`, duplicate links, and studio feedback loops (`Signal loop detected`).
- **Device Compatibility**: Enforces valid signal chains (e.g., mics must route through a [Sound Mixer](/items/sound_mixer) before a [Video Switcher](/items/video_switcher); [Broadcast Relay](/items/relay_station) only accepts [TV Antenna](/items/tv_antenna) inputs).
- **Clean Drops**: Cutting a cable or breaking a connected block returns the exact `Standard Cable` item.

## Related Pages

- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [Coaxial Cable](/items/coaxial_cable) · [Cable Cutter](/items/cable_cutter)
- [Cable Connector](/items/cable_connector) · [2-Channel Cable Connector](/items/multi_connector_2) · [4-Channel Cable Connector](/items/multi_connector_4)
