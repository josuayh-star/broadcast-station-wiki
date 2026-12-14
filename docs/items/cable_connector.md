# Cable Connector

<ItemCard id="cable_connector" />

## Overview & How to Use

The **Cable Connector** is a wall-, floor-, or ceiling-mountable single-channel passive relay and splitter hub. It can be placed on any of the **6 block faces** and operates automatically in either **Studio Signal Mode** or **CATV Bus Mode**.

- **Studio Signal Mode (1-IN / Multi-OUT)**:
  - Connect `1` upstream source (e.g., [Studio Camera](/items/camera), [TV Antenna](/items/tv_antenna), [Sound Mixer](/items/sound_mixer)) into the connector's pin.
  - Once an input is attached, clicking the connector with a cable starts a **Connector Branch OUT**, letting you split that single feed to as many destinations as you want (or daisy-chain to another connector across walls and ceilings).
- **CATV Bus Mode**:
  - Wiring the connector to a [Cable TV Modulator](/items/cable_broadcaster), [CATV Signal Amplifier](/items/cable_amplifier), CATV-linked [Broadcast Line Breaker](/items/line_breaker), or bridging connectors/TVs with [Coaxial Cable](/items/coaxial_cable) switches it into an undirected CATV coaxial hub (`catvNeighbors`).
  - **Right-click** a CATV-linked connector with an empty hand to inspect active CATV channels and signal percentages (`%`).
- **Disconnect All**: Use the [Cable Cutter](/items/cable_cutter), vanilla **Shears** (`1` durability), or `Shift + Right-click` with a cable to retrieve all attached cables.

## Technical Specs & Mechanics

- **Mountable Faces**: All `6` directions (`UP`, `DOWN`, `NORTH`, `SOUTH`, `EAST`, `WEST`) matching the clicked block face.
- **No Power Needed**: Completely passive (`0 W`, no Electro Energetics terminals).
- **Auto-Promotion to CATV**: If a chain of pure connectors (`hasTrueStudioLink == false`) is later connected to a CATV headend/amplifier/bus, `promotePureConnectorLinksToCatv` automatically converts those studio links into symmetric CATV coaxial bus links.
- **CATV Splitter Loss**: Splitting a CATV feed into `N` downstream branches (`N ≥ 2`) adds equivalent distance loss (`20m` for 2-way; `20 + (N - 2) × 14` meters for `N ≥ 3`).
- **Safety Guard**: Connectors already carrying a true studio link (`hasTrueStudioLink == true`) cannot be mixed onto a CATV coaxial bus (`catv_invalid_target`).

## Related Pages

- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [2-Channel Cable Connector](/items/multi_connector_2) · [4-Channel Cable Connector](/items/multi_connector_4)
- [Standard Cable](/items/broadcast_cable) · [Coaxial Cable](/items/coaxial_cable) · [Cable Cutter](/items/cable_cutter)
