# Cable TV (CATV)

The **Cable TV (CATV)** system lets you distribute up to **13 multiplexed TV channels (CH 1–13)** over wired cables instead of terrestrial over-the-air (OTA) RF waves. Unlike OTA broadcasts, CATV signals are immune to weather/lightning storms and do not radiate into the air.

## Key Equipment

| Device | Role | Power Required |
| --- | --- | --- |
| [Cable TV Modulator](/items/cable_broadcaster) | Modulates a wired studio feed, antenna input, or OTA pickup onto CH 1–13 | **≥ 100V AC** (1,000 Ω, max 350V) |
| [Cable Connector](/items/cable_connector) | Directionless CATV splitter / junction hub (replaces legacy [CATV Coax Connector](/items/catv_connector)) | None |
| [CATV Signal Amplifier](/items/cable_amplifier) | Bidirectional trunk booster placed along long cable runs | **≥ 80V AC** (1,500 Ω, max 350V) |
| [Broadcast Line Breaker](/items/line_breaker) | Inline pass-through / cut-off switch (manual or via [Broadcast Computer](/items/computer)) | None |
| [CRT TV](/items/tv) | Switches automatically to Cable mode when wired to a CATV bus | **≥ 100V AC** (1,000 Ω, max 350V) |

## Building a CATV Network

1. **Set Up the Headend**: Place a [Cable TV Modulator](/items/cable_broadcaster) and supply it with **100V–350V AC** power.
2. **Feed a Program**:
   - **Wired Line**: Connect a studio source (e.g., [Studio Camera](/items/camera), [Video Switcher](/items/video_switcher), [Broadcast Computer](/items/computer), [VCR Deck](/items/vcr), or [Broadcast Receiver](/items/broadcast_receiver)) into the modulator's input.
   - **Antenna / OTA Pickup**: Connect a [TV Antenna](/items/tv_antenna) to the modulator's input, or open its GUI and switch to **Input: OTA Air Pickup** to re-broadcast an existing wireless channel (**CH 1–13**) onto a CATV channel.
3. **Assign an Output Channel**: Right-click the [Cable TV Modulator](/items/cable_broadcaster) with an empty hand to select its output channel (**CH 1–13**). Multiple modulators can share the same CATV cable bus as long as they use **different channels**.
4. **Distribute & Split**: Wire from the modulator through [Cable Connectors](/items/cable_connector), [CATV Signal Amplifiers](/items/cable_amplifier), and [Broadcast Line Breakers](/items/line_breaker) using [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable).
5. **Connect TVs**: Wire the CATV bus to each [CRT TV](/items/tv). Once connected to a CATV node, the TV automatically switches to **Cable mode** and receives only multiplexed CATV channels (**CH 1–13**), ignoring terrestrial OTA and storms.

::: warning Channel Collisions
If two or more powered [Cable TV Modulators](/items/cable_broadcaster) feed active broadcasts on the **same channel** into the same connected CATV network, they collide and produce **co-channel interference** (static snow noise).
:::

## Cable Types, Attenuation & Splitters

CATV signal quality depends on the **effective cable distance** (`segDist`) from the modulator (or last powered amplifier) to the receiver:

### Cable Distance Multipliers

| Cable | Effective Distance Multiplier | Clean Reach (`≥ 91%` quality) |
| --- | --- | --- |
| [Standard Cable](/items/broadcast_cable) | `1.0x` (1 physical block = 1 effective m) | **64 m** (`28 m` at 100%) |
| [Coaxial Cable](/items/coaxial_cable) | `0.5x` (2 physical blocks = 1 effective m) | **128 m** (`56 m` at 100%) |

### Coaxial Attenuation Curve

- **0 – 28 effective m**: **100%** signal quality (`1.0`).
- **28 – 64 effective m**: Gentle roll-off from **100%** down to **91%** (`0.91`).
- **64 – 125+ effective m**: Rapid drop into thermal noise from **91%** at 64 m down to **4%** (`0.04`) at `≥ 125` effective m.

### Passive Splitter Insertion Loss

Every time a CATV node splits an incoming line into **2 or more** outgoing branches, passive insertion loss is added as extra effective cable meters:

| Outgoing Branches | Added Effective Distance |
| --- | --- |
| 1 branch (pass-through) | `+0 m` |
| 2 branches (2-way split) | `+20 m` (-3.5 dB equivalent) |
| 3 branches (3-way split) | `+34 m` |
| `N ≥ 3` branches | `+(20 + (N - 2) × 14) m` |

## Signal Amplification & Cascading

Place a [CATV Signal Amplifier](/items/cable_amplifier) (supplied with **80V–350V AC**) along long trunks to extend reach:

- **Boost Window**: If the incoming effective segment distance is `≤ 110.0 m`, the amplifier resets the segment distance back to `0 m`. If `> 110.0 m`, it only subtracts `55.0 m`.
- **Unpowered Cutoff**: An unpowered amplifier (`< 80V AC`) **blocks** downstream CATV signal propagation completely.
- **Noise Ceiling & Cascade Penalty**: Amplifiers reset cable reach, but they **cannot raise quality above the incoming pre-amp noise ceiling** and each stage adds a noise figure penalty:
  - Base step penalty: `2.0% + (1 - preAmpQuality) × 4.0%`
  - **4th+ amplifier in series**: adds an extra **+3.0%** penalty per additional stage (`cascadePenalty` capped at `88%`).

::: tip Diagnostics & Advancements
- **Shift + Right-click** any [Cable TV Modulator](/items/cable_broadcaster), [CATV Signal Amplifier](/items/cable_amplifier), or CATV-linked [Cable Connector](/items/cable_connector) with an empty hand to inspect active channels and signal percentages on that bus.
- Placing a [Cable TV Modulator](/items/cable_broadcaster) grants the **Wired Up** advancement.
- Receiving an interfered or degraded (`< 85%`) CATV signal on a TV grants the **Money Down the Drain** advancement.
:::

## Related Pages

- [Cable TV Modulator](/items/cable_broadcaster)
- [CATV Signal Amplifier](/items/cable_amplifier)
- [CATV Coax Connector (Legacy)](/items/catv_connector)
- [Broadcast Line Breaker](/items/line_breaker)
- [Cables, Connectors & Tools](/guides/cables-and-tools)
- [TV & Radio Reception](/guides/tv-radio-reception)
- [Power & Electrical Specs](/getting-started/power)
