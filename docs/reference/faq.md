# Troubleshooting & FAQ

## Power Problems

### Device says `No Electrical Power` or won't turn on
- Check that your Electro Energetics line supplies at least **100V AC** (or **80V AC** for amplifiers, battery chargers, radios, and transmitters) and connects to both terminals on the block.

### Equipment smoked and exploded
- Voltage went over **350V AC** on standard studio/home gear (or over **30kV** on a Relay / **35kV** on a Transmitter). Step your power down to **220V AC** using a transformer.

## Wiring & Connections

### `Cannot connect Output to Output` / `Input to Input`
- Studio cables flow one way: always click an **Output** first, then an **Input**.

### `Signal loop detected`
- You wired a device's output back into itself. Cut the loop with a [Cable Cutter](/items/cable_cutter).

### `Needs Sound Mixer`
- Microphones must go through a [Sound Mixer](/items/sound_mixer) before connecting to a [Video Switcher](/items/video_switcher) or [Broadcast Transmitter](/items/transmitter).

### `Relay only accepts TV Antenna`
- A [Broadcast Relay](/items/relay_station) can only receive input from a [TV Antenna](/items/tv_antenna), not directly from cameras.

## Signal & Reception

### TV shows `No Signal` or heavy static
- Confirm the [Broadcast Transmitter](/items/transmitter) has power, matches the TV's **CH 1–13**, and has enough power tier for the distance.
- Place a [TV Antenna](/items/tv_antenna) outdoors on a roof and wire it to the TV.
- If two transmitters share the same channel nearby, check with a [Portable RF Field Meter](/items/rf_meter) and change one channel—or switch to wired [Cable TV](/guides/cable-tv).

### Wireless camera or mic says `Out of range` or `No receiver bound`
- **Right-click** (or **Shift + Right-click** with bodypack) a [Broadcast Receiver](/items/broadcast_receiver) or [Broadcast Field Transmitter](/items/field_transmitter) first to pair it.
- Check battery level and recharge in a [Battery Charging Station](/items/battery_charger).

## Tapes & Voice Chat

### My `.mp4` / `.mp3` files don't appear on the Tape Workbench
- Put them inside the `broadcast_media/` folder in your Minecraft game folder and reopen the [Tape Workbench](/items/tape_workbench).

### Players' voices aren't broadcast through microphones
- Live player voice requires **Simple Voice Chat** to be installed on both server and client.
