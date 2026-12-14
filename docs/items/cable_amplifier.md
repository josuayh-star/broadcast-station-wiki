# CATV Signal Amplifier

<ItemCard id="cable_amplifier" />

## Overview & How to Use

The **CATV Signal Amplifier** (`cable_amplifier`) is a bidirectional coaxial trunk repeater for [Cable TV (CATV)](/guides/cable-tv) networks. Placed along long CATV runs, it restores attenuated cable signals before they sink into thermal noise.

1. Place the amplifier along a CATV trunk and connect **80V–350V AC** power to its two electrical terminals.
2. Wire both sides to valid CATV nodes ([Cable TV Modulators](/items/cable_broadcaster), [Cable Connectors](/items/cable_connector), other amplifiers, [Broadcast Line Breakers](/items/line_breaker), or [CRT TVs](/items/tv)) using [Standard Cable](/items/broadcast_cable) or [Coaxial Cable](/items/coaxial_cable).
3. **Right-click** with an empty hand to inspect active CATV channels and signal percentages passing through the amplifier.

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| Minimum Operating Voltage | **80.0 V AC** |
| Maximum Safe Voltage | **350.0 V** (overheats and explodes above 350V) |
| Electrical Resistance | **1,500.0 Ω** (~32.3 W at 220V) |
| Terminals | 2 AC terminals (Electro Energetics) |

::: warning Unpowered Trunk Cutoff
If the amplifier receives less than **80.0 V AC**, it **blocks all downstream CATV signal propagation** instead of passing it through passively.
:::

## Technical Specs & Mechanics

- **Bidirectional Symmetric Ports**: Both cable pins (`getPinOffset`) are directionless CATV trunk ports—signals can pass in either direction.
- **Boost Distance (`MAX_BOOSTABLE_SEGMENT_DISTANCE`)**: **110.0 effective meters**.
  - When incoming effective segment distance is `≤ 110.0 m`, the amplifier resets the segment distance to **0 m** (once per amplifier along a path).
  - When incoming effective segment distance exceeds `110.0 m`, the amplifier only subtracts **55.0 m** (`max(0, segDist - 55.0)`).
- **Noise Ceiling & Cascade Noise Figure**:
  - An amplifier cannot improve signal-to-noise ratio above the incoming signal's pre-amp quality (`noiseCeiling = min(prevCeiling, evalCatvCoaxQuality(preAmpSegDist))`).
  - Each amplifier stage adds a cascade noise penalty: `0.020 + (1.0 - preAmpEffectiveQuality) × 0.040`.
  - From the **4th amplifier onward** in a series chain, an additional **+0.030** (+3.0%) penalty is added per extra stage (`cascadePenalty` is capped at `0.88`).
- **CATV-Only Wiring**: In cable-connection validation, `cable_amplifier` is strictly a CATV bus device and cannot be wired directly to microphones or [Indoor PA Speakers](/items/pa_speaker).
- **Cable Retrieval**: Right-click with **Shears**, use a [Cable Cutter](/items/cable_cutter), or **Shift + Right-click** with a cable to detach all connected cables.

## Related Pages

- [Cable TV (CATV) Guide](/guides/cable-tv)
- [Cable TV Modulator](/items/cable_broadcaster)
- [Cable Connector](/items/cable_connector)
- [Broadcast Line Breaker](/items/line_breaker)
- [Coaxial Cable](/items/coaxial_cable)
- [Power & Electrical Specs](/getting-started/power)
