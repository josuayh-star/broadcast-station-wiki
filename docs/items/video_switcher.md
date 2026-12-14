# Video Switcher

<ItemCard id="video_switcher" />

## Overview & How to Use

The **Video Switcher** is the central Production Control Room (PCR) console for multi-camera live broadcasting. It accepts up to **8** video/program input channels (`INPUT 1`–`INPUT 8`), **1** dedicated `AUDIO IN` port for a [Sound Mixer](/items/sound_mixer), and routes the selected Program (`PGM`) signal—along with broadcast CG graphics and chroma key compositing—out through `PGM OUT`.

- **Open Console GUI**: **Right-click** with an empty hand.
- **Quick Cut**: **Shift + Right-click** with an empty hand to immediately switch to the next connected input channel (or cycles `1 → 8` if none are connected).
- **Wiring Rules**:
  - Video/program sources ([Studio Camera](/items/camera), [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), [Broadcast Receiver](/items/broadcast_receiver), etc.) connect sequentially to `INPUT 1`–`INPUT 8`.
  - A [Sound Mixer](/items/sound_mixer) stream automatically routes into the dedicated **`AUDIO IN`** port instead of consuming one of the 8 video inputs.
  - Raw microphones cannot connect directly—route microphones through a [Sound Mixer](/items/sound_mixer) first.
- **Rotate Console**: Supports Create Wrench rotation (`onWrenched` / `onSneakWrenched`).
- **Retrieve Cables**: Use Shears (or a [Cable Cutter](/items/cable_cutter)) to disconnect and retrieve all attached cables.

## Power & Electrical Specs

The **Video Switcher** is a passive signal-routing console and **does not require AC electrical power**.

## GUI Controls (`Broadcast Video Switcher & CG Console`)

- **PGM Header Bar**: Shows active channel (`PGM: CH X (Name)`), live status (`[🔴 LIVE ON AIR]` or `[STANDBY]`), and active Chroma Key badge (`[KEY:CHx]` or `[KEY:NO BG]`).
- **Channel Buttons (`1`–`8`)**:
  - **Click**: Cuts Program (`PGM`) immediately to that channel (`▶ X`).
  - **Shift + Click (non-MC channel)**: Switches to that channel and toggles **Chroma Key** (`XK`).
  - **Shift + Click ([Tape Deck](/items/mc_player) channel)**: Assigns or clears that channel as the **Chroma Key Background** (`XB`).
- **Station Name / Logo**: Text field (up to `16` chars in GUI; default `JBC TV`) + **`AUDIO: ...`** status badge showing the dedicated audio input.
- **Clock Toggle**: Cycles **`🕒 Time: World`** → **`🕒 Time: Real`** → **`🕒 Time OFF`**.
- **LIVE Badge Toggle**: Toggles **`🔴 LIVE ON`** / **`○ LIVE OFF`**.
- **Breaking News & Ticker OSD**: Text field (up to `64` chars) and status toggle (**`📡 On Air`** / **`⏸ Paused`**).
- **OSD Formatting**:
  - **Size**: `Small` / `Medium` / `Large`
  - **Position**: `Pos: Top` / `Pos: Bottom`
  - **Style**: `Style: Marquee` (scrolling) / `Style: Static` (centered)
- **Chroma Key Row**:
  - **`🎨 Key CHx: ON/OFF`**: Toggles Chroma Key on the active non-MC channel.
  - **`🖼 BG: None / CHx`**: Cycles through connected non-active channels as the manual background source.
- **`✔ Apply CG & Ticker Now`**: Sends and persists all CG/ticker/BG settings.

## Technical Specs & Mechanics

- **Blockstate**: `FACING` and `ON_AIR` (`boolean`, set by the circuit solver when `PGM OUT` reaches a live broadcast).
- **Automatic Tape Deck Sync**: Cutting to a channel containing a [Tape Deck](/items/mc_player) (or assigning one as the Chroma Key background) automatically starts playback of powered decks with tapes inserted and stops inactive upstream decks.
- **Auxiliary Auto Ticker Merging**: Any standalone [Auto Ticker](/items/auto_ticker) wired into an inactive channel (`1–8`) automatically merges its ticker/station overlay onto the program output without replacing the active video feed.
- **Advancement**: Switching channels **10 times** within a **60-tick (3-second)** window unlocks **Fire That Director!**.

## Related Pages

- [Video Production Guide](/guides/video-production)
- [Switcher Remote](/items/switcher_remote)
- [Studio Camera](/items/camera)
- [Studio Chroma Key Screen](/items/chroma_key_screen)
- [Auto Ticker](/items/auto_ticker)
