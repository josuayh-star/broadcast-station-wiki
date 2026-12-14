# Portable RF Field Meter

<ItemCard id="rf_meter" />

## Overview / How to Use

The **Portable RF Field Meter** is a handheld spectrum analyzer and transmitter-finder tool. While held in your Main Hand or Offhand with power ON, it displays a live right-side HUD scanning all terrestrial VHF TV (`CH 1–13`) and FM Radio (`88.0–108.0 MHz`) signals at your exact position.

1. Hold the RF Field Meter in your Main Hand or Offhand.
2. **`Right-click`**: Toggle scanning power **ON / OFF**.
3. **`Shift + Right-click`**: Cycle the scan band filter between **TV + FM**, **VHF TV Only**, and **FM Radio Only**.
4. Walk around indoors or outdoors to check exact `%` signal levels, spot co-channel interference, and follow the directional arrow at the bottom of the HUD to locate the strongest transmitter or relay.

## Power & Electrical Specs

* **Power Source**: Built-in rechargeable battery (`48,000` ticks / ~`40` minutes of active scanning at `20` ticks/second).
* **Battery Drain**: Consumes `20` ticks per second only while held in Main Hand or Offhand with scanning powered ON. Automatically powers off when depleted.
* **Recharging**: Insert into a [Battery Charging Station](/items/battery_charger) (`80 V+` AC).

## Technical Specs / Mechanics

* **Scan Cadence**: Server updates the HUD every `10` ticks (`0.5` seconds) using your current world position and sky aperture (`outdoor` if `skyAperture >= 0.72`).
* **HUD Readout**:
  * **Header**: Current band filter (`TV+FM`, `TV`, or `FM`) and battery percentage (turns red at `<= 15%`).
  * **13-Bar VHF Spectrum**: Displays `CH 1–13` signal strengths (`Green` = `>= 50%`, `Yellow` = `4%–49%`, `Amber` = co-channel interference, `Dark Gray` = `< 4%`).
  * **Top 4 Stations**: Lists up to `4` strongest active TV channels or FM frequencies matching the selected band filter, with station names, `%` quality (`Green >= 55%`, `Yellow < 55%`, `Amber` if interfered), and an interference indicator dot.
  * **Directional Bearing & Distance**: Shows an 8-direction arrow (`↑ ↗ → ↘ ↓ ↙ ← ↖`) relative to your facing direction, 3D distance in meters (`m`), and the strongest transmitter's channel/frequency and station name (interfered sources are weighted at `0.5×` when choosing the strongest target).
* **HUD Stacking**: Automatically shifts downward if you are wearing a [Field Reporter Earpiece](/items/reporter_earpiece) or [Wearable Bodypack Wireless Mic](/items/bodypack_mic).
* **Stack Size**: `1` (non-stackable).

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [TV & Radio Reception](/guides/tv-radio-reception)
* [Broadcast Transmitter](/items/transmitter)
* [Broadcast Relay](/items/relay_station)
* [Battery Charging Station](/items/battery_charger)
