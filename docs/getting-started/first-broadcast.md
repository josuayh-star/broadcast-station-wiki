# Your First Broadcast

This guide walks through building a basic live TV broadcast from studio capture to living-room reception, matching the in-game **Basic TV Broadcasting** and **TV & Antenna Reception** Ponder scenes.

## What You Need

1. [Studio Camera](/items/camera) × 1
2. [Broadcast Transmitter](/items/transmitter) × 1
3. [CRT TV](/items/tv) × 1
4. [TV Antenna](/items/tv_antenna) × 1 *(recommended for stronger RF reception)*
5. [Standard Cable](/items/broadcast_cable) × 2–4 *(or [Cable Connector](/items/cable_connector) for long studio runs)*
6. **Create: Electro Energetics** power supply (100V–350V AC for studio gear and TV; 80V–35,000V AC for the transmitter depending on tier)

> Want to switch between multiple cameras or add microphones? Check [Video Production](/guides/video-production) and [Audio & Sound](/guides/audio) after finishing this setup.

## Step 1: Power the Studio Gear

Using Create: Electro Energetics wires, connect AC power to the two terminals on:
- The [Studio Camera](/items/camera) (**100V–350V AC**, operates at ~48.4W @ 220V).
- The [Broadcast Transmitter](/items/transmitter) (**>= 80V / 120V AC** depending on load; rated up to **35,000V AC** for high-power substation feeds).

## Step 2: Wire Camera to Transmitter

1. Hold [Standard Cable](/items/broadcast_cable) in your hand.
2. Right-click the [Studio Camera](/items/camera) (output) and then right-click the [Broadcast Transmitter](/items/transmitter) (input).
3. *(Optional)* If you have a [Desk Microphone](/items/desk_mic) or [Ceiling Microphone](/items/ceiling_mic), route it into a [Sound Mixer](/items/sound_mixer) first, then wire the Sound Mixer's output into the Transmitter (or into a [Video Switcher](/items/video_switcher)'s dedicated `AUDIO IN` port)—microphones cannot be wired directly to a transmitter or switcher.
4. Use [Cable Connector](/items/cable_connector) blocks along walls or ceilings if the run exceeds a single cable span.

## Step 3: Tune & Activate the Transmitter

1. Right-click the [Broadcast Transmitter](/items/transmitter) to configure its **Channel** (VHF TV **CH 1–13**) and **RF Power Tier** (**100W** to **100kW** in TV mode).
2. Make sure the Transmitter is powered and receiving signal from the Camera—its status will switch to **ON AIR** (`LIVE On-Air`).

## Step 4: Set Up the CRT TV & Antenna

1. Place a [CRT TV](/items/tv) and wire **100V–350V AC** power to its electrical terminals.
2. *(Recommended)* Place a [TV Antenna](/items/tv_antenna) outdoors or on a rooftop and connect it to the TV's antenna input using [Standard Cable](/items/broadcast_cable).
3. **Shift + Right-click** the upper screen of the TV to power it on.
4. **Right-click** the TV screen to cycle through VHF channels until it matches your Transmitter's channel!

## Next Steps

- [Video Production](/guides/video-production) — Add a [Video Switcher](/items/video_switcher), [Switcher Remote](/items/switcher_remote), and [Studio Chroma Key Screen](/items/chroma_key_screen).
- [Wireless RF & Transmitters](/guides/wireless-rf) — Learn about power tiers, range, [Broadcast Relay](/items/relay_station), and co-channel interference.
- [Tapes & 24h Automation](/guides/tapes-and-automation) — Automate broadcasts with the [Broadcast Computer](/items/computer) and [VCR Deck](/items/vcr).
