# Power & Electrical Specs

Broadcast Station integrates directly with **Create: Electro Energetics**. Almost every active studio block, transmitter, receiver, and charger simulates realistic resistance ($\Omega$) and thermal limits—meaning undervoltage prevents operation, and **overvoltage causes overheating, smoke, and explosions** (triggering the *Technical Difficulties* advancement).

## Voltage Tiers

### Standard Studio & Consumer Equipment (100V–350V AC)
Most studio and home appliances are designed for standard **220V AC** lines. They have a **maximum safe voltage of 350V AC**. Supplying more than 350V builds up heat until the block smokes and explodes.

### Low-Threshold Appliances (80V–350V AC)
Some utility blocks operate down to **80V AC** (still capped at **350V AC** max):
- [CATV Signal Amplifier](/items/cable_amplifier)
- [Battery Charging Station](/items/battery_charger)
- [FM Radio](/items/radio) *(also has an internal rechargeable battery)*

### High-Power RF Towers (up to 35,000V / 30,000V AC)
- [Broadcast Transmitter](/items/transmitter): Supports up to **35,000V AC** (35kV industrial substation feeds) to drive 10kW–100kW RF power tiers without tripping low-voltage lines. Minimum threshold is **80V AC** (120V nominal minimum in `TransmitterBlockEntity.MIN_OPERATING_VOLTAGE`).
- [Broadcast Relay](/items/relay_station): Supports up to **30,000V AC** (30kV).

## Complete Electrical Reference Table

Values below are taken directly from each device's `SimulatedDeviceType` and `BlockEntity` implementation in `1.2.0beta4`:

| Device | Min Operating Voltage | Max Safe Voltage | Resistance ($\Omega$) | Nominal Load (@ 220V unless noted) |
| --- | --- | --- | --- | --- |
| [Studio Camera](/items/camera) | 100V | 350V | 1000 Ω | ~48.4W |
| [CRT TV](/items/tv) | 100V | 350V | 1000 Ω (500,000 Ω standby) | ~48.4W (ON) / ~0.1W (Standby) |
| [Broadcast Computer](/items/computer) | 100V | 350V | 500 Ω | ~96.8W |
| [Tape Deck](/items/mc_player) | 100V | 350V | 1000 Ω | ~48.4W |
| [Auto Ticker](/items/auto_ticker) | 100V | 350V | 1000 Ω | ~48.4W |
| [Broadcast Receiver](/items/broadcast_receiver) | 100V | 350V | 800 Ω | ~60.5W |
| [Broadcast Field Transmitter](/items/field_transmitter) | 100V | 350V | *Dynamic / BlockEntity* | ~96.8W tooltip nominal |
| [Cable TV Modulator](/items/cable_broadcaster) | 100V | 350V | 1000 Ω | ~48.4W |
| [CATV Signal Amplifier](/items/cable_amplifier) | 80V | 350V | 1500 Ω | ~32.3W |
| [FM Radio](/items/radio) | 80V (or battery) | 350V | 2400 Ω (12,000 Ω off) | ~20.2W |
| [Battery Charging Station](/items/battery_charger) | 80V | 350V | 800 Ω active / bays (min 250 Ω, 8000 Ω standby) | ~60.5W (1 bay) |
| [News Anchor Teleprompter](/items/teleprompter) | 100V | 350V | 1200 Ω | ~40.3W |
| [Studio & Stage Ceiling Light](/items/studio_light) | 100V | 350V | 600 Ω active (400–3000 Ω scaled by brightness, 8000 Ω standby) | ~80.7W |
| [Lighting Control Console](/items/lighting_controller) | 100V | 350V | 1500 Ω | ~32.3W |
| [Studio Sound Effects Pad](/items/sound_pad) | 100V | 350V | 1200 Ω | ~40.3W |
| [Indoor PA Speaker](/items/pa_speaker) | *70V/100V via cable* | 350V | 1200 Ω | Driven over audio cable from studio sources / mixers |
| [Broadcast Transmitter](/items/transmitter) | 80V–120V | 35,000V | Dynamic by RF Tier (5000 Ω standby) | 25W – 165,000W grid load |
| [Broadcast Relay](/items/relay_station) | 80V | 30,000V | Dynamic by RF Tier (5000 Ω default) | Scales by RF Tier |

## Passive / Non-AC Devices

The following blocks do **not** require Electro Energetics AC terminals:
- [Video Switcher](/items/video_switcher), [VCR Deck](/items/vcr), [Tape Workbench](/items/tape_workbench), [ON AIR Sign](/items/on_air_sign), [Studio Timer](/items/studio_timer)
- [Desk Microphone](/items/desk_mic), [Ceiling Microphone](/items/ceiling_mic), [Sound Mixer](/items/sound_mixer)
- [TV Antenna](/items/tv_antenna), [Studio Chroma Key Screen](/items/chroma_key_screen)
- [Cable Connector](/items/cable_connector), [2-Channel Cable Connector](/items/multi_connector_2), [4-Channel Cable Connector](/items/multi_connector_4), [Broadcast Line Breaker](/items/line_breaker)
- [Indoor PA Speaker](/items/pa_speaker) *(receives 70V/100V constant-voltage drive over audio cables without separate AC wires; note that while the in-game Ponder scene depicts a CATV Signal Amplifier, actual cable rules restrict `cable_amplifier` to CATV networks)*

## Battery-Powered Handheld & Portable Gear

Handheld gear runs on internal rechargeable ticks and is recharged inside the [Battery Charging Station](/items/battery_charger). See [Field Reporting & Batteries](/guides/field-reporting) for exact capacities and charging rates.
