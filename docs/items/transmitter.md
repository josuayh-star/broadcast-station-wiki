# Broadcast Transmitter

<ItemCard id="transmitter" />

## Overview / How to Use

The **Broadcast Transmitter** is the primary terrestrial RF broadcasting block for sending television (`CH 1–13`) or FM radio (`88.0–108.0 MHz`) programs over the air.

1. Place the block on a floor/tower (omnidirectional `360°`) or against a vertical wall (forward directional beam).
2. Wire electrical power (`80 V–35,000 V`) to its electrical terminals.
3. Connect an upstream studio feed—such as a [Studio Camera](/items/camera), [Video Switcher](/items/video_switcher), [Broadcast Computer](/items/computer), [Sound Mixer](/items/sound_mixer), or [Auto Ticker](/items/auto_ticker)—using [Standard Cable](/items/broadcast_cable). *(Note: A [TV Antenna](/items/tv_antenna) cannot be wired directly to a Broadcast Transmitter; use a [Broadcast Relay](/items/relay_station) instead.)*
4. Right-click with an empty hand to open the **Broadcast Transmitter** configuration screen and choose TV/FM mode, channel/frequency, and RF power tier.
5. `Shift + Right-click` with an empty hand to inspect current RF output watts, tier, supply voltage, effective range, mast antenna bonus, and radiation pattern.
6. Right-click with **Shears** to cut and retrieve the connected input cable.

## Power & Electrical Specs

* **Operating Voltage**: Minimum **`80 V`** (`MIN_OPERATING_VOLTAGE`); between `80 V` and `110 V`, radiated RF power scales smoothly along a brownout curve (`0.15×` to `1.0×`).
* **Maximum Safe Voltage**: **`35,000 V` (`35 kV`)** (`TransmitterDevice`). Exceeding `35 kV` causes overheating, smoke (`85%` of break temperature), and explosion.
* **Dynamic Load Resistance**: $R = \text{clamp}(V^2 / P_{\text{grid}},\; 2.0\;\Omega,\; 50{,}000.0\;\Omega)$ when $V \ge 60\;\text{V}$, otherwise `5,000 Ω` standby load.
* **Grid Load by Power Tier**:
  * **TV Mode**: `100 W` (`220 W` load, `85 m` base) · `1 kW` *(default)* (`2,000 W` load, `320 m` base) · `10 kW` (`18,000 W` load, `1,200 m` base) · `50 kW` (`85,000 W` load, `4,200 m` base) · `100 kW` (`165,000 W` load, `8,500 m` base).
  * **FM Mode (`1.45×` base range, `10 kW` ERP cap)**: `10 W` (`25 W`, ~`33 m`) · `50 W` (`110 W`, ~`83 m`) · `100 W` (`220 W`, ~`123 m`) · `300 W` (`620 W`, ~`232 m`) · `500 W` (`1,000 W`, ~`311 m`) · `1 kW` (`2,000 W`, ~`464 m`) · `3 kW` (`5,600 W`, ~`873 m`) · `5 kW` (`9,200 W`, ~`1.2 km`) · `10 kW` (`18,000 W`, ~`1.7 km`).

## GUI Controls

Right-clicking opens the **Broadcast Transmitter** screen (`TransmitterScreen`):

* **Mode Button**: Toggles between `Mode: TV Broadcast (VHF)` (`CH 1–13`) and `Mode: FM Radio (88-108 MHz)` (`88.0–108.0 MHz`).
* **Power Tier (`<` / Tier / `>`)**: Cycles through the available RF output tiers for the active mode.
* **`<<` / `-` / `+` / `>>`**: Adjusts TV channel by `±1` or FM frequency by `±0.1 MHz` (`-` / `+`) and `±1.0 MHz` (`<<` / `>>`).
* **FM Frequency Slider** *(FM Mode only)*: Drag smoothly across `88.0–108.0 MHz`.
* **Telemetry Panel**: Displays received `Input Station`, `Program/Ticker` (or song title), calculated `RF Range`, supply voltage, and mast `Antenna OK (+35%)` / `No Antenna` status.
* **Apply / Close**: Sends configuration changes to the server.

## Technical Specs / Mechanics

* **Mast Antenna Bonus (`+35%`)**: Placing a `Lightning Rod`, `Iron Bars`, `Chain`, or [TV Antenna](/items/tv_antenna) `1–3` blocks directly above the transmitter multiplies effective range by `1.35×`.
* **Elevation Bonus (up to `+35%`)**: Above `Y = 64`, effective range gains `min(0.35, (Y - 64) / 160.0)`.
* **FM Audio-Only Live Detection**: In FM Radio mode, an active [Sound Mixer](/items/sound_mixer) with audio input or an active microphone upstream is sufficient to go live even without a video source.
* **Chunk Loading**: While powered (`>= 80 V`), the transmitter force-loads its own chunk and its connected upstream source chunk.
* **Block State `LIVE`**: Lights up when powered and transmitting an active, non-interfered program.

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [TV & Radio Reception](/guides/tv-radio-reception)
* [Broadcast Relay](/items/relay_station)
* [Portable RF Field Meter](/items/rf_meter)
* [CRT TV](/items/tv)
* [FM Radio](/items/radio)
