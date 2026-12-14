# Broadcast Receiver

<ItemCard id="broadcast_receiver" />

## Overview / How to Use

The **Broadcast Receiver** is the studio-side ENG wireless base station. It receives live remote video and audio feeds from wireless cameras, wireless microphones, bodypack mics, [Broadcast Field Transmitters](/items/field_transmitter), and [Portable Broadcast Transmitters](/items/portable_transmitter), outputting them across **4 Video (`V1–V4`)** and **4 Audio (`A1–A4`)** channels.

1. Place the Broadcast Receiver in your studio and connect **`100 V–350 V` AC** power.
2. **Pair Field Gear**:
   * Hold a [Handheld Wireless Camera](/items/wireless_camera), [Handheld Wireless Microphone](/items/wireless_mic), [Wearable Bodypack Wireless Mic](/items/bodypack_mic), [Broadcast Field Transmitter](/items/field_transmitter), or [Portable Broadcast Transmitter](/items/portable_transmitter) and right-click the placed Broadcast Receiver to pair them; **or**
   * Open the receiver's GUI (`Right-click` empty hand) and click **Auto Scan** to discover and bind nearby unbound wireless devices automatically.
3. **Wire Outputs**:
   * Click the **left (Video OUT)** side of the receiver with [Standard Cable](/items/broadcast_cable) to wire `V1–V4` to a [Video Switcher](/items/video_switcher), [Broadcast Computer](/items/computer), [CRT TV](/items/tv), [VCR Deck](/items/vcr), or connector. *(Note: Cannot be wired directly into a [Broadcast Transmitter](/items/transmitter), [Broadcast Relay](/items/relay_station), [Broadcast Field Transmitter](/items/field_transmitter), or [Sound Mixer](/items/sound_mixer).)*
   * Click the **right (Audio OUT)** side of the receiver with [Standard Cable](/items/broadcast_cable) to wire `A1–A4` to a [Sound Mixer](/items/sound_mixer), [Broadcast Computer](/items/computer), or connector.
4. Right-click with **Shears** to cut and retrieve connected output cables.

## Power & Electrical Specs

* **Operating Voltage**: Minimum **`100 V` AC** (`MIN_OPERATING_VOLTAGE`), nominal `220 V`.
* **Maximum Safe Voltage**: **`350 V`** (`BroadcastReceiverDevice`).
* **Load Resistance**: **`800 Ω`** constant resistive load.
* **Light Emission**: Emits light level `4` when powered (`ON = true`).

## GUI Controls

Right-clicking opens the **Broadcast Receiver** console (`BroadcastReceiverScreen`):

* **Name Box & Save**: Assign a custom label (up to `32` characters) visible to field crews binding from a Field Transmitter.
* **Auto Scan**: Scans the dimension for unbound Field Transmitters, Portable Transmitters, Wireless Cameras (placed & handheld), and Wireless/Bodypack Mics within range and binds them to free slots.
* **Video Out (`V1–V4`) & Audio Out (`A1–A4`)**:
  * **Slot Readout**: Shows the bound input source name and live link quality (`%` in green `>= 60%`, yellow `< 60%`, red `0%`).
  * **Output Target Button (`---` or target name)**: Cycles which wired output cable corresponds to that slot (`V1–V4` or `A1–A4`).
  * **`Sel` Button**: Cycles available bound sources into that slot.
  * **`X` Button**: Clears the source bound to that slot.

## Technical Specs / Mechanics

* **Direct Wireless Pickup**: **`96 m`** (`DIRECT_WIRELESS_RANGE`) for wireless cameras and microphones directly communicating with the receiver.
* **Relay Pickup**: **`72 m`** (`RELAY_PICKUP_RANGE`) from wireless camera/mic to a paired [Broadcast Field Transmitter](/items/field_transmitter) (`180 m`) or [Portable Broadcast Transmitter](/items/portable_transmitter) (`120 m`).
* **Separated ENG Band**: Operates completely independently from VHF TV (`CH 1–13`) and FM Radio (`88.0–108.0 MHz`), so field feeds never cause co-channel interference with public broadcasts.

## Related Pages

* [Wireless RF & Transmitters](/guides/wireless-rf)
* [Field Reporting & Batteries](/guides/field-reporting)
* [Broadcast Field Transmitter](/items/field_transmitter)
* [Portable Broadcast Transmitter](/items/portable_transmitter)
* [Video Switcher](/items/video_switcher)
* [Sound Mixer](/items/sound_mixer)
