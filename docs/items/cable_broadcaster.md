# Cable TV Modulator

<ItemCard id="cable_broadcaster" />

## Overview & How to Use

The **Cable TV Modulator** (`cable_broadcaster`) is the headend transmitter for a [Cable TV (CATV)](/guides/cable-tv) network. It takes either a wired studio broadcast signal, an external [TV Antenna](/items/tv_antenna) feed, or an internal over-the-air (OTA) wireless pickup and modulates it onto a selected CATV channel (**CH 1–13**).

1. Place the modulator and supply **100V–350V AC** power to its two electrical terminals.
2. Connect an input source (studio equipment or a [TV Antenna](/items/tv_antenna)) with a cable, **or** enable **Input: OTA Air Pickup** in its GUI.
3. Wire its output into a CATV distribution bus ([Cable Connectors](/items/cable_connector), [CATV Signal Amplifiers](/items/cable_amplifier), [Broadcast Line Breakers](/items/line_breaker), and [CRT TVs](/items/tv)) using [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable).
4. **Right-click** with an empty hand to open the configuration screen and set the output CATV channel (**CH 1–13**).
5. **Shift + Right-click** with an empty hand to view its status in the action bar (channel, input mode, signal state, and voltage).

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| Minimum Operating Voltage | **100.0 V AC** |
| Maximum Safe Voltage | **350.0 V** (overheats and explodes above 350V) |
| Electrical Resistance | **1,000.0 Ω** (~48.4 W at 220V) |
| Terminals | 2 AC terminals (Electro Energetics) |

If voltage drops below `100.0 V`, the modulator shuts down and stops transmitting on its CATV channel.

## GUI Controls

Right-clicking the block with an empty hand opens the **CATV Headend Modulator** screen:

| Control | Function |
| --- | --- |
| **Voltage Readout** (Top Right) | Displays live AC voltage (`green` when `≥ 100V`, `red` with `(<100V)` when underpowered) |
| **Output Cable Channel** (`-` / `+`) | Sets the output CATV channel from **CH 1** to **CH 13** (wraps around) |
| **Input Mode Toggle** | Switches between **Input: Wired Line** and **Input: OTA Air Pickup** |
| **OTA RX Channel** (`-` / `+`) | Sets the OTA channel (**CH 1–13**) to pick up when **OTA Air Pickup** is active or a [TV Antenna](/items/tv_antenna) is wired to the input |
| **Status Line** | Shows `NO POWER (Need >= 100V AC)`, `ON AIR`, `INTERFERED`, or `STANDBY (No input signal)` with signal `%` |
| **Close** | Saves and closes the configuration screen |

## Technical Specs & Mechanics

- **Channel Range**: **CH 1–13** (`MIN_CHANNEL = 1`, `MAX_CHANNEL = 13`). Multiple modulators can share one CATV bus if assigned distinct channels; two active modulators on the same channel cause co-channel interference.
- **OTA Pickup Sky Aperture**: When using internal **OTA Air Pickup** without an external antenna, sky aperture is evaluated at the modulator's block position (`skyAperture >= 0.72` counts as clear sky view). Connecting an external [TV Antenna](/items/tv_antenna) uses the antenna's outdoor reception instead.
- **Studio ON AIR Status**: An active, powered, non-interfered modulator carrying live program content contributes to the world's `ON AIR` status (such as [ON AIR Signs](/items/on_air_sign)).
- **Cable Retrieval**: Right-click with **Shears**, use a [Cable Cutter](/items/cable_cutter), or **Shift + Right-click** with a cable to detach and drop all connected cables.
- **Advancement**: Placing this block grants **Wired Up**.

## Related Pages

- [Cable TV (CATV) Guide](/guides/cable-tv)
- [CATV Signal Amplifier](/items/cable_amplifier)
- [Cable Connector](/items/cable_connector)
- [Broadcast Line Breaker](/items/line_breaker)
- [CRT TV](/items/tv)
- [Power & Electrical Specs](/getting-started/power)
