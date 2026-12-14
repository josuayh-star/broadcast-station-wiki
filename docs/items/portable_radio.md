# Portable FM Radio

<ItemCard id="portable_radio" />

## Overview / How to Use

The **Portable FM Radio** is a personal handheld FM receiver (`88.0–108.0 MHz`). Unlike the tabletop [FM Radio](/items/radio), audio from the Portable FM Radio is transmitted **strictly to the player holding it** in their Main Hand or Offhand.

1. Hold the Portable FM Radio in your **Main Hand or Offhand**.
2. **`Right-click`** to open the **FM Radio Receiver** tuner GUI and tune to a station or click **Seek**.
3. Keep the radio in your Main Hand or Offhand with power ON and unmuted to listen privately while moving around.
4. When the battery runs low, recharge it in a [Battery Charging Station](/items/battery_charger).

## Power & Electrical Specs

* **Power Source**: Built-in rechargeable battery (`48,000` ticks / ~`40` minutes of continuous listening) (`BatteryHelper.PORTABLE_RADIO_MAX`).
* **Battery Drain**: Drains `20` ticks/second while held in Main Hand or Offhand with power ON (`RadioServerHandler`). Automatically shuts off when depleted.
* **Recharging**: Insert into a [Battery Charging Station](/items/battery_charger) (`80 V+` AC, `24` ticks/tick charge speed—about `100` seconds from `0%` to `100%`).

## GUI Controls

Right-clicking opens the shared **FM Radio Receiver** screen (`RadioScreen`):

* **`⏻` Power Button**: Toggles radio power ON / OFF.
* **Seek**: Automatically tunes to the next live FM broadcast (`>= 5%` quality) at your current location.
* **`+` / `-` & Slider (`88–108 MHz`)**: Adjusts frequency across `88.0–108.0 MHz` in `0.1 MHz` steps (default `97.3 MHz`).
* **`mute` & `V-` / `V+`**: Mutes/unmutes or adjusts volume (`0–5`, default `4`).
* **Signal Badge & RDS Bar**: Shows live signal `%`, interference warnings (`⚠`), station ID, program/ticker info, and current song title (`♪`).

## Technical Specs / Mechanics

* **Personal Listening Only**: Both media streams and live voicechat audio are routed exclusively to the holding player (`Attenuation.NONE` for static noise, personal stream position).
* **FM Quieting & Capture Effect**: Shares the same FM physics as the tabletop radio—clean audio at `70%+` quality without interference, tapering static below `70%`, and `1.9×` FM Capture Effect against co-channel / `±0.1 MHz` interference.
* **Outdoor Evaluation**: Evaluated at your player block position (`outdoor` when `skyAperture >= 0.72`).
* **Stack Size**: `1` (non-stackable).

## Related Pages

* [TV & Radio Reception](/guides/tv-radio-reception)
* [Wireless RF & Transmitters](/guides/wireless-rf)
* [FM Radio](/items/radio)
* [Battery Charging Station](/items/battery_charger)
* [Portable RF Field Meter](/items/rf_meter)
