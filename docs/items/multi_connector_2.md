# 2-Channel Cable Connector

<ItemCard id="multi_connector_2" />

## Overview & How to Use

The **2-Channel Cable Connector** is a compact wall-, ceiling-, or floor-mounted relay block housing **`2` completely isolated signal channels** (`CH1` and `CH2`). It lets you route two independent lines (for example, a Video feed + Audio feed, or two separate Cameras) through a single block without signal mixing or cross-talk.

- **Wire by Pin**: Hold [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable) and aim near either pin (`CH1` or `CH2`). The terminal overlay highlights the nearest pin in **Cyan/Blue** (empty input) or **Orange/Gold** (Branch OUT once an input is connected).
- **Check Port Status**: **Right-click** with an empty hand to display each channel's current input source and output count (`CH1: <source>→OUT(n) | CH2: ...`).
- **Disconnect One Channel**: `Shift + Right-click` a specific pin while holding a cable to disconnect **only that channel's** input and outputs.
- **Disconnect All Channels**: Right-click with the [Cable Cutter](/items/cable_cutter) or vanilla **Shears** (`1` durability) to retrieve every cable on both channels.

## Technical Specs & Mechanics

- **Isolated Channels**: `2` (`CH1`, `CH2`). Port `0` feeds only port `0` outputs, and port `1` feeds only port `1` outputs (`getRootSourceForPort`).
- **Mountable Faces**: All `6` block faces (`UP`, `DOWN`, `NORTH`, `SOUTH`, `EAST`, `WEST`).
- **Multi-Output Splitting per Channel**: Each channel supports `1` input source and multiple downstream output targets.
- **Receiver Polarity Tracking**: Tracks `inputIsAudio` per channel so video and audio lines coming from a [Broadcast Receiver](/items/broadcast_receiver) (`V1`–`V4` / `A1`–`A4`) preserve their slot mapping and polarity when daisy-chained into [Video Switchers](/items/video_switcher) or [Sound Mixers](/items/sound_mixer).
- **No Power Needed**: Completely passive (`0 W`, no Electro Energetics terminals).

## Related Pages

- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [Cable Connector](/items/cable_connector) · [4-Channel Cable Connector](/items/multi_connector_4)
- [Standard Cable](/items/broadcast_cable) · [Coaxial Cable](/items/coaxial_cable) · [Cable Cutter](/items/cable_cutter)
