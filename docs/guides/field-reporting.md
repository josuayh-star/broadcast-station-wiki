# Field Reporting & Batteries

Broadcast Station supports live **Electronic News Gathering (ENG)** outside the studio. Reporters carry wireless cameras, microphones, and an IFB earpiece to send live video and audio back to a studio [Broadcast Receiver](/items/broadcast_receiver), then recharge gear at a [Battery Charging Station](/items/battery_charger).

<WiringDiagram id="field-reporting" />

## Wireless Ranges & Relay Setup

Field cameras and mics connect either directly to a [Broadcast Receiver](/items/broadcast_receiver) (`4` video outputs `V1`–`V4`, `4` audio outputs `A1`–`A4`) or through a field relay:

- **Direct to Receiver**: up to **`96m`** in open air.
- **Via Relay**: up to **`72m`** from camera/mic to the relay, then **`180m`** from a [Broadcast Field Transmitter](/items/field_transmitter) (`100V–350V` AC; directional when wall-mounted) or **`120m`** from a [Portable Broadcast Transmitter](/items/portable_transmitter) (works placed or carried).
- **Signal Loss**: Solid blocks and rain or thunderstorms shorten effective wireless range. Action-bar alerts warn when signal gets weak or drops.

## Quick Field Workflow

1. **Wire the Receiver**: Power a [Broadcast Receiver](/items/broadcast_receiver) (`100V–350V` AC), connect its **Video OUT** (left) to a [Video Switcher](/items/video_switcher) or [Broadcast Computer](/items/computer), and its **Audio OUT** (right) to a [Sound Mixer](/items/sound_mixer).
2. **Pair Gear**: Hold a camera or mic and **Right-click** the Receiver (or relay, after pairing the relay to the Receiver), or use **Auto Scan** inside the Receiver menu.
3. **Equip & Monitor**: Wear the [Wearable Bodypack Wireless Mic](/items/bodypack_mic) in your **Chest** slot (`M` to mute) and the [Field Reporter Earpiece](/items/reporter_earpiece) in your **Head** slot (`K` / `Shift + K` for `CH 1`–`CH 13`, `J` to mute).
4. **Go Live**: Hold the [Handheld Wireless Camera](/items/wireless_camera) (`Shift + Right-click` to toggle ON/OFF, `Right-click` for viewfinder, scroll to zoom).

## Batteries & Rapid Charging

All portable gear starts at `100%` and turns off or mutes at `0%`. Place up to `4` items in a powered [Battery Charging Station](/items/battery_charger) (`80V–350V` AC) to recharge at **`24x` speed**:

| Item | Runtime / Uses | Full Charge (`0%` → `100%`) |
| --- | --- | --- |
| [Handheld Wireless Camera](/items/wireless_camera) | ~30 min (while ON) | **75 sec** |
| [Portable Broadcast Transmitter](/items/portable_transmitter) | ~30 min (placed & linked) | **75 sec** |
| [Portable FM Radio](/items/portable_radio) | ~40 min (while ON) | **100 sec** |
| [Portable RF Field Meter](/items/rf_meter) | ~40 min (while scanning) | **100 sec** |
| [Wireless Lighting Remote](/items/lighting_remote) | 300 scene transmits | **100 sec** |
| [Switcher Remote](/items/switcher_remote) | 400 channel cuts | **100 sec** |
| [Handheld Wireless Microphone](/items/wireless_mic) | ~45 min (unmuted) | **112.5 sec** |
| [Wearable Bodypack Wireless Mic](/items/bodypack_mic) | ~60 min (unmuted) | **150 sec** |
| [Field Reporter Earpiece](/items/reporter_earpiece) | ~60 min (unmuted) | **150 sec** |

## Tips

- Pair a **Bodypack Mic** + **Reporter Earpiece** so both hands stay free for the wireless camera.
- Empty-hand **Right-click** on a Battery Charging Station removes `100%`-charged items first.

## Related

- [Handheld Wireless Camera](/items/wireless_camera) · [Handheld Wireless Microphone](/items/wireless_mic) · [Wearable Bodypack Wireless Mic](/items/bodypack_mic)
- [Field Reporter Earpiece](/items/reporter_earpiece) · [Battery Charging Station](/items/battery_charger) · [Broadcast Receiver](/items/broadcast_receiver)
- [Controls & HUD](/reference/controls) · [Power & Electrical Specs](/getting-started/power)
