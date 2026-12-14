# Cable Cutter

<ItemCard id="cable_cutter" />

## Overview & How to Use

The **Cable Cutter** is a dedicated maintenance tool used to quickly disconnect and retrieve all broadcast signal cables attached to a device.

- **Cut & Retrieve Cables**: **Right-click** any wired Broadcast Station block to immediately sever all incoming and outgoing signal cables on that block and drop them as items (`Standard Cable` or `Coaxial Cable`).
- **Advancement**: Cutting cables on an active/live on-air device triggers the ***Technical Difficulties*** advancement.

## Technical Specs & Mechanics

| Specification | Value |
| --- | --- |
| Durability | `250` uses (`1` durability consumed per successful cut action) |
| Stack Size | `1` |
| Returned Items | Drops exact `Standard Cable` or `Coaxial Cable` items based on `CableNetworkData` |
| Vanilla Alternative | Vanilla **Shears** also cut cables on broadcast blocks (`1` durability) |

### Supported Devices (`CableCutHelper`)
The Cable Cutter disconnects signal cables from all wired Broadcast Station blocks, including:
- [Cable Connector](/items/cable_connector), [2-Channel](/items/multi_connector_2) & [4-Channel Cable Connectors](/items/multi_connector_4), [CATV Coax Connector](/items/catv_connector)
- [Studio Camera](/items/camera), [Desk Microphone](/items/desk_mic), [Ceiling Microphone](/items/ceiling_mic), [Sound Mixer](/items/sound_mixer), [Studio Sound Effects Pad](/items/sound_pad)
- [Video Switcher](/items/video_switcher), [Broadcast Computer](/items/computer), [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), [Auto Ticker](/items/auto_ticker), [ON AIR Sign](/items/on_air_sign), [Studio Timer](/items/studio_timer)
- [Broadcast Transmitter](/items/transmitter), [Broadcast Relay](/items/relay_station), [Broadcast Field Transmitter](/items/field_transmitter), [Broadcast Receiver](/items/broadcast_receiver)
- [CRT TV](/items/tv), [TV Antenna](/items/tv_antenna), [FM Radio](/items/radio)
- [Cable TV Modulator](/items/cable_broadcaster), [CATV Signal Amplifier](/items/cable_amplifier), [Broadcast Line Breaker](/items/line_breaker), [Indoor PA Speaker](/items/pa_speaker)

*(If no cables are attached to the clicked block, durability is not consumed and `"No cables connected."` is shown.)*

## Related Pages

- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [Standard Cable](/items/broadcast_cable) · [Coaxial Cable](/items/coaxial_cable)
- [Cable Connector](/items/cable_connector) · [Advancements](/reference/advancements)
