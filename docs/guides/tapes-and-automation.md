# Tapes & 24-Hour Automation

Broadcast Station supports pre-recorded video and audio programming alongside live studio feeds. You can record in-game broadcasts or camera footage onto tapes, burn external video/audio/image files from your computer, play multi-cartridge playlists on a **Tape Deck**, and automate a full 24-hour broadcast schedule using the **Broadcast Computer**.

---

## Tape Lifecycle Overview

```
[Blank Tape]
   ├──▶ Studio Camera (press C in Viewfinder) ──▶ [Recorded Tape] (.bvid camera clip)
   ├──▶ VCR Deck (record TV or cable line)    ──▶ [Recorded Tape] (multi-segment timeline)
   └──▶ Tape Workbench (burn broadcast_media) ──▶ [Recorded Tape] (external MP4/MP3/WAV/OGG/GIF/image)
                                                        │
                         ┌──────────────────────────────┼──────────────────────────────┐
                         ▼                              ▼                              ▼
                   [VCR Deck]                     [Tape Deck]              [Studio Sound Effects Pad]
             (Direct TV CH 14 or           (6-slot playback deck for          (4 custom SFX slots
               wired output)               Broadcast Computer / TX)             MC1–MC4)
```

- **[Blank Tape](/items/blank_tape)**: Crafted in batches of 2 (stack size 16). Required for recording with a Studio Camera, VCR Deck, or Tape Workbench.
- **[Recorded Tape](/items/recorded_tape)**: Unstackable (stack size 1) and has **no crafting recipe**. Every Recorded Tape stores metadata such as program title, source type (`CAMERA`, `VCR_AIR`, or `FILE`), media path, duration, and—for VCR recordings—a timeline of up to 256 segments.

---

## External Media Conversion (`broadcast_media`)

The **[Tape Workbench](/items/tape_workbench)** lets you burn media files stored in the `broadcast_media` folder inside your Minecraft game directory (for example, `.minecraft/broadcast_media/`). Click the **Folder** button inside the Tape Workbench GUI to open this directory directly.

### Supported File Formats & Libraries

| Category | Extensions | Decoding / Playback Details |
| :--- | :--- | :--- |
| **Video** | `.mp4`, `.bvid` | `.mp4` is decoded in pure Java via **JCodec** (requires **H.264 / AVC** with `yuv420p` pixel format). Frames larger than `640×480` are automatically scaled down to fit retro 4:3 CRT resolution. `.bvid` is Broadcast Station's native 15 FPS JPEG frame container created by cameras and VCRs. |
| **Audio** | `.mp3`, `.wav`, `.ogg` | `.mp3` is decoded in pure Java via **JLayer** with an O(1) seek index. `.wav` uses Java `AudioSystem` PCM, and `.ogg` uses LWJGL **STB Vorbis**. On TVs, audio-only tapes display an animated **AUDIO CASSETTE** screen with spinning reels and VU equalizer bars. |
| **Image / Animation** | `.gif`, `.png`, `.jpg`, `.jpeg` | Animated `.gif` files preserve per-frame timing delays. Static images (`.png`, `.jpg`, `.jpeg`) remain on screen until stopped or switched. |
| **MP4 Audio** | Embedded AAC or companion `.wav` | MP4 AAC audio tracks are decoded via **JAAD**, or played from a matching `<filename>.wav` companion file if present. |

### Automatic FFmpeg Transcoding

When the mod scans `broadcast_media` (or encounters an unsupported video codec during playback), it checks for an `ffmpeg` installation in your system `PATH`, Windows WinGet links/packages, `C:\Program Files\ffmpeg\bin\ffmpeg.exe`, or `C:\ffmpeg\bin\ffmpeg.exe`:

- Non-H.264 `.mp4`, `.webm`, `.mkv`, and `.avi` files are automatically transcoded to `<name>_converted.mp4` (`libx264`, `yuv420p`, `-preset ultrafast`, `-crf 23`, AAC `128k`) along with a `<name>_converted.wav` (`48 kHz` stereo `pcm_s16le`) audio track.
- Compatible H.264 `.mp4` files automatically get a companion `<name>.wav` extracted if one does not already exist.
- Once `<name>_converted.mp4` exists, media resolution automatically prefers the converted file when playing `<name>.mp4`.

---

## Recording & Burning Tapes

### 1. Burning External Media (Tape Workbench)
1. Place your media file inside `broadcast_media/`.
2. Open the **[Tape Workbench](/items/tape_workbench)** (requires no electrical power).
3. Put a **[Blank Tape](/items/blank_tape)** into the **Blank Tape** input slot (left).
4. Use **`◀`** / **`▶`** to pick a file (or type the filename) and enter a **Broadcast Title**.
5. Click **Record Tape** to output the **[Recorded Tape](/items/recorded_tape)** in the right slot.

### 2. Recording Live TV or Studio Feeds (VCR Deck)
The **[VCR Deck](/items/vcr)** connects to a **[CRT TV](/items/tv)** placed directly above it, horizontally adjacent to it, or wired via **[Standard Cable](/items/broadcast_cable)**. It can also record directly from a wired upstream studio cable (such as a Camera, Video Switcher, Tape Deck, or Broadcast Computer).

1. Right-click the VCR Deck with a **Blank Tape** to insert it.
2. Ensure the TV (or connected source) is powered and tuned to a live channel (**Channel 14 cannot be recorded**).
3. Right-click the VCR Deck with an empty hand to start recording (`● REC`), and right-click again to stop.
4. `Shift + Right-click` with an empty hand to eject the finished tape.

Key VCR recording mechanics:
- **Multi-Segment Timeline**: Records up to **256 segments**, tracking channel switches, ticker/station overlays, signal quality/static, and in-game day time.
- **Live Camera Capture**: When recording a live camera feed, frames are captured at **15 FPS** up to **4,500 frames (5 minutes)** into `broadcast_media/vcr_rec_<x>_<y>_<z>_<MMdd_HHmmss>.bvid`, paired with a 48 kHz mono `.wav` (up to 5 minutes) if live voice/mixer audio is present.
- **Power Loss Protection**: If power fails mid-recording, the VCR automatically finalizes the tape up to the moment of blackout (and grants the *"Oh My Video!"* advancement).

### 3. Recording Directly in a Studio Camera
1. Right-click a **[Studio Camera](/items/camera)** with a **Blank Tape** to load it.
2. Enter the viewfinder (right-click with an empty hand) and press **`C`** to start/stop recording (`640×480`, `15 FPS`, max **120 seconds / 1,200 frames**).
3. `Shift + Right-click` the camera with an empty hand to eject the recorded `.bvid` tape.

---

## Multi-Tape Studio Playback (Tape Deck)

The **[Tape Deck](/items/mc_player)** is the primary studio playback machine for radio and TV automation:
- **Electrical Specs**: Requires **100 V** minimum (100–350 V normal operating range, **1000 Ω** resistance, **350 V** max safe voltage; 3-second / 60-tick low-power grace period before shutoff).
- **6 Cassette Slots**: Holds up to 6 **Recorded Tapes** (Blank Tapes without media are rejected).
- **4 End-of-Playback Modes**:
  - **End: Repeat One** (default): Loops the active tape continuously.
  - **End: Play Next**: Advances sequentially to the next occupied slot.
  - **End: Shuffle**: Randomly selects a different occupied slot.
  - **End: Freeze Frame**: Holds on the last frame when playback reaches the end.
- **Standby Behavior**: When powered and loaded with a tape while stopped, it outputs a `STANDBY` slate showing the selected tape's title.

---

## 24-Hour Automation (Broadcast Computer)

The **[Broadcast Computer](/items/computer)** acts as a 10-input Master Control router and 24-hour scheduler.

### Electrical & Chunk-Loading Specs
- **Electrical**: Requires **100 V** minimum (**500 Ω** resistance, **350 V** max safe voltage).
- **Automatic Chunk Loading**: While powered (`≥ 100 V`), the Broadcast Computer automatically force-loads its own chunk and the chunks of all wired `LINE 1–10` source devices so scheduled broadcasts keep running even when players leave the studio.

### Minecraft 24-Hour Clock Mapping
The schedule runs on Minecraft's 24,000-tick day cycle (20 real-world minutes per full day):
- **1 in-game hour** = `1,000 ticks` (50 real-world seconds)
- **1 in-game minute** ≈ `16.67 ticks` (~0.83 real-world seconds)
- `06:00` = tick `0` · `12:00` = tick `6,000` · `18:00` = tick `12,000` · `00:00` = tick `18,000`

### Wiring `LINE 1–10` & Auxiliary Devices
1. Wire up to **10 studio sources** into the Broadcast Computer (`LINE 1` through `LINE 10`): Tape Decks, Cameras, Video Switchers, Sound Mixers, Microphones, Broadcast Receivers, Auto Tickers, or Connectors.
2. Wire the Broadcast Computer's **OUTPUT** to a **[Broadcast Transmitter](/items/transmitter)**, **[Cable TV Modulator](/items/cable_broadcaster)**, or downstream signage/breakers.
3. **Auxiliary Auto Tickers**: Any **[Auto Ticker](/items/auto_ticker)** connected to another `LINE` still merges its station ID and ticker overlays onto the active broadcast.
4. **Live Voice & Auto Ducking**: If a Sound Mixer, Microphone, or Sound Pad is connected to the Computer, enabling **Duck:ON** automatically lowers Tape Deck music volume to `25%` whenever live voice audio is active.
5. **Line Breaker Control**: Downstream **[Broadcast Line Breakers](/items/line_breaker)** can be opened or blocked directly from the Computer's **`PA:ON` / `PA:CUT`** button.

### Programming the Schedule
- **Slots**: Up to **48 schedule entries**. Each entry has `ON/OFF`, Start Time (`HH:MM`), End Time (`HH:MM`), Target Line (`L1–L10` or `Off-Air`), Tape Slot (`T1–T6` when a Tape Deck is on that line), and `Auto`/`Manual` tape trigger mode.
- **Auto Tape Trigger (`Auto`)**: When the clock enters a slot set to `Auto` with a Tape Deck on that line, the Computer automatically switches the Tape Deck to the configured slot (`T1–T6`) and starts playback from the beginning. Leaving an active line stops the previous line's Tape Deck.
- **Special Time Ranges**:
  - Ranges crossing midnight (such as `21:00 ~ 00:00` or `23:00 ~ 02:00`) wrap cleanly.
  - Setting Start Time equal to End Time (`00:00 ~ 00:00`) creates a continuous 24-hour slot.
- **Minute Step**: Cycle `±5min` (`5m → 1m → 10m → 15m`) or hold `Shift` while clicking `◀` / `▶` to step by **±1 hour**.
- **Manual Override**: Clicking `L1–L10` or `Off-Air` switches to **Manual** mode immediately. Click **Auto/Manual** at any time to return to automated scheduling.

---

## Related Pages

- [Tape Workbench](/items/tape_workbench) · [Blank Tape](/items/blank_tape) · [Recorded Tape](/items/recorded_tape)
- [Tape Deck](/items/mc_player) · [VCR Deck](/items/vcr) · [Broadcast Computer](/items/computer)
- [Video Production](/guides/video-production) · [Audio & Sound](/guides/audio) · [Cables, Connectors & Tools](/guides/cables-and-tools)
