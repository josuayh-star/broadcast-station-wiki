# Cables, Connectors & Tools

Broadcast Station uses **signal cables** (separate from Create: Electro Energetics power wires) to link cameras, mics, mixers, switchers, antennas, CATV trunks, and PA speakers.

## Cable Types

Both cables wire devices the same way, but [Coaxial Cable](/items/coaxial_cable) doubles CATV reach and stays visible from farther away:

| Property | [Standard Cable](/items/broadcast_cable) | [Coaxial Cable](/items/coaxial_cable) |
| --- | --- | --- |
| Render Distance | `48` blocks | `80` blocks |
| Studio Links (Video / Audio) | Full quality (no distance loss) | Full quality (no distance loss) |
| CATV Clean Reach | **`~64m`** (`~125m` max) | **`~128m`** (`~250m` max) |

## How to Wire & Disconnect

1. **Aim & Start**: Hold a cable to highlight block terminals (**Cyan/Blue** = Input, **Orange/Gold** = Output). **Right-click** either terminal to start.
2. **Complete**: **Right-click** the target block to finish (uses `1` cable in Survival). **Right-click** air or the same block to cancel.
3. **Disconnect**: `Shift + Right-click` a wired block with a cable to detach one link, or use the [Cable Cutter](/items/cable_cutter) (or vanilla Shears) to cut all cables on a block.

## Routing Rules & Connectors

- **Valid Signal Chains**: Same-polarity links (`INPUT → INPUT` or `OUTPUT → OUTPUT`) and studio signal loops are blocked. Mics must go through a [Sound Mixer](/items/sound_mixer) before a [Video Switcher](/items/video_switcher), and [Broadcast Relays](/items/relay_station) only accept [TV Antennas](/items/tv_antenna).
- **[Cable Connector](/items/cable_connector)**: Mounts on all `6` faces; splits `1` studio input to multiple outputs or acts as a CATV coax hub.
- **[2-Channel](/items/multi_connector_2) & [4-Channel Cable Connectors](/items/multi_connector_4)**: Mount on all `6` faces with `2` or `4` completely isolated channels—ideal for routing a [Broadcast Receiver](/items/broadcast_receiver)'s `V1`–`V4` or `A1`–`A4` lines neatly.
- **CATV Splitting**: Branching a CATV line into multiple paths reduces downstream signal reach. Add a powered [CATV Signal Amplifier](/items/cable_amplifier) along long coax trunks to restore signal strength.

## Related

- [Standard Cable](/items/broadcast_cable) · [Coaxial Cable](/items/coaxial_cable) · [Cable Cutter](/items/cable_cutter)
- [Cable Connector](/items/cable_connector) · [2-Channel Cable Connector](/items/multi_connector_2) · [4-Channel Cable Connector](/items/multi_connector_4)
- [Cable TV (CATV)](/guides/cable-tv) · [Controls & HUD](/reference/controls)
