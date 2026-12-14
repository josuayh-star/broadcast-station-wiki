# CATV Coax Connector

<ItemCard id="catv_connector" />

::: warning Legacy / Deprecated Item
The **CATV Coax Connector** (`catv_connector`) is deprecated and has been unified into the standard [Cable Connector](/items/cable_connector). It remains registered (along with its crafting recipe) solely for backwards compatibility with older worlds.
:::

## Automatic Conversion Behavior

- **In Player Inventory**: Whenever `catv_connector` is in a player's inventory (main inventory or offhand), `inventoryTick` automatically replaces the entire stack with an equal count of [Cable Connectors](/items/cable_connector) (`broadcaststation:cable_connector`).
- **Placed in World**: Any existing `catv_connector` block placed in an older world automatically migrates on its first server tick into a [Cable Connector](/items/cable_connector) with the same `FACING` orientation, preserves all neighbor links, and marks those legacy edges with the shielded [Coaxial Cable](/items/coaxial_cable) `2x` distance bonus.

## Overview & How to Use

Use the unified [Cable Connector](/items/cable_connector) for all new CATV wiring. When connected to any CATV node ([Cable TV Modulator](/items/cable_broadcaster), [CATV Signal Amplifier](/items/cable_amplifier), CATV-linked [Broadcast Line Breaker](/items/line_breaker), or [Coaxial Cable](/items/coaxial_cable)), a [Cable Connector](/items/cable_connector) acts as a directionless CATV splitter and junction hub.

- **Right-click** with an empty hand (on a legacy block before migration) to inspect active CATV channels and link count.
- **Cable Retrieval**: Shears, [Cable Cutter](/items/cable_cutter), or **Shift + Right-click** with a cable detaches all connected wires.

## Power & Electrical Specs

Passive junction block — **no AC power required**.

## Technical Specs & Mechanics

- **Legacy Migration Target**: `broadcaststation:cable_connector` (`BroadcastConnectorBlock`).
- **Passive Splitter Loss**: Any node splitting into 2 or more outgoing CATV branches incurs passive insertion loss (`+20 m` effective distance for 2 branches, `+(20 + (N - 2) × 14) m` for `N ≥ 3` branches).
- **Single-Pin Directionless Design**: Mountable on any block face (`NORTH`, `SOUTH`, `EAST`, `WEST`, `UP`, `DOWN`).

## Related Pages

- [Cable Connector](/items/cable_connector)
- [Cable TV (CATV) Guide](/guides/cable-tv)
- [Coaxial Cable](/items/coaxial_cable)
- [Cable TV Modulator](/items/cable_broadcaster)
