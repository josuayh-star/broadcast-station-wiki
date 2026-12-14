# Wireless RF & Transmitters

Broadcast Station models two distinct wireless radio-frequency (RF) systems:

1. **Public Terrestrial Broadcast RF** — [Broadcast Transmitters](/items/transmitter) and [Broadcast Relays](/items/relay_station) transmit VHF Television (`CH 1–13`) or FM Radio (`88.0–108.0 MHz`) to [CRT TVs](/items/tv), [TV Antennas](/items/tv_antenna), [FM Radios](/items/radio), and [Portable FM Radios](/items/portable_radio).
2. **ENG Field Wireless Links** — [Broadcast Field Transmitters](/items/field_transmitter) and [Portable Broadcast Transmitters](/items/portable_transmitter) bridge wireless cameras and microphones back to a studio [Broadcast Receiver](/items/broadcast_receiver) on a separate ENG band.

Use the [Portable RF Field Meter](/items/rf_meter) at any time to inspect local VHF/FM signal strength, detect co-channel interference, and locate the strongest transmitter.

---

## Terrestrial Broadcast Bands

| Band | Channels / Range | Carrier Behavior | Primary Receivers |
| --- | --- | --- | --- |
| **VHF TV** | `CH 1` – `CH 13` | Wideband video + audio; more sensitive to indoor attenuation, rain/storms, and co-channel interference | [CRT TV](/items/tv), [TV Antenna](/items/tv_antenna), [Broadcast Relay](/items/relay_station) |
| **FM Radio** | `88.0` – `108.0 MHz` (`0.1 MHz` steps) | Narrowband audio (`1.45×` base range vs TV); `10 kW` max ERP cap; better indoor/wall penetration and **FM Capture Effect** | [FM Radio](/items/radio), [Portable FM Radio](/items/portable_radio), [Broadcast Relay](/items/relay_station) |

---

## Transmitter Power Tiers & Electrical Load

Both the [Broadcast Transmitter](/items/transmitter) and [Broadcast Relay](/items/relay_station) draw dynamic electrical power from the Electro Energetics grid based on the selected RF power tier:

$$R = \text{clamp}\left(\frac{V^2}{P_{\text{grid}}},\; 2.0\;\Omega,\; 50{,}000.0\;\Omega\right)$$

When line voltage is below `60 V`, the device drops to a `5,000 Ω` standby load. Operating RF output requires at least **`80 V`** (`MIN_OPERATING_VOLTAGE`): between `80 V` and `110 V`, radiated power scales down smoothly along a brownout curve (`0.15×` to `1.0×`), and an undersized power grid that sags under load proportionally reduces actual radiated RF watts.

### TV Mode Power Tiers

| Tier | RF Output | Base Range (TV) | Grid Load |
| --- | --- | --- | --- |
| `100 W` | `100 W` | `85 m` | `220 W` |
| `1 kW` *(Default)* | `1,000 W` | `320 m` | `2,000 W` |
| `10 kW` | `10,000 W` | `1,200 m` | `18,000 W` |
| `50 kW` | `50,000 W` | `4,200 m` | `85,000 W` |
| `100 kW` | `100,000 W` | `8,500 m` | `165,000 W` |

### FM Radio Mode Power Tiers

FM Radio mode is capped at **`10 kW`** (`FM_MAX_RF_WATTS`), and its narrowband propagation multiplies base range by **`1.45×`** (clamped between `12 m` and `4,000 m` before mast/height bonuses; TV is clamped to `12 m`–`16,000 m`).

| Tier | RF Output | Base Range (FM, `1.45×`) | Grid Load |
| --- | --- | --- | --- |
| `10 W` | `10 W` | ~`33 m` (`22.6 m × 1.45`) | `25 W` |
| `50 W` | `50 W` | ~`83 m` (`57.1 m × 1.45`) | `110 W` |
| `100 W` | `100 W` | ~`123 m` (`85.0 m × 1.45`) | `220 W` |
| `300 W` | `300 W` | ~`232 m` (`160.0 m × 1.45`) | `620 W` |
| `500 W` | `500 W` | ~`311 m` (`214.5 m × 1.45`) | `1,000 W` |
| `1 kW` *(Default)* | `1,000 W` | ~`464 m` (`320.0 m × 1.45`) | `2,000 W` |
| `3 kW` | `3,000 W` | ~`873 m` (`601.8 m × 1.45`) | `5,600 W` |
| `5 kW` | `5,000 W` | ~`1.2 km` (`806.9 m × 1.45`) | `9,200 W` |
| `10 kW` | `10,000 W` | ~`1.7 km` (`1,200.0 m × 1.45`) | `18,000 W` |

> [!WARNING] High-Voltage Substation Safety
> The [Broadcast Transmitter](/items/transmitter) is rated up to **`35,000 V` (`35 kV`)**, and the [Broadcast Relay](/items/relay_station) up to **`30,000 V` (`30 kV`)**. Exceeding those limits causes thermal buildup, smoke (`85%` of break temp), and catastrophic explosion. Note that the `100 kW` tier draws `165 kW` from the grid—use high-voltage lines and transformers appropriately. See [Power & Electrical Specs](/getting-started/power).

---

## RF Propagation, Obstructions & Weather

Signal quality at a receiver is evaluated on a `[0.0, 1.0]` scale (`4%` minimum carrier cutoff, i.e., `0.04`).

### Range & Pattern Bonuses

* **Mast Antenna Bonus (`+35%`)**: Placing a `Lightning Rod`, `Iron Bars`, `Chain`, or [TV Antenna](/items/tv_antenna) `1` to `3` blocks directly above a [Broadcast Transmitter](/items/transmitter) or [Broadcast Relay](/items/relay_station) increases effective range by **`1.35×`**.
* **Tower Elevation Bonus (up to `+35%`)**: Placing a transmitter/relay above `Y = 64` adds a height bonus of `min(0.35, (Y - 64) / 160.0)` (reaching the full `+35%` at `Y = 120` or higher).
* **Floor/Pole vs. Wall-Mounted Radiation Pattern**:
  * **Floor/Pole-mounted** transmitters radiate **omnidirectionally (`360°`)** horizontally with a vertical dipole elevation rolloff (`sin(elevation) > 0.50` attenuates down to `0.35×` directly above/below).
  * **Wall-mounted** transmitters ([Broadcast Transmitter](/items/transmitter) or [Broadcast Field Transmitter](/items/field_transmitter) placed against a vertical wall) radiate a **directional forward beam** (`1.0×` ahead, tapering through `0.28×` to the sides, and `0.08×`–`0.28×` back-lobe leakage behind the wall).

### Indoor Sky Aperture & Material Loss

When a receiver or antenna is indoors, the mod evaluates a **multi-angle sky aperture factor** (`0.0` to `1.0`) checking directly above, skylights within `2` blocks, and nearby horizontal windows/doorways within `2` blocks:

* An outdoor rooftop [TV Antenna](/items/tv_antenna) (`skyAperture >= 0.85` for the `+40%` range boost; `>= 0.72` considered outdoor) extends reception range by **`1.40×`**.
* Indoors, effective max range drops toward an indoor floor (`0.72×` for TV, `0.86×` for FM) plus an indoor offset penalty (`+26 m` effective distance for TV, `+11 m` for FM at `0.0` sky aperture).
* Line-of-sight sampling adds **equivalent path-loss meters** per solid block between transmitter and receiver (FM experiences **`0.58×`** of TV's material loss):

| Material Category | Path Loss per Sampled Block (TV) | Path Loss (FM, `0.58×`) |
| --- | --- | --- |
| Glass, Glass Panes, Ice | `3.5 m` | ~`2.0 m` |
| Leaves, Vines, Hay | `4.5 m` | ~`2.6 m` |
| Wood, Planks, Logs, Wool, Carpet, Bamboo | `9.5 m` | ~`5.5 m` |
| Other solid occluding blocks | `15.0 m` | ~`8.7 m` |
| Stone, Deepslate, Concrete, Brick, Terracotta, Basalt | `20.0 m` | ~`11.6 m` |
| Iron, Copper, Gold, Metal, Netherite, Anvil, Obsidian, Bedrock | `36.0 m` | ~`20.9 m` |

### Weather & Lightning EMP

* **Rain & Thunderstorms**:
  * **TV**: Rain reduces max range by up to `18%` and adds `+15 m` effective distance; thunder reduces max range by up to `25%` and adds `+25 m` effective distance.
  * **FM Radio**: Rain reduces max range by up to `5%` (`+4 m` effective distance); thunder reduces max range by up to `9%` (`+7 m` effective distance).
* **Lightning Strike EMP**:
  * **TV** takes heavy broadband interference (`up to 0.85` quality penalty) when a lightning strike lands within **`160 m`** of either the transmitter or receiver for **`7` ticks** (`0.35 s`).
  * **FM Radio** uses an IF limiter that suppresses distant/strong-carrier spikes, leaving a brief crackle (`up to 0.52` raw spike reduced by up to `68%` on strong signals) within **`95 m`** for **`5` ticks** (`0.25 s`).

---

## Co-Channel Interference & FM Capture Effect

When multiple live [Broadcast Transmitters](/items/transmitter) or [Broadcast Relays](/items/relay_station) reach the same receiver on the same channel (or adjacent `±0.1 MHz` FM frequencies), interference occurs:

* **VHF TV (Analog VSB-AM)**:
  * Rival signal power is combined via root-sum-square (`rivalPower`).
  * If `rivalPower / baseQuality >= 0.58`, reception suffers **total blackout** (pure interference snow).
  * Between `0.08` and `0.58`, signal quality degrades sharply and snow interference begins at ratio `>= 0.12`.
  * Below `0.08`, a dominant local station overrides distant weak carriers with minimal loss.
* **FM Radio (Capture Effect & Adjacent Channel Splatter)**:
  * Tuning `0.1 MHz` off-center into a sideband reduces quality to `0.45×` and flags interference.
  * Competing FM carriers within `±0.1 MHz` (`0.72×` skirt weight at `0.1 MHz` offset) trigger the **FM Capture Effect**: if the strongest carrier is at least **`1.9×`** stronger than `rivalPower`, it cleanly captures the receiver limiter with minimal loss; otherwise interference noise increases until total blackout at `overlapRatio >= 0.85`.

---

## Relay Stations & Multi-Hop Networks

A [Broadcast Relay](/items/relay_station) picks up distant terrestrial broadcasts through a wired [TV Antenna](/items/tv_antenna) and rebroadcasts up to **6 independent slots** onto new TV channels or FM frequencies.

* **Relay Input Rule**: A Relay Station can **only** be wired from a [TV Antenna](/items/tv_antenna) (directly or through pass-through connectors/signs/timers). Conversely, a [TV Antenna](/items/tv_antenna) cannot feed a standard [Broadcast Transmitter](/items/transmitter).
* **Self-Collision & Duplicates**: Setting a slot's `IN` and `OUT` to the same TV channel—or within `±0.1 MHz` on FM—creates a feedback collision (`Collision`), transmitting static noise on that channel. Assigning two enabled slots to the same `OUT` channel/frequency causes `Duplicate` collision.
* **Chunk Loading**: Powered [Broadcast Transmitters](/items/transmitter) and [Broadcast Relays](/items/relay_station) automatically force-load both their own chunk and their connected upstream source chunk so automated stations stay live across the world.

---

## ENG Field Wireless Links

For live remote reporting back to a studio, the mod provides a dedicated **ENG (Electronic News Gathering)** wireless band separate from public TV/FM channels:

* **[Broadcast Receiver](/items/broadcast_receiver)**: Studio hub with **4 Video outputs (`V1–V4`)** and **4 Audio outputs (`A1–A4`)**.
* **Direct Pickup (`96 m`)**: [Handheld Wireless Cameras](/items/wireless_camera), [Handheld Wireless Microphones](/items/wireless_mic), and [Wearable Bodypack Wireless Mics](/items/bodypack_mic) can connect directly to a [Broadcast Receiver](/items/broadcast_receiver) up to `96 m` away (line-of-sight).
* **Field Relay Extension (`72 m` + `180 m` / `120 m`)**:
  * Place a [Broadcast Field Transmitter](/items/field_transmitter) (`180 m` range to receiver, `100 V+` AC powered) or [Portable Broadcast Transmitter](/items/portable_transmitter) (`120 m` range, `30 min` internal battery—can also be carried in inventory/offhand) near the crew.
  * Wireless cameras/mics within **`72 m`** of the field transmitter relay through it to the studio receiver, or a wired [Studio Camera](/items/camera) can plug directly into the field transmitter via cable.
* **Terrain & Weather Attenuation**: Solid occluding blocks add `5.5 m` per block (`0.25` weight for leaves) and `-3.5%` damping per block; rain reduces max ENG range by `12%` and thunder by `16%`.

---

## Related Pages

* [TV & Radio Reception](/guides/tv-radio-reception)
* [Field Reporting & Batteries](/guides/field-reporting)
* [Broadcast Transmitter](/items/transmitter)
* [Broadcast Relay](/items/relay_station)
* [Broadcast Field Transmitter](/items/field_transmitter)
* [Portable Broadcast Transmitter](/items/portable_transmitter)
* [Broadcast Receiver](/items/broadcast_receiver)
* [Portable RF Field Meter](/items/rf_meter)
