# Cables, Connectors & Tools

Broadcast Station separates **electrical power wiring** (handled by *Create: Electro Energetics* wires) from **broadcast signal cabling**. Video, audio, antenna, CATV, and PA speaker lines are wired using [Standard Cable](/items/broadcast_cable) and [Coaxial Cable](/items/coaxial_cable), routed cleanly through single-channel or multi-channel connectors, and maintained with the [Cable Cutter](/items/cable_cutter).

## Cable Types Compared

Both cable items wire devices in the exact same way, but differ in visual thickness, render distance, and CATV attenuation:

| Property | [Standard Cable](/items/broadcast_cable) | [Coaxial Cable](/items/coaxial_cable) |
| --- | --- | --- |
| Appearance | Thin charcoal wire (`radius 0.022`) | Heavy matte-black shielded cable (`radius 0.048`) |
| Render Distance | `48` blocks from cable midpoint | `80` blocks from cable midpoint |
| Studio Signal (Video/Audio/Control) | Full quality (no distance loss) | Full quality (no distance loss) |
| CATV Distance Multiplier | `1.0x` physical distance | **`0.5x` effective distance (`2x` CATV reach)** |
| CATV Clean Range (`≥ 91%`) | Up to **`~64m`** (`100%` up to `28m`) | Up to **`~128m`** (`100%` up to `56m`) |
| CATV Maximum Unamplified Range | `~125m` (drops to `4%` floor) | `~250m` (drops to `4%` floor) |
| Item Returned When Cut | `Standard Cable` | `Coaxial Cable` |

> [!NOTE]
> Coaxial links are tracked persistently per world in `CableNetworkData`. Cutting a link or breaking a device always drops the exact cable type (`Standard Cable` or `Coaxial Cable`) that was used to wire it.

## How Signal Wiring Works

1. **Aim at a Terminal**: While holding either cable in your main hand or offhand, looking at a broadcast block highlights its 3D terminal boxes (`CableTerminalOverlay`):
   - **Cyan / Blue** = `INPUT` port
   - **Orange / Gold** = `OUTPUT` port
   - On [Broadcast Receiver](/items/broadcast_receiver), the left terminal is **Video OUT** and the right terminal is **Audio OUT**.
   - On [2-Channel](/items/multi_connector_2) / [4-Channel Cable Connectors](/items/multi_connector_4), aiming near a specific pin highlights that channel (`CH1`–`CH2` or `CH1`–`CH4`).
2. **Start Connection (Click 1)**: Right-click a terminal to store its source coordinates on the cable (`[Pending: ...]`). You can start from **either** an `OUTPUT` or an `INPUT`.
   - To cancel a pending selection, **Right-click the air** or **Right-click the same block again**.
3. **Complete Connection (Click 2)**: Right-click the destination block. In Survival mode, `1` cable item is consumed.
4. **Disconnect a Cable**: `Shift + Right-click` a wired block with a cable in hand to disconnect and retrieve an active cable (on multi-input blocks like the Video Switcher, Broadcast Computer, or Sound Mixer, it removes the aimed output or the highest occupied input slot; on Multi-Connectors, it disconnects only the aimed channel pin).

## Wiring Rules & Restrictions

The cable system enforces valid broadcast signal routing:

- **Polarity Matching**: You cannot connect `OUTPUT → OUTPUT` or `INPUT → INPUT` (except directionless CATV hubs and 1-pin connectors, which auto-orient).
- **No Feedback Loops**: Studio signal lines reject cycles (`Signal loop detected`). Undirected CATV coaxial bus graphs are allowed and protected against infinite loops internally.
- **Dedicated Device Rules**:
  - [Broadcast Field Transmitter](/items/field_transmitter) / [Portable Broadcast Transmitter](/items/portable_transmitter): accepts **wired [Studio Camera](/items/camera)** chains only.
  - [Broadcast Relay](/items/relay_station): accepts **[TV Antenna](/items/tv_antenna)** inputs only.
  - [Broadcast Transmitter](/items/transmitter): cannot take a [TV Antenna](/items/tv_antenna) directly (route antennas into a Broadcast Relay instead).
  - [FM Radio](/items/radio): its external antenna port accepts **[TV Antenna](/items/tv_antenna)** inputs only.
  - [Video Switcher](/items/video_switcher): rejects raw microphone/sound-pad chains (route mics through a [Sound Mixer](/items/sound_mixer) first). Mixer chains automatically bind to the Switcher's dedicated `AUDIO IN` port, while video sources fill `INPUT 1`–`8`.
  - [Sound Mixer](/items/sound_mixer): accepts up to `8` audio sources (microphones, [Sound Pad](/items/sound_pad), [Broadcast Receiver](/items/broadcast_receiver) Audio OUT, [Broadcast Computer](/items/computer), [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), or other mixers).
  - [Broadcast Receiver](/items/broadcast_receiver): **Audio OUT** (`A1`–`A4`) can only connect to a Sound Mixer, Broadcast Computer, or Connectors; **Video OUT** (`V1`–`V4`) cannot connect to a Sound Mixer. Receiver outputs cannot be wired directly to a Transmitter, Relay, or Field Transmitter.
  - [Cable TV Modulator](/items/cable_broadcaster) / CATV lines: CATV coaxial bus lines only connect [CATV Coax Connectors](/items/catv_connector), [CATV Signal Amplifiers](/items/cable_amplifier), [Cable TV Modulators](/items/cable_broadcaster), [Broadcast Line Breakers](/items/line_breaker), [CRT TVs](/items/tv), or unlinked [Cable Connectors](/items/cable_connector).

## Connectors & Signal Routing

| Connector | Channels | Mountable Faces | Best Use Case |
| --- | --- | --- | --- |
| [Cable Connector](/items/cable_connector) | `1` channel (1-IN / Multi-OUT) or CATV Bus | All `6` faces | Extending studio cables along walls/ceilings, splitting 1 feed to multiple destinations, or branching CATV coax lines |
| [2-Channel Cable Connector](/items/multi_connector_2) | `2` isolated channels (`CH1`–`CH2`) | All `6` faces | Neat dual-line runs (e.g., Camera + Audio, or `2` separate camera feeds) along a single wall block |
| [4-Channel Cable Connector](/items/multi_connector_4) | `4` isolated channels (`CH1`–`CH4`) | All `6` faces | Trunking up to `4` independent video/audio lines (e.g., a Broadcast Receiver's `V1`–`V4` or `A1`–`A4`) with zero cross-talk |

### Passive Splitter Loss in CATV Networks
When branching a CATV coaxial feed out of a connector or modulator into multiple outputs (`N ≥ 2`), passive splitter insertion loss is added to the effective coaxial distance:
- `1` output: `0m` loss
- `2` outputs (2-way split): `+20m` equivalent distance
- `N` outputs (`N ≥ 3`): `20 + (N - 2) × 14` meters equivalent distance

Place a powered [CATV Signal Amplifier](/items/cable_amplifier) every ~`100` blocks (up to `110` equivalent meters per segment) along long coaxial trunks to restore signal reach.

## Cable Maintenance Tools

- **[Cable Cutter](/items/cable_cutter)**: Has **`250` durability**. Right-click any wired broadcast device to cleanly disconnect and drop all cables attached to it (`1` durability per use).
  - Cutting cables on a live on-air node grants the ***Technical Difficulties*** advancement.
- **Vanilla Shears**: Can also be used to cut and retrieve cables on broadcast blocks (`1` durability).

## Related Pages

- [Standard Cable](/items/broadcast_cable) · [Coaxial Cable](/items/coaxial_cable)
- [Cable Connector](/items/cable_connector) · [2-Channel Cable Connector](/items/multi_connector_2) · [4-Channel Cable Connector](/items/multi_connector_4)
- [Cable Cutter](/items/cable_cutter) · [Cable TV (CATV)](/guides/cable-tv) · [Controls & HUD](/reference/controls)
