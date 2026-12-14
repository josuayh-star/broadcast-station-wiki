# Cable TV (CATV)

**Cable TV (CATV)** lets you send up to **13 TV channels (CH 1–13)** over wired cables instead of wireless airwaves. Unlike over-the-air broadcasts, cable TV is immune to weather and lightning storms and does not leak signal into the air.

<WiringDiagram id="cable-tv" />

## Key Equipment

| Device | Role | Power |
| --- | --- | --- |
| [Cable TV Modulator](/items/cable_broadcaster) | Puts a studio feed, antenna, or OTA pickup onto CH 1–13 | **100–350V AC** |
| [Cable Connector](/items/cable_connector) | Splits or joins CATV cables in any direction | None |
| [CATV Signal Amplifier](/items/cable_amplifier) | Boosts weakened signals along long cable trunks | **80–350V AC** |
| [Broadcast Line Breaker](/items/line_breaker) | Cuts or passes cable signals manually or via computer | None |
| [CRT TV](/items/tv) | Switches to **Cable mode** automatically when wired to CATV | **100–350V AC** |

## Setting Up a CATV Network

1. **Power the Headend**: Place a [Cable TV Modulator](/items/cable_broadcaster) and supply **100–350V AC**.
2. **Connect a Source**: Wire a [Studio Camera](/items/camera), [Video Switcher](/items/video_switcher), [Broadcast Computer](/items/computer), [VCR Deck](/items/vcr), [Broadcast Receiver](/items/broadcast_receiver), or [TV Antenna](/items/tv_antenna) into its input—or open its menu and switch to **Input: OTA Air Pickup** to relay a wireless channel.
3. **Pick a Channel**: Right-click the modulator with an empty hand to choose its output channel (**CH 1–13**). Multiple modulators can share one cable network if they use **different channels**.
4. **Run Your Cables**: Wire out using [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable) through [Cable Connectors](/items/cable_connector), [CATV Signal Amplifiers](/items/cable_amplifier), and [Broadcast Line Breakers](/items/line_breaker).
5. **Connect TVs**: Wire the cable line to each [CRT TV](/items/tv). Connected TVs switch automatically to **Cable mode** and receive **CH 1–13** over the wire.

::: warning Channel Collisions
If two active [Cable TV Modulators](/items/cable_broadcaster) transmit on the **same channel** into the same connected cable network, they collide and cause static snow interference.
:::

## Cable Reach, Splitters & Amplifiers

- **Cable Reach**: [Standard Cable](/items/broadcast_cable) carries a clean picture up to **~64m**, while [Coaxial Cable](/items/coaxial_cable) doubles that clean reach to **~128m**. Use Coaxial Cable for main trunks between buildings.
- **Splitter Loss**: Splitting one line into multiple branches at a [Cable Connector](/items/cable_connector) weakens the signal faster—the more branches you split off one junction, the shorter your remaining cable reach becomes.
- **Amplifying Long Runs**: Place a powered (`80–350V AC`) [CATV Signal Amplifier](/items/cable_amplifier) along long trunks before the picture gets snowy. Avoid chaining too many amplifiers in a row or static noise builds up, and remember an unpowered amplifier blocks the signal completely.
- **Quick Signal Check**: **Shift + Right-click** any modulator, amplifier, or CATV-linked connector with an empty hand to view active channels and signal percentages.

## Related

- [Cable TV Modulator](/items/cable_broadcaster)
- [CATV Signal Amplifier](/items/cable_amplifier)
- [Broadcast Line Breaker](/items/line_breaker)
- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [TV & Radio Reception](/guides/tv-radio-reception)
