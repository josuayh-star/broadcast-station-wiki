# Broadcast Relay

<ItemCard id="relay_station" />

## Overview / How to Use

The **Broadcast Relay** extends terrestrial TV and FM radio coverage over long distances or across terrain obstacles. It receives over-the-air broadcasts from a connected [TV Antenna](/items/tv_antenna) and rebroadcasts up to **6 independent slots** onto reassigned channels or FM frequencies.

1. Place the Broadcast Relay at a high vantage point or relay tower and supply electrical power (`80 V–30,000 V`).
2. Wire a [TV Antenna](/items/tv_antenna) into the Broadcast Relay using [Standard Cable](/items/broadcast_cable) (directly or via pass-through connectors, ON AIR signs, or studio timers). *Only a TV Antenna source is accepted as input.*
3. Right-click with an empty hand to open the **Broadcast Relay** console, configure the output power tier, and enable up to 6 channel/frequency reassignment slots.
4. Ensure each enabled slot outputs on a **different** channel/frequency from its input (and from other enabled slots) to avoid co-channel feedback interference.
5. Right-click with **Shears** to cut and retrieve the connected antenna cable.

## Power & Electrical Specs

* **Operating Voltage**: Minimum **`80 V`** (`RfPhysicsHelper.MIN_OPERATING_VOLTAGE`); brownout scaling applies between `80 V` and `110 V`.
* **Maximum Safe Voltage**: **`30,000 V` (`30 kV`)** (`RelayStationDevice`). Exceeding `30 kV` causes overheating, smoke (`85%` of break temperature), and explosion.
* **Dynamic Load Resistance**: Uses `RfPhysicsHelper.computeLoadResistance(tier, voltage)` (`5,000 Ω` standby below `60 V`).
* **Power Tiers**: Cycles through the 5 standard tiers (`100 W`, `1 kW` *(default)*, `10 kW`, `50 kW`, `100 kW`); slots operating in FM mode apply the FM `1.45×` range multiplier and `10 kW` FM ERP cap.

## GUI Controls

Right-clicking opens the **Broadcast Relay** console (`RelayStationScreen`):

* **Output Power Button (Top Right)**: Displays actual output watts and range; click to cycle power tiers.
* **Status Bar**: Shows connected antenna type (`Rooftop` if sky aperture `>= 0.72`, `Indoor`, or `No Receiver`) and current voltage.
* **RF Spectrum Scanner Bar (`1–16`)**: Live scanner displaying reception at the connected TV Antenna across VHF `CH 1–13` (`Green` = active signal, `Red` = co-channel interference, `Dark` = idle; cells `14–16` remain idle).
* **6 Reassignment Slots (`Row 1–6`)**:
  * **`ON` / `OFF`**: Enables or disables the slot. *(Slot 1 is enabled by default.)*
  * **`TV` / `FM`**: Switches the slot between VHF TV (`CH 1–13`) and FM Radio (`88.0–108.0 MHz`).
  * **`IN` (`-` / `+`) & `OUT` (`-` / `+`)**: Sets the incoming channel/frequency and the rebroadcasted channel/frequency (`±1` channel or `±0.1 MHz` per click).
  * **Slot Status**: Displays `Relaying (%)`, `Collision` (`IN == OUT` or within `±0.1 MHz` in FM), `Duplicate` (two active slots sharing an `OUT`), `Interference`, `No Signal`, `No Receiver`, `Low Power`, or `Disabled`.

## Technical Specs / Mechanics

* **Self-Exclusion**: When evaluating signals at its connected [TV Antenna](/items/tv_antenna), the relay automatically excludes itself and the antenna so it does not pick up its own rebroadcast on other channels, while `IN == OUT` still triggers an intentional collision error.
* **Mast & Height Bonuses**: Placing a `Lightning Rod`, `Iron Bars`, `Chain`, or [TV Antenna](/items/tv_antenna) `1–3` blocks directly above grants **`+35%`** range; elevation above `Y = 64` adds up to **`+35%`** range.
* **Chunk Loading**: While powered (`>= 80 V`), automatically force-loads both its own chunk and its connected antenna chunk.

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [TV & Radio Reception](/guides/tv-radio-reception)
* [Broadcast Transmitter](/items/transmitter)
* [TV Antenna](/items/tv_antenna)
* [Portable RF Field Meter](/items/rf_meter)
