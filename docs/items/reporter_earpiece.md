# Field Reporter Earpiece

<ItemCard id="reporter_earpiece" />

## Overview & How to Use

The **Field Reporter Earpiece** is a wearable **IFB (Interruptible Foldback)** monitor equipped in the **Head** armor slot. It tunes into terrestrial VHF TV channels (`CH 1`–`CH 13`) at your current location so field reporters can hear live studio talkback from the [Sound Mixer](/items/sound_mixer), listen to broadcast media audio, and read live ticker cues on their HUD while reporting on location.

- **Equip**: **Right-click** in the air to equip onto (or swap with) your **Head** armor slot.
- **Change Channel**:
  - While **worn in Head slot**: press **`K`** (`Earpiece Channel` keybind) to cycle forward (`CH 1`–`CH 13`), or **`Shift + K`** to cycle backward.
  - While **held in hand**: `Shift + Right-click` in the air.
- **Mute / Unmute**: While **worn in Head slot**, press **`J`** (`Earpiece Mute` keybind).

## Battery & Power Specs

| Specification | Value |
| --- | --- |
| Power Source | Internal rechargeable battery (no AC wiring) |
| Battery Capacity | `72,000` ticks (~**60 minutes** unmuted) |
| Drain Rate | `20` ticks per second (`1` tick/tick) while worn in Head slot and unmuted |
| Recharge Station | [Battery Charging Station](/items/battery_charger) (`24x` rate → `3,000` ticks / **150 seconds** from `0%` to `100%`) |
| Depleted Behavior | Automatically mutes at `0%` |

## IFB HUD Overlay

While worn, `EarpieceHudOverlay` renders a compact panel in the top-right corner of the screen:

- **Line 1**: `IFB CH XX` (`01`–`13`) and a **4-bar RF signal strength meter** (or red `MUTED` badge).
  - Bar thresholds: `4` bars (`≥ 65%`), `3` bars (`≥ 35%`), `2` bars (`≥ 15%`), `1` bar (`≥ 4%`), orange bars on co-channel interference.
- **Line 2**: Station name (with `● LIVE` indicator when live and `♪` icon when mixer or media audio is active), or status (`Muted`, `Interference`, `No Signal`).
- **Line 3 (when active)**: Live **ticker cue preview** sent from the studio's [Video Switcher](/items/video_switcher) or [Auto Ticker](/items/auto_ticker).

## Technical Specs & Mechanics

- **Tunable Channels**: Terrestrial VHF TV **`CH 1`–`CH 13`** (`MIN_CHANNEL = 1`, `MAX_CHANNEL = 13`).
- **Sky Aperture Check**: Evaluates sky visibility at the wearer's block position (`skyAperture >= 0.72` counts as outdoor reception; otherwise indoor attenuation applies).
- **Audio Feeds**:
  - **Studio Voice Chat**: Relays voices routed through the broadcast's [Sound Mixer](/items/sound_mixer) via Simple Voice Chat, capped by the lowest active mic quality and RF signal quality.
  - **Media Audio**: Plays the broadcast's synced media audio stream (`volume = max(0.20, quality) × 0.65`) when not muted, interfered, or in standby.
  - **RF Static**: Plays subtle static pulses when `quality < 0.80` or when co-channel RF interference occurs.

## Related Pages

- [Field Reporting & Batteries](/guides/field-reporting)
- [Wearable Bodypack Wireless Mic](/items/bodypack_mic) · [Battery Charging Station](/items/battery_charger)
- [Broadcast Transmitter](/items/transmitter) · [Controls & HUD](/reference/controls)
