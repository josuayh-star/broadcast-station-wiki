# TV Antenna

<ItemCard id="tv_antenna" />

## Overview / How to Use

The **TV Antenna** is a passive Yagi-style rooftop antenna that picks up over-the-air VHF TV (`CH 1–13`) and FM Radio (`88.0–108.0 MHz`) broadcasts from an unobstructed outdoor location and feeds them down to indoor receivers.

1. Place the TV Antenna outdoors—ideally on a roof with open sky access—facing toward your area's broadcast tower (note: the antenna itself evaluates omnidirectional reception at its block position).
2. Connect the antenna to any supported receiver using [Standard Cable](/items/broadcast_cable) (supports pass-through [Cable Connectors](/items/cable_connector), [Multi-Channel Connectors](/items/multi_connector_4), [ON AIR Signs](/items/on_air_sign), or [Studio Timers](/items/studio_timer)):
   * **[CRT TV](/items/tv)**: Wires into the TV's dedicated antenna port.
   * **[FM Radio](/items/radio)**: Wires into the tabletop radio's external antenna jack.
   * **[Broadcast Relay](/items/relay_station)**: Provides the required RF input feed for channel reassignment and retransmission.
3. **`Right-click`** the antenna with an empty hand to inspect all detectable VHF channels, their `%` signal strengths (or collision status), whether it qualifies as `[Rooftop/Outdoor +40%]` or `[Indoor Shielded]`, and how many devices are linked.
4. **`Shears + Right-click`** to cut and retrieve all connected output cables.

## Technical Specs / Mechanics

* **No Electrical Power Required**: Completely passive component.
* **Outdoor Sky Aperture Boost (`+40%`)**:
  * Considered **outdoor** when `skyAperture >= 0.72` (clear sky directly above, skylight within `2` blocks, or open window/doorway within `2` blocks).
  * Grants a **`1.40×` (`+40%`)** effective range multiplier to wired [CRT TVs](/items/tv) and [FM Radios](/items/radio) when `skyAperture >= 0.85` (for FM Radio, the external antenna input check uses `>= 0.80` for outdoor status and `>= 0.85` for the `+40%` booster).
* **Multi-Target Distribution**: One TV Antenna can feed multiple downstream devices via multiple connections or connectors.
* **Mast Bonus on Transmitters**: Placing a TV Antenna `1–3` blocks directly above a [Broadcast Transmitter](/items/transmitter) or [Broadcast Relay](/items/relay_station) also grants the transmitter's `+35%` mast range bonus.
* **Restriction**: Cannot be wired as an input to a standard [Broadcast Transmitter](/items/transmitter) (`Must connect to a Relay Station`).

## Related Pages

* [TV & Radio Reception](/guides/tv-radio-reception)
* [Wireless RF & Transmitters](/guides/wireless-rf)
* [CRT TV](/items/tv)
* [FM Radio](/items/radio)
* [Broadcast Relay](/items/relay_station)
