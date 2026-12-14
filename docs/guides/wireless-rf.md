# Wireless RF & Transmitters

Broadcast Station has two wireless systems: **Public Terrestrial Broadcasts** (`CH 1–13` VHF TV and `88.0–108.0 MHz` FM Radio) and **ENG Field Links** for sending live outdoor camera/mic feeds back to your studio. Use the [Portable RF Field Meter](/items/rf_meter) anytime to check signal strength and spot interference.

<WiringDiagram id="wireless-rf" />

## Broadcast Power Tiers & Voltage

[Broadcast Transmitters](/items/transmitter) accept **`80–35,000 V` AC**, and [Broadcast Relays](/items/relay_station) accept **`80–30,000 V` AC**. Exceeding the voltage limit causes overheating and explosions, while low voltage (`80–110 V`) reduces output range.

| Mode | Power Tiers (RF Output → Base Range / Grid Draw) |
| --- | --- |
| **VHF TV (`CH 1–13`)** | `100 W` (`85 m` / `220 W`) · `1 kW` (`320 m` / `2,000 W`) · `10 kW` (`1,200 m` / `18,000 W`) · `50 kW` (`4,200 m` / `85,000 W`) · `100 kW` (`8,500 m` / `165,000 W`) |
| **FM Radio (`88.0–108.0 MHz`)** | `10 W` (`~33 m` / `25 W`) · `50 W` (`~83 m` / `110 W`) · `100 W` (`~123 m` / `220 W`) · `300 W` (`~232 m` / `620 W`) · `500 W` (`~311 m` / `1,000 W`) · `1 kW` (`~464 m` / `2,000 W`) · `3 kW` (`~873 m` / `5,600 W`) · `5 kW` (`~1.2 km` / `9,200 W`) · `10 kW` (`~1.7 km` / `18,000 W`) |

FM mode caps at **`10 kW`**, reaches farther per watt than TV, and penetrates walls and bad weather better.

## Extending Range & Reducing Interference

* **Mast Bonus (`+35%`)**: Place a Lightning Rod, Iron Bars, Chain, or [TV Antenna](/items/tv_antenna) `1–3` blocks directly above a transmitter or relay.
* **Height Bonus**: Building above `Y = 64` adds up to **`+35%`** extra range (maxing out at `Y = 120`+).
* **Placement Pattern**: Floor/tower placement radiates **`360°`** all around; mounting on a vertical wall aims a directional beam forward.
* **Obstacles & Weather**: Thick stone and metal walls heavily weaken signals (especially TV). Rain and storms reduce TV range much more than FM, and nearby lightning strikes cause brief static bursts.
* **Avoid Co-Channel Collisions**: Assign each station its own channel (`CH 1–13`) or leave spacing between FM frequencies (`88.0–108.0 MHz`). On FM, a much stronger local signal can overpower a weak rival station.

## Relays & ENG Field Wireless Links

* **Multi-Hop Relays**: A [Broadcast Relay](/items/relay_station) takes input from a wired [TV Antenna](/items/tv_antenna) and rebroadcasts up to `6` slots onto new TV channels or FM frequencies. Keep each slot's output different from its input and from other active slots. Powered transmitters and relays keep their chunks loaded automatically.
* **Studio ENG Receiver**: Wire a [Broadcast Receiver](/items/broadcast_receiver) (`100–350 V`) in your studio (`V1–V4` video, `A1–A4` audio). Wireless cameras and microphones connect directly up to **`96 m`**.
* **Field Relay Extension**: Place a [Broadcast Field Transmitter](/items/field_transmitter) (`180 m` to receiver, `100–350 V`) or carry/place a [Portable Broadcast Transmitter](/items/portable_transmitter) (`120 m` to receiver, `30 min` battery) near your crew to pick up wireless gear within **`72 m`** or a cabled [Studio Camera](/items/camera).

## Related

* [TV & Radio Reception](/guides/tv-radio-reception)
* [Field Reporting & Batteries](/guides/field-reporting)
* [Broadcast Transmitter](/items/transmitter)
* [Broadcast Relay](/items/relay_station)
* [Broadcast Receiver](/items/broadcast_receiver)
* [Portable RF Field Meter](/items/rf_meter)
