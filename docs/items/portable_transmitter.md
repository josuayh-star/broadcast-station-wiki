# Portable Broadcast Transmitter

<ItemCard id="portable_transmitter" />

## Overview / How to Use

The **Portable Broadcast Transmitter** is a battery-powered ENG relay unit (`120 m` range) that works both **placed in the world** and **carried in your inventory or offhand**.

* **Placed Mode**:
  1. Right-click a placed [Broadcast Receiver](/items/broadcast_receiver) while holding the Portable Broadcast Transmitter to pair them, or bind via GUI after placing.
  2. Place on the ground (`360°` omnidirectional) or on a wall (directional beam). No electrical power wires are needed.
  3. Wire a [Studio Camera](/items/camera) directly via [Standard Cable](/items/broadcast_cable), or use it to relay nearby wireless cameras and microphones within **`72 m`**.
  4. When broken, the dropped item preserves its remaining battery charge.
* **Carried Relay Mode**:
  * Keeping a paired, charged Portable Broadcast Transmitter in your **inventory or offhand** automatically acts as a mobile relay for wireless cameras/mics within **`72 m`** of you, forwarding their signals to the paired [Broadcast Receiver](/items/broadcast_receiver) up to **`120 m`** away.

## Power & Electrical Specs

* **Power Source**: Built-in rechargeable battery only (**no electrical terminals**).
* **Battery Capacity**: **`36,000` ticks** (`30` minutes at `20` TPS) (`BatteryHelper.PORTABLE_TX_MAX`).
* **Battery Drain**: When placed and bound to a receiver, consumes `1` battery tick per game tick (`30` minutes continuous operation).
* **Recharging**: Insert the item into a [Battery Charging Station](/items/battery_charger) (`80 V+` AC, charges at `24` ticks/tick—about `75` seconds from empty to full).

## GUI Controls

When placed, right-clicking opens the same configuration console (`FieldTransmitterScreen`) as the [Broadcast Field Transmitter](/items/field_transmitter):

* **Name Box & Save**: Custom label (up to `32` characters).
* **Unbind**: Unlinks the bound [Broadcast Receiver](/items/broadcast_receiver).
* **Battery Indicator**: Shows `Battery` in the header instead of AC voltage, plus `LIVE` when on air.
* **Receivers List** (`4` rows per page): Shows all receivers with `distance / 120m` status and **Bind / Unbind** buttons.

## Technical Specs / Mechanics

* **Max Range**: **`120 m`** (`PORTABLE_MAX_RANGE`) to the bound [Broadcast Receiver](/items/broadcast_receiver); **`72 m`** pickup radius (`RELAY_PICKUP_RANGE`) for wireless cameras and microphones.
* **Terrain & Weather Attenuation**: Identical to the [Broadcast Field Transmitter](/items/field_transmitter) (`5.5 m` per occluding block, `-3.5%` per block, `-12%` in rain, `-16%` in thunder).
* **Stack Size**: `1` (non-stackable).

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [Field Reporting & Batteries](/guides/field-reporting)
* [Broadcast Field Transmitter](/items/field_transmitter)
* [Broadcast Receiver](/items/broadcast_receiver)
* [Battery Charging Station](/items/battery_charger)
