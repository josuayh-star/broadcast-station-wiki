# Coaxial Cable

<ItemCard id="coaxial_cable" />

## Overview & How to Use

**Coaxial Cable** is a heavy-duty shielded cable designed primarily for **long-distance Cable TV (CATV) distribution** and long studio runs. It wires identically to [Standard Cable](/items/broadcast_cable), but cuts CATV distance attenuation in half (**2x CATV reach**) and renders farther in the world.

- **Wire Two Devices**: **Right-click** the first terminal (`INPUT`, `OUTPUT`, or any CATV hub), then **Right-click** the second device. Consumes `1` Coaxial Cable in Survival mode.
- **Auto-CATV Bridging**: Using Coaxial Cable between unlinked [Cable Connectors](/items/cable_connector), [Broadcast Line Breakers](/items/line_breaker), [Cable TV Modulators](/items/cable_broadcaster), or [CRT TVs](/items/tv) automatically connects them in directionless CATV coaxial bus mode.
- **Disconnect / Cancel**: `Shift + Right-click` a wired block to detach a cable; **Right-click** air or the same block to cancel a pending link.

## Technical Specs & Mechanics

| Specification | Value |
| --- | --- |
| Appearance | Thick matte-black shielded cable (`radius 0.048`) |
| Render Distance | `80` blocks from cable midpoint |
| Studio Signal Links | `100%` quality (no distance attenuation) |
| CATV Distance Multiplier | **`0.5x` effective distance (`2x` CATV reach)** |
| CATV Clean Range (`≥ 91%`) | Up to **`~128` blocks** (`100%` up to `56` blocks) |
| CATV Max Unamplified Range | `~250` blocks (attenuates down to `4%` floor) |

- **Persistent Edge Tracking**: `CableNetworkData` stores every coaxial link per dimension so the thick shielded cable renders reliably across reloads and drops **Coaxial Cable** (never downgraded to Standard Cable) when cut or broken.
- **Combining with Amplifiers**: Pairing Coaxial Cable with a [CATV Signal Amplifier](/items/cable_amplifier) (which boosts segments up to `110` equivalent meters = `220` physical blocks of Coaxial Cable) lets you span massive cities or bases with minimal amplifier noise.

## Related Pages

- [Cables, Connectors & Tools](/guides/cables-and-tools) · [Cable TV (CATV)](/guides/cable-tv)
- [Standard Cable](/items/broadcast_cable) · [CATV Signal Amplifier](/items/cable_amplifier)
- [Cable Connector](/items/cable_connector) · [Cable Cutter](/items/cable_cutter)
