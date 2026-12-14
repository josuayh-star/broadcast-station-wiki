# CRT TV

<ItemCard id="tv" />

## Overview / How to Use

The **CRT TV** displays live and recorded video broadcasts over terrestrial VHF (`CH 1–13`), [Cable TV (CATV)](/guides/cable-tv), direct studio feeds, or an attached [VCR Deck](/items/vcr) (`CH 14`).

1. Place the TV and connect **`100 V–350 V` AC** power to its electrical terminals.
2. **Choose a Signal Source**:
   * **Over-the-Air VHF (`CH 1–13`)**: Receives signals directly at the TV's position, or through a rooftop [TV Antenna](/items/tv_antenna) wired via [Standard Cable](/items/broadcast_cable). Placing a `Lightning Rod`, `Iron Bars`, `Chain`, or [TV Antenna](/items/tv_antenna) `1–2` blocks directly above the TV also serves as a local mast.
   * **Cable TV (CATV)**: Wire a [Cable TV Modulator](/items/cable_broadcaster) or CATV distribution line into the TV to switch it automatically to storm-proof CATV Cable Mode.
   * **VCR (`CH 14`)**: Place a [VCR Deck](/items/vcr) directly below, horizontally adjacent to, or wired directly to the TV to unlock `CH 14`.
3. **Controls (Empty Hand)**:
   * **`Shift + Right-click`**: Toggle TV Power ON / OFF.
   * **`Right-click` (when OFF)**: Turns TV ON.
   * **`Right-click` Upper Screen (`Y >= 0.35`)**: Cycle channels (`CH 1–13`, or `CH 1–14` with VCR).
   * **`Right-click` Lower Bezel (`Y < 0.35`)**: Cycle volume (`Mute`, `20%`, `40%`, `60%`, `80%`, `100%`).
   * **`Shears + Right-click`**: Cut and retrieve connected antenna/input cables.

## Power & Electrical Specs

* **Operating Voltage**: Minimum **`100 V` AC** (`MIN_OPERATING_VOLTAGE`), nominal `120 V–300 V`.
* **Maximum Safe Voltage**: **`350 V`** (`TvDevice`). Overheating past break temperature destroys the TV and triggers the *Save the Dwarf!* advancement.
* **Load Resistance**: **`1,000 Ω`** when powered ON; **`500,000 Ω`** (`~0.1 W` at `220 V`) when turned OFF (`STANDBY_RESISTANCE`).

## Technical Specs / Mechanics

* **Signal Tiers (`SIGNAL` `0–4`)**:
  * `0`: Power OFF.
  * `1`: No Signal (`< 4%` quality) or total co-channel interference (snow static).
  * `2`: Weak Signal (`4%–24%`).
  * `3`: Good Signal (`25%–54%`).
  * `4`: Clear / Perfect Signal (`55%–100%`).
* **Static Sound Threshold**: Static noise plays whenever the TV is ON and displaying static-only, interfered, `signal < 2`, `signalQuality < 0.85` (`85%`), or upstream microphone `audioQuality < 0.80` (`80%`).
* **Audio Range & Wall Occlusion**: Audible up to `6.0 + (volume / 5) × 26.0` blocks (`32` blocks at `100%` volume), muffled by intervening walls (`AcousticHelper.getWallOcclusion`).
* **On-Screen Graphics (OSD/Ticker)**: Renders station name, `LIVE` indicator, World/Real-time clock, and smooth marquee or static top/bottom tickers from the broadcast signal.
* **Pathfinding Block**: Has a tall collision cap (`21/16` blocks) and `PathType.BLOCKED` so mobs and villagers cannot hop onto the TV.

## Related Pages

* [TV & Radio Reception](/guides/tv-radio-reception)
* [Wireless RF & Transmitters](/guides/wireless-rf)
* [Cable TV (CATV)](/guides/cable-tv)
* [TV Antenna](/items/tv_antenna)
* [VCR Deck](/items/vcr)
