# Field Reporting & Batteries

Broadcast Station supports live **Electronic News Gathering (ENG)** outside the studio. Reporters can carry wireless cameras, handheld or wearable bodypack microphones, and an IFB earpiece while relaying feeds back to a studio [Broadcast Receiver](/items/broadcast_receiver) — either directly or through field transmitters — and recharge all portable equipment at a [Battery Charging Station](/items/battery_charger).

## Field Reporting Equipment

| Item | Slot / Usage | Role | Battery Capacity |
| --- | --- | --- | --- |
| [Handheld Wireless Camera](/items/wireless_camera) | Main Hand / Offhand | Live handheld video feed & viewfinder (`-30%` movement speed while held) | `36,000` ticks (~30 min LIVE) |
| [Handheld Wireless Microphone](/items/wireless_mic) | Main Hand / Offhand | Holder voice + nearby interviewee pickup (`4.5` blocks) | `54,000` ticks (~45 min unmuted) |
| [Wearable Bodypack Wireless Mic](/items/bodypack_mic) | Chest slot (or Hand) | Hands-free voice + interviewee pickup (`4.5` blocks), mute key `M` | `72,000` ticks (~60 min unmuted) |
| [Field Reporter Earpiece](/items/reporter_earpiece) | Head slot | IFB monitor for VHF TV `CH 1`–`13` audio & ticker cues (`K` / `J`) | `72,000` ticks (~60 min unmuted) |
| [Portable Broadcast Transmitter](/items/portable_transmitter) | Placed or Inventory | Battery-powered field relay (`120`-block range to Receiver) | `36,000` ticks (~30 min placed) |
| [Broadcast Field Transmitter](/items/field_transmitter) | Placed (`100V–350V` AC) | High-power field relay (`180`-block range; directional on walls) | AC Powered |

## Wireless ENG Architecture & Ranges

Unlike home TV/FM broadcasts (`TV` / `FM Radio` bands), field cameras and microphones operate on a **dedicated ENG wireless band** paired with [Broadcast Receivers](/items/broadcast_receiver) (`4` Video Outputs `V1`–`V4` and `4` Audio Outputs `A1`–`A4`).

```
[Handheld Wireless Camera] ──┐
[Handheld Wireless Mic]    ──┼──► (Direct ≤ 96m) ──────────────────────────► [Broadcast Receiver]
[Wearable Bodypack Mic]    ──┘                                                      ▲
                             └──► (≤ 72m) ──► [Field / Portable TX] ── (≤ 180m / 120m) ──┘
```

### Verified Range & Attenuation Rules
- **Direct to Broadcast Receiver**: up to **`96` blocks** in open air.
- **Via Field / Portable Relay**:
  - Camera / Microphone → Relay pickup: up to **`72` blocks**.
  - [Broadcast Field Transmitter](/items/field_transmitter) → Receiver: up to **`180` blocks** (`360°` omnidirectional on floor; forward directional beam when wall-mounted).
  - [Portable Broadcast Transmitter](/items/portable_transmitter) → Receiver: up to **`120` blocks** (also relays while carried in a player's inventory or offhand if charged and paired).
- **Terrain & Weather Losses**:
  - Solid occluding blocks along the line of sight add **`+5.5m`** effective distance per block and apply a damping factor (`1 - 0.035 × obstructions`, floored at `0.12`). Leaf blocks add `0.25` obstruction weight.
  - **Rain** reduces effective range by up to **`12%`**, and **thunderstorms** reduce it by up to **`16%`**.
- **Link Quality Feedback**: While holding or wearing paired wireless gear, action-bar alerts warn you when link quality drops below `55%` (**Weak signal**), hits `0%` (**Signal lost**), or recovers (**Signal OK**).

## Step-by-Step Field Workflow

1. **Set Up the Studio Receiver**:
   - Place a [Broadcast Receiver](/items/broadcast_receiver) in your control room and supply `100V–350V` AC power.
   - Wire its **Video OUT** (left terminal, `V1`–`V4`) to a [Video Switcher](/items/video_switcher) or [Broadcast Computer](/items/computer) using [Standard Cable](/items/broadcast_cable).
   - Wire its **Audio OUT** (right terminal, `A1`–`A4`) to a [Sound Mixer](/items/sound_mixer).
2. **Pair Field Gear**:
   - **Direct Pairing**: Hold a [Handheld Wireless Camera](/items/wireless_camera), [Handheld Wireless Microphone](/items/wireless_mic), or [Wearable Bodypack Wireless Mic](/items/bodypack_mic) and **Right-click** (or `Shift + Right-click`) the [Broadcast Receiver](/items/broadcast_receiver) to register it into a `V1`–`V4` or `A1`–`A4` slot.
   - **Relay Pairing**: First pair a [Broadcast Field Transmitter](/items/field_transmitter) or [Portable Broadcast Transmitter](/items/portable_transmitter) to the Receiver, then click the Transmitter with your camera/mic.
   - **Auto Scan**: Alternatively, open the Receiver GUI and click **Auto Scan** to bind nearby or held wireless devices automatically.
3. **Equip for Hands-Free Reporting**:
   - Equip the [Wearable Bodypack Wireless Mic](/items/bodypack_mic) in your **Chest** slot and press **`M`** to mute/unmute hands-free.
   - Equip the [Field Reporter Earpiece](/items/reporter_earpiece) in your **Head** slot, press **`K`** (`Shift + K` backwards) to tune to your studio's TV channel (`CH 1`–`CH 13`), and **`J`** to mute/unmute IFB audio. You will hear studio mixer talkback and media audio, and see live ticker cues in the top-right IFB HUD.
4. **Go Live**:
   - Hold the [Handheld Wireless Camera](/items/wireless_camera) (`Shift + Right-click` to toggle `LIVE ON`, `Right-click` to preview through the viewfinder, `Scroll` to zoom).

## Rechargeable Batteries & Rapid Charging

All portable and wireless items share a tick-based battery system (`20 ticks = 1 second`, `1,200 ticks = 1 minute`). Every device defaults to `100%` charge when crafted, hides its durability bar while full, and displays a green (`>50%`), yellow (`21%–50%`), or red (`≤20%`) bar once discharged. When a battery hits `0%`, the device automatically shuts off or mutes.

### Complete Battery & Charge Time Table

The [Battery Charging Station](/items/battery_charger) has **4 bays** and charges at **`24` battery ticks per game tick** (`24x` real-time speed) whenever supplied with **`80V–350V` AC**:

| Rechargeable Item | Capacity (Ticks) | Active Runtime | Drain Behavior | Full Recharge Time (0% → 100%) |
| --- | --- | --- | --- | --- |
| [Handheld Wireless Camera](/items/wireless_camera) | `36,000` | ~30 min | `20` ticks/s while held & `LIVE ON` | `1,500` ticks (**75 sec**) |
| [Portable Broadcast Transmitter](/items/portable_transmitter) | `36,000` | ~30 min | `1` tick/tick while placed & linked | `1,500` ticks (**75 sec**) |
| [Portable FM Radio](/items/portable_radio) | `48,000` | ~40 min | `1` tick/tick while held & ON | `2,000` ticks (**100 sec**) |
| [Portable RF Field Meter](/items/rf_meter) | `48,000` | ~40 min | `20` ticks/s while held & scanning ON | `2,000` ticks (**100 sec**) |
| [Wireless Lighting Remote](/items/lighting_remote) | `48,000` | 300 transmits | `160` ticks per scene transmit | `2,000` ticks (**100 sec**) |
| [Switcher Remote](/items/switcher_remote) | `48,000` | 400 cuts | `120` ticks per channel cut | `2,000` ticks (**100 sec**) |
| [Handheld Wireless Microphone](/items/wireless_mic) | `54,000` | ~45 min | `20` ticks/s while held & unmuted | `2,250` ticks (**112.5 sec**) |
| [Wearable Bodypack Wireless Mic](/items/bodypack_mic) | `72,000` | ~60 min | `20` ticks/s while worn/held & unmuted | `3,000` ticks (**150 sec**) |
| [Field Reporter Earpiece](/items/reporter_earpiece) | `72,000` | ~60 min | `20` ticks/s while worn & unmuted | `3,000` ticks (**150 sec**) |

> [!TIP]
> The [Battery Charging Station](/items/battery_charger) scales its electrical load dynamically with the number of actively charging bays (`800 Ω` for 1 bay, down to `250 Ω` for 4 bays at `220V`, or `8,000 Ω` on standby). Extracting with an empty hand prioritizes items that have already reached `100%`.

## Related Pages

- [Handheld Wireless Camera](/items/wireless_camera) · [Handheld Wireless Microphone](/items/wireless_mic)
- [Wearable Bodypack Wireless Mic](/items/bodypack_mic) · [Field Reporter Earpiece](/items/reporter_earpiece)
- [Battery Charging Station](/items/battery_charger) · [Broadcast Receiver](/items/broadcast_receiver)
- [Controls & HUD](/reference/controls) · [Power & Electrical Specs](/getting-started/power)
