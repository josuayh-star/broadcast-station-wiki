# TV & Radio Reception

Viewers and listeners can tune into terrestrial VHF TV, CATV cable broadcasts, and FM radio using [CRT TVs](/items/tv), [TV Antennas](/items/tv_antenna), [FM Radios](/items/radio), and [Portable FM Radios](/items/portable_radio).

---

## CRT TV Reception

The [CRT TV](/items/tv) requires **`100 V`–`350 V` AC** power (`1,000 Ω` active load, `500,000 Ω` standby load).

### Channels & Controls

* **Broadcast Channels (`CH 1–13`)**: Receives over-the-air VHF broadcasts (or multiplexed Cable TV channels when wired to a CATV network).
* **VCR Channel (`CH 14`)**: Automatically unlocks when a [VCR Deck](/items/vcr) is placed directly beneath the TV, horizontally adjacent to it, or wired directly to its input.
* **Interactions (Empty Hand)**:
  * **`Shift + Right-click`**: Toggle TV Power ON / OFF.
  * **`Right-click` (when OFF)**: Turns the TV ON.
  * **`Right-click` Upper Screen (`Y >= 0.35`)**: Cycle channels (`CH 1–13`, or `1–14` with VCR).
  * **`Right-click` Lower Bezel (`Y < 0.35`)**: Cycle volume (`Mute`, `20%`, `40%`, `60%`, `80%`, `100%`).
  * **`Shears + Right-click`**: Cut and retrieve connected antenna or video cables.

### TV Input Modes

1. **Built-In / Local Antenna**: By default, the TV evaluates VHF signals at its own block position. Placing a `Lightning Rod`, `Iron Bars`, `Chain`, or [TV Antenna](/items/tv_antenna) `1–2` blocks directly above the TV acts as a local mast.
2. **External Rooftop [TV Antenna](/items/tv_antenna)**: Wire a rooftop [TV Antenna](/items/tv_antenna) to the TV with [Standard Cable](/items/broadcast_cable) (or through connectors). Reception is evaluated at the antenna's position instead of indoors; an outdoor antenna (`skyAperture >= 0.85`) grants a **`+40%` (`1.40×`)** effective range boost and avoids indoor wall/roof attenuation.
3. **CATV Cable / Direct Studio Input**: Wiring a [Cable TV Modulator](/items/cable_broadcaster) or CATV line into the TV automatically puts it in **CATV Cable Mode**, locking it to multiplexed CATV channels (unaffected by rain, thunder, or lightning EMP). Wiring a studio source directly (such as a camera or switcher) plays that direct feed.

### TV Signal Quality & Static Thresholds

| `SIGNAL` State | Quality (`0–100%`) | Picture & Sound Behavior |
| --- | --- | --- |
| `0` | Power OFF | Screen off, no audio |
| `1` | `< 4%` or Total Interference | Snow / no carrier; full static audio |
| `2` | `4%` – `24%` | Weak noisy picture; static audio |
| `3` | `25%` – `54%` | Good picture with light noise; static audio |
| `4` | `55%` – `100%` | Clear picture; static audio fades out completely once signal quality reaches **`85%+`** (and mic audio quality `>= 80%`) |

TV audio is audible up to `6.0 + (volume / 5) × 26.0` blocks (`32` blocks at `100%` volume) and is muffled by intervening walls.

---

## FM Radio Reception

Both the tabletop [FM Radio](/items/radio) and [Portable FM Radio](/items/portable_radio) tune across **`88.0–108.0 MHz`** in `0.1 MHz` steps (default `97.3 MHz`).

### Tabletop FM Radio vs. Portable FM Radio

| Feature | [FM Radio](/items/radio) (Tabletop Block) | [Portable FM Radio](/items/portable_radio) (Handheld Item) |
| --- | --- | --- |
| **Power Source** | **`80 V–350 V` AC** (`2,400 Ω`) + built-in backup battery (`48,000` ticks / ~`40 min`); AC recharges internal battery at `20×` speed (~`2 min` full charge) | Built-in rechargeable battery only (`48,000` ticks / ~`40 min`); recharge at a [Battery Charging Station](/items/battery_charger) |
| **Audio Scope** | 3D world audio audible to nearby players (`6`–`28` blocks depending on volume, attenuated by walls) | **Personal audio** heard only by the player holding it in Main Hand or Offhand |
| **External Antenna** | Supports wired [TV Antenna](/items/tv_antenna) input for outdoor `+40%` range boost | Uses player's current position & sky aperture |
| **Cable Output** | Can output received audio via cable to studio devices / PA chains | None |
| **Quick Controls** | `Right-click`: Open tuner GUI · `Shift + Right-click`: Toggle power | `Right-click`: Open tuner GUI |

### FM Tuner GUI Controls

* **Power (`⏻`)**: Turn radio ON / OFF.
* **Seek**: Automatically jumps to the next active FM station with at least `5%` (`0.05`) signal quality.
* **`+` / `-` & Frequency Slider**: Step by `0.1 MHz` or drag across `88.0–108.0 MHz`.
* **`mute`**: Mute/unmute audio without powering off.
* **`V-` / `V+`**: Adjust volume (`0` to `5`).
* **RDS Display**: Shows the transmitting station name, scrolling program/ticker message, and current song title (`♪`).

### FM Quieting & Static Thresholds

FM radio implements **full quieting** and the **FM Capture Effect**:

| Signal Quality | GUI Indicator | Audio & Static Behavior |
| --- | --- | --- |
| No carrier / `< 4%` | `NO SIGNAL` (Gray) | Pure FM static (`1.0` noise) |
| `4%` – `39%` | Red `●` (`< 40%`) | Heavy static masking the broadcast |
| `40%` – `59%` | Yellow `●` | Moderate white noise audible behind audio |
| `60%` – `69%` | Yellow `●` | Light hiss tapering down as signal nears `70%` |
| `70%+` (no interference) | Green `●` | **Clean reception** (`0%` static noise) |
| Co-channel / `±0.1 MHz` | Amber `⚠` | Interference crackle unless dominant carrier is `>= 1.9×` stronger (FM Capture Effect) |

---

## Improving Poor Reception

1. **Mount a [TV Antenna](/items/tv_antenna) Outdoors**: Place an antenna on the roof with clear sky access and run a cable down to your [CRT TV](/items/tv) or [FM Radio](/items/radio).
2. **Use the [Portable RF Field Meter](/items/rf_meter)**: Hold it outdoors and indoors to measure exact `%` signal levels, identify interference collisions, and follow the directional arrow toward the transmitter.
3. **Avoid Metal & Dense Stone Walls**: Metal blocks (`36 m` equivalent loss each) and stone/concrete (`20 m` each) heavily block VHF TV; windows (`3.5 m`) and doorways let signals through via sky aperture diffraction.
4. **Add a [Broadcast Relay](/items/relay_station) or Switch to [Cable TV (CATV)](/guides/cable-tv)**: Relays extend coverage beyond hills or long distances onto a clean channel, while CATV networks are completely immune to rain, storms, and lightning EMP.

---

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [Cable TV (CATV)](/guides/cable-tv)
* [CRT TV](/items/tv)
* [TV Antenna](/items/tv_antenna)
* [FM Radio](/items/radio)
* [Portable FM Radio](/items/portable_radio)
* [Portable RF Field Meter](/items/rf_meter)
