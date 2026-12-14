# 4-Channel Cable Connector

<ItemCard id="multi_connector_4" />

## Overview & How to Use

The **4-Channel Cable Connector** is a high-density relay block with **`4` completely isolated signal channels** (`CH1`–`CH4`). It is ideal for bundling a [Broadcast Receiver](/items/broadcast_receiver)'s 4 video outputs (`V1`–`V4`) or 4 audio outputs (`A1`–`A4`), multi-cam studio runs, or multi-line [Broadcast Computer](/items/computer) trunks neatly across walls and ceilings.

- **Wire by Pin**: Hold [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable) and aim near pin `CH1`, `CH2`, `CH3`, or `CH4`. The terminal overlay highlights the targeted pin in **Cyan/Blue** (input) or **Orange/Gold** (Branch OUT once an input is connected).
- **Check Port Status**: **Right-click** with an empty hand to inspect all 4 channels (`CH1: <source>→OUT(n) | CH2: ... | CH3: ... | CH4: ...`).
- **Disconnect One Channel**: `Shift + Right-click` a specific pin with a cable in hand to disconnect **only that channel's** input and outputs.
- **Disconnect All Channels**: Right-click with the [Cable Cutter](/items/cable_cutter) or vanilla **Shears** (`1` durability) to drop all attached cables across all 4 channels.

## Technical Specs & Mechanics

- **Isolated Channels**: `4` (`CH1`–`CH4`). Port `i` input feeds only port `i` output(s) — channels never cross-talk or interfere.
- **Mountable Faces**: All `6` block faces (`UP`, `DOWN`, `NORTH`, `SOUTH`, `EAST`, `WEST`).
- **Multi-Output Splitting per Channel**: Each of the 4 channels accepts `1` upstream input and can branch to multiple downstream targets.
- **Slot & Polarity Preservation**: Tracks `inputIsAudio` and occurrence index per port (`countEarlierInputOccurrences`), preserving exact `V1`–`V4` / `A1`–`A4` slot alignment even if multiple channels come from the same [Broadcast Receiver](/items/broadcast_receiver) or upstream multi-connector.
- **No Power Needed**: Completely passive (`0 W`, no Electro Energetics terminals).

## Related Pages

- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [Cable Connector](/items/cable_connector) · [2-Channel Cable Connector](/items/multi_connector_2)
- [Broadcast Receiver](/items/broadcast_receiver) · [Video Switcher](/items/video_switcher) · [Cable Cutter](/items/cable_cutter)
