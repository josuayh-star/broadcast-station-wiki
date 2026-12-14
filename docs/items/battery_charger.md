# Battery Charging Station

<ItemCard id="battery_charger" />

## Overview & How to Use

The **Battery Charging Station** is a **4-bay AC rapid charger** for all rechargeable handheld and portable broadcast equipment. Powered by standard `80V–350V` AC wiring, it recharges up to `4` devices simultaneously at **`24x` real-time speed**.

- **Insert Gear**: Hold any rechargeable broadcast item and **Right-click** the station to place `1` unit into an open charging bay.
- **Retrieve Gear**: **Right-click** with an empty hand to extract an item. Fully charged (`100%`) bays are extracted first; if none are finished yet, the first occupied bay is returned.
- **Check Status**: `Shift + Right-click` with an empty hand to view bay occupancy and charge percentages (`Battery Charger [occupied/4] | ...`) without removing any items.

## Power & Electrical Specs

| Specification | Value |
| --- | --- |
| Minimum Operating Voltage | `80 V` AC |
| Nominal Voltage | `220 V` AC |
| Maximum Safe Voltage | `350 V` AC *(overheating and explosion above `350 V`)* |
| Resistance (Standby / Empty / All Full) | `8,000 Ω` (~`6.05 W` at `220 V`) |
| Resistance (Active Charging, `N` = `1`–`4` non-full bays) | `max(250 Ω, 800 Ω / N)` (`800 Ω` for 1 bay, `400 Ω` for 2, `266.7 Ω` for 3, `250 Ω` for 4) |
| Nominal Load (@ `220 V`) | `~60.5 W` (1 bay) · `~121.0 W` (2 bays) · `~181.5 W` (3 bays) · `~193.6 W` (4 bays) |

## Technical Specs & Mechanics

- **Capacity**: `4` independent charging bays (`BAY_COUNT = 4`).
- **Charge Rate**: **`24` battery ticks per server tick** (`480` battery ticks/sec) for every occupied, non-full bay when powered (`voltage >= 80 V`).
- **Supported Rechargeable Gear (`9` Items)**:
  - [Handheld Wireless Camera](/items/wireless_camera) (`36,000` ticks → **75 sec** full charge)
  - [Portable Broadcast Transmitter](/items/portable_transmitter) (`36,000` ticks → **75 sec** full charge)
  - [Portable FM Radio](/items/portable_radio) (`48,000` ticks → **100 sec** full charge)
  - [Portable RF Field Meter](/items/rf_meter) (`48,000` ticks → **100 sec** full charge)
  - [Wireless Lighting Remote](/items/lighting_remote) (`48,000` ticks → **100 sec** full charge)
  - [Switcher Remote](/items/switcher_remote) (`48,000` ticks → **100 sec** full charge)
  - [Handheld Wireless Microphone](/items/wireless_mic) (`54,000` ticks → **112.5 sec** full charge)
  - [Wearable Bodypack Wireless Mic](/items/bodypack_mic) (`72,000` ticks → **150 sec** full charge)
  - [Field Reporter Earpiece](/items/reporter_earpiece) (`72,000` ticks → **150 sec** full charge)
- **Block State & Drops**: Sets `CHARGING = true` while at least one bay is actively charging. Breaking the block drops all stored items cleanly.

## Related Pages

- [Field Reporting & Batteries](/guides/field-reporting)
- [Power & Electrical Specs](/getting-started/power)
- [Handheld Wireless Camera](/items/wireless_camera) · [Handheld Wireless Microphone](/items/wireless_mic)
- [Wearable Bodypack Wireless Mic](/items/bodypack_mic) · [Field Reporter Earpiece](/items/reporter_earpiece)
