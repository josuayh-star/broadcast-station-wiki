# Troubleshooting & FAQ

Common issues and exact in-game error messages explained.

## Power & Electrical Issues

### `No Electrical Power (<100V)` / `No AC Power (<80V)`
- Your device is below its minimum AC operating voltage. Most studio devices require **100V–350V AC** (amplifiers, battery chargers, and AC-mode radios operate down to **80V AC**; transmitters need **80V–120V+** depending on RF tier).
- Check your Create: Electro Energetics generator, transformer ratio, and wire connections to both terminals on the block.

### Equipment Smoked and Exploded (*Technical Difficulties*)
- Voltage exceeded **350V AC** on standard studio/consumer gear (or **30,000V** on a [Broadcast Relay](/items/relay_station), or **35,000V** on a [Broadcast Transmitter](/items/transmitter)).
- Use an Electro Energetics transformer to step voltage down to **220V AC** for studio equipment.

## Cabling & Signal Routing

### `Cannot connect Output to Output` / `Cannot connect Input to Input`
- Broadcast Station cables are directional: always connect an **Output** terminal to an **Input** terminal.

### `Signal loop detected`
- You wired a device's output back into itself (directly or through connectors/mixers). Break the cycle with the [Cable Cutter](/items/cable_cutter).

### `All lines occupied` / `All inputs occupied`
- The [Broadcast Computer](/items/computer) supports **10 lines (`LINE 1–10`)**, the [Video Switcher](/items/video_switcher) supports **8 video inputs + 1 AUDIO IN**, and the [Sound Mixer](/items/sound_mixer) supports **8 microphone/audio inputs**.

### `Sound Mixer inputs only accept microphones` / `Needs Sound Mixer`
- Microphones must be routed through a [Sound Mixer](/items/sound_mixer) before connecting into studio gear that expects a mixed audio feed, and the Sound Mixer's channel inputs only accept microphones or audio lines.

### `Must connect to a Relay Station` / `Relay only accepts TV Antenna`
- The [Broadcast Relay](/items/relay_station) only accepts [TV Antenna](/items/tv_antenna) input connections to receive an incoming RF feed for rebroadcasting.

## Wireless & Reception Issues

### TV shows `No Signal`, `Weak Signal`, or `Heavy Static`
- Ensure the [Broadcast Transmitter](/items/transmitter) is powered, set to the **same VHF channel (CH 1–13)** as the TV, and has enough **RF Power Tier** for the distance.
- Place a [TV Antenna](/items/tv_antenna) higher outdoors and wire it to the TV.
- If two transmitters share the same channel in range, **co-channel interference** occurs—use the [Portable RF Field Meter](/items/rf_meter) to inspect channel occupancy and signal strength, or wire the TV to a [Cable TV Modulator](/items/cable_broadcaster) bus so it automatically switches to **Cable (CATV)** mode.

### Handheld Wireless Camera/Mic says `Out of range` or `No receiver bound`
- **Shift + Right-click** a [Broadcast Receiver](/items/broadcast_receiver) (or [Broadcast Field Transmitter](/items/field_transmitter) for field relay) with the wireless device to pair it first.
- Check battery level and recharge in a [Battery Charging Station](/items/battery_charger).

## Custom Tapes & Audio

### Custom `.mp4` / `.mp3` files don't show up on the Tape Workbench
- Place files in the `broadcast_media/` folder in your Minecraft instance directory and restart or reopen the [Tape Workbench](/items/tape_workbench) so `TapeMediaManager` can detect/convert them.

### Players' voices aren't heard through Microphones
- Live player voice capture requires the optional **Simple Voice Chat** mod to be installed on both server and client.
