# Broadcast Field Transmitter

<ItemCard id="field_transmitter" />

## Overview / How to Use

The **Broadcast Field Transmitter** is an AC-powered long-range ENG wireless relay unit (`180 m` range). It bridges live outdoor feeds from wireless equipment—or a directly cabled [Studio Camera](/items/camera)—back to a studio [Broadcast Receiver](/items/broadcast_receiver).

1. Place the Field Transmitter on a floor/tripod (`360°` omnidirectional) or mount it on a vertical wall (forward directional beam aimed toward your studio receiver).
2. Connect **`100 V–350 V` AC** power to its electrical terminals.
3. **Bind to a Receiver**:
   * Right-click with an empty hand to open the Field Transmitter GUI and click **Bind** next to a nearby [Broadcast Receiver](/items/broadcast_receiver), **or**
   * Right-click a placed [Broadcast Receiver](/items/broadcast_receiver) while holding a Field Transmitter item before placing it, **or**
   * Right-click the placed Field Transmitter while holding a receiver-paired [Broadcast Receiver](/items/broadcast_receiver) item.
4. **Feed Input**:
   * Connect a wired [Studio Camera](/items/camera) directly via [Standard Cable](/items/broadcast_cable) (only wired cameras are accepted), **or**
   * Leave it wirelessly relaying any [Handheld Wireless Camera](/items/wireless_camera), [Handheld Wireless Microphone](/items/wireless_mic), or [Wearable Bodypack Wireless Mic](/items/bodypack_mic) within **`72 m`** (pair handhelds directly by right-clicking the Field Transmitter while holding the handheld item).
5. Right-click with **Shears** to cut and retrieve any connected cable.

## Power & Electrical Specs

* **Operating Voltage**: Minimum **`100 V` AC** (`MIN_OPERATING_VOLTAGE`), nominal `220 V`.
* **Maximum Safe Voltage**: **`350 V`** (`FieldTransmitterDevice`).
* **Load Resistance**: **`500 Ω`** constant resistive load.

## GUI Controls

Right-clicking opens the Field Transmitter screen (`FieldTransmitterScreen`):

* **Name Box & Save**: Assign a custom label (up to `32` characters) displayed in the paired receiver's slot list.
* **Unbind**: Clears the currently bound [Broadcast Receiver](/items/broadcast_receiver).
* **Status Header**: Displays voltage (`V`) or `NO POWER`, and a red `LIVE` badge when on air.
* **Mode & Input Panel**: Shows `Omni (360°)` or `Directional (<FACING>)` and the currently wired `Input` camera (or `Unlinked`).
* **Receivers List** (`4` rows per page, `<` / `>` navigation): Lists all [Broadcast Receivers](/items/broadcast_receiver) in the dimension sorted by distance, showing `distance / 180m`, link status (`Good (%)`, `Side X%`, `Terrain Blocked`, `Behind Wall`, or `Out of Range`), and a **Bind / Unbind** button. *(Binding via GUI is allowed up to `256 m` distance, though signal requires `<= 180 m`, positive directional gain, and terrain clearance.)*

## Technical Specs / Mechanics

* **Max Range**: **`180 m`** (`FIXED_MAX_RANGE`) to the bound [Broadcast Receiver](/items/broadcast_receiver); **`72 m`** pickup radius (`RELAY_PICKUP_RANGE`) for wireless cameras and microphones.
* **Terrain & Weather Attenuation**: Solid occluding blocks add `5.5 m` equivalent distance (`0.25` weight for leaves) and `-3.5%` damping per block; rain reduces max range by `12%` and thunder by `16%`.
* **Directional Wall Pattern**: When wall-mounted, radiation focuses forward (`1.0×`), dropping to `0.28×` to the sides and `0.08–0.28×` behind the wall.
* **`LINKED` Block State**: Turns active when bound to a receiver and powered (`>= 100 V`).

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [Field Reporting & Batteries](/guides/field-reporting)
* [Portable Broadcast Transmitter](/items/portable_transmitter)
* [Broadcast Receiver](/items/broadcast_receiver)
* [Handheld Wireless Camera](/items/wireless_camera)
* [Handheld Wireless Microphone](/items/wireless_mic)
