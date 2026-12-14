# FM Radio

<ItemCard id="radio" />

## Overview / How to Use

The **FM Radio** is a tabletop receiver block that tunes into terrestrial FM broadcasts across **`88.0–108.0 MHz`** and plays 3D spatial audio to nearby players. It also supports an external [TV Antenna](/items/tv_antenna) input and cable audio outputs to feed studio or PA systems.

1. Place the FM Radio on a desk or shelf.
2. **Power**: Connect **`80 V–350 V` AC** power, or run off its built-in **40-minute backup battery**. When AC power is present, the radio automatically recharges its internal battery.
3. *(Optional)* Wire a rooftop [TV Antenna](/items/tv_antenna) into the radio via [Standard Cable](/items/broadcast_cable) to boost reception range by `+40%` outdoors.
4. *(Optional)* Wire an output cable from the radio to downstream audio gear (such as a [Sound Mixer](/items/sound_mixer), [Broadcast Computer](/items/computer), or [Indoor PA Speaker](/items/pa_speaker) line) to rebroadcast or monitor an FM feed.
5. **`Right-click`** (empty hand) to open the **FM Radio Receiver** tuner screen; **`Shift + Right-click`** to toggle power ON/OFF.

## Power & Electrical Specs

* **AC Operating Voltage**: Minimum **`80 V` AC** (`MIN_AC_VOLTAGE`), maximum safe **`350 V`**.
* **Load Resistance**: **`2,400 Ω`** when powered ON; **`12,000 Ω`** when turned OFF.
* **Built-in Backup Battery**: **`48,000` ticks** (~`40` minutes unplugged operation; drains `1` tick/tick when powered ON without AC).
* **Auto Recharge**: When AC (`>= 80 V`) is connected, the internal battery charges at **`20` ticks/tick** (full recharge from `0%` in `2,400` ticks / `2` minutes).

## GUI Controls

Right-clicking opens the **FM Radio Receiver** screen (`RadioScreen`):

* **`⏻` Power Button**: Toggles radio power ON / OFF.
* **Seek**: Jumps to the next active FM station (`>= 5%` signal quality) at the radio's reception point.
* **Frequency LCD & `+` / `-` Buttons**: Displays tuned frequency (`88.0–108.0 MHz`, default `97.3 MHz`) and steps by `±0.1 MHz`.
* **`mute`**: Mutes or unmutes audio output.
* **Station & RDS Info Bar**: Displays the transmitting station name, scrolling program/ticker text, and song title (`♪ ...`), or `No Carrier (Static)`.
* **Tuning Slider (`88–108 MHz`)**: Drag directly across the FM band.
* **`V-` / `V+` Volume**: Adjusts volume from `0` to `5` (default `4`).
* **Footer Status**: Displays `Volume`, `AC (BAT %)` or `BAT %`, and `[ANT]` when an external antenna is connected.

## Technical Specs / Mechanics

* **FM Quieting & Static**:
  * `< 4%` / No carrier: Pure FM static.
  * `4%–39%`: Heavy static masking broadcast (`Red ●`).
  * `40%–69%`: Audible white noise tapering out toward `70%` (`Yellow ●`).
  * `70%+` (no interference): Full quieting, `0%` static (`Green ●`).
* **3D World Audio**: Audible within `6.0 + (volume / 5) × 22.0` blocks (up to `28` blocks at `5/5`), attenuated by walls (`AcousticHelper.getWallOcclusion`).
* **`POWERED` Block State**: Updates to reflect whether the radio is turned ON and has AC or battery power.

## Related Pages

* [TV & Radio Reception](/guides/tv-radio-reception)
* [Wireless RF & Transmitters](/guides/wireless-rf)
* [Portable FM Radio](/items/portable_radio)
* [TV Antenna](/items/tv_antenna)
* [Broadcast Transmitter](/items/transmitter)
