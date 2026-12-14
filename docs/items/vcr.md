# VCR Deck

<ItemCard id="vcr" />

## Overview & How to Use

The **VCR Deck** is a 1-block TV cabinet and Video Cassette Recorder/Player. It can record live TV channels or wired studio feeds onto a **[Blank Tape](/items/blank_tape)** and play **[Recorded Tapes](/items/recorded_tape)** back onto a **[CRT TV](/items/tv)** or wired broadcast chain.

### Setup & Connections
The VCR Deck automatically links to a **CRT TV** in any of three ways:
1. Placed **directly underneath** the TV (classic TV stand setup).
2. Placed **horizontally adjacent** to the TV.
3. Wired from the VCR's output to the TV's direct input with **[Standard Cable](/items/broadcast_cable)** or **[Coaxial Cable](/items/coaxial_cable)**.

You can also wire a studio device (Camera, Video Switcher, Tape Deck, Broadcast Computer, etc.) into the VCR's **INPUT** terminal to record directly over cable, or wire the VCR's **OUTPUT** into a Switcher, Transmitter, or Computer.

### Controls (No GUI)
- **Insert Tape**: Right-click with a **Blank Tape** or **Recorded Tape** in hand.
- **Record / Play / Stop**: Right-click with an empty hand.
  - With a **Blank Tape** inside: Starts or stops **Recording** (`● REC`).
  - With a **Recorded Tape** inside: Starts or stops **Playback** (`▶ PLAY`). Starting playback on a connected TV automatically turns the TV **ON** and tunes it to **Channel 14**.
- **Eject Tape**: `Shift + Right-click` with an empty hand.
- **Retrieve Cables**: Right-click with **[Cable Cutter](/items/cable_cutter)** or Shears.

## Power & Electrical Specs

The VCR Deck has **no direct electrical wire terminals**. Instead, it draws operating power (`isPowered()`) from its connected setup:
- A connected **CRT TV** that is powered (`≥ 100 V`), **or**
- A powered upstream source wired to its **INPUT** (Camera, TV, Broadcast Computer, Tape Deck), **or**
- A powered downstream target wired to its **OUTPUT** (TV, Broadcast Computer, Transmitter, Video Switcher, or Connector).

> [!WARNING]
> If power is lost while recording, the VCR immediately stops and saves the recording up to that point, granting nearby players the **"Oh My Video!"** advancement.

## Technical Specs & Mechanics

- **VCR TV Channel**: Channel **`14`** (`VCR_CHANNEL = 14`).
- **Recording Restrictions**:
  - When recording from a connected TV, the TV must be turned **ON** and tuned to a channel **other than Channel 14** (`"Cannot record CH 14."`).
  - If neither a turned-on TV nor an active wired input signal is available, recording fails with `"Recording failed: No signal."`.
- **Multi-Segment Timeline Recording**:
  - Samples changes every tick up to **`256` segments** (`MAX_SEGMENTS = 256`).
  - Captures channel switches, media file paths and time offsets, camera positions, station name, top/bottom tickers, OSD clock/LIVE indicators, signal strength (`1–4`) & quality, and in-game day time.
- **Live Camera Video & Audio Capture**:
  - Live camera segments are captured client-side at **`15 FPS`** up to **`4,500 frames` (5 minutes)** into `broadcast_media/vcr_rec_<x>_<y>_<z>_<MMdd_HHmmss>.bvid`.
  - Live microphone/mixer audio present during camera recording is saved alongside it as a **48 kHz mono `.wav`** file (up to `300` 1-second chunks = **5 minutes**).
- **Auto-Stop Playback**: Playback stops automatically once the tape reaches its total recorded duration.
- **Advancements**: Finishing a VCR recording grants **"The Joy of Rewatching"**; playing back camera footage grants **"Is That Me?"**.
- **Breaking Behavior**: Stops any active recording, drops the inserted tape, and disconnects/drops all attached cables.

## Related Pages

- [Tapes & 24h Automation](/guides/tapes-and-automation)
- [Blank Tape](/items/blank_tape)
- [Recorded Tape](/items/recorded_tape)
- [CRT TV](/items/tv)
- [Tape Deck](/items/mc_player)
