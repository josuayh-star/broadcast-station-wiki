# Broadcast Computer

<ItemCard id="computer" />

## Overview & How to Use

The **Broadcast Computer** is the Master Control automation server for Broadcast Station. It routes up to **10 input lines (`LINE 1–10`)** and switches between them automatically on a **24-hour Minecraft day schedule**, or manually on demand.

1. Supply **100–350 V** AC power to the Broadcast Computer's electrical terminals.
2. Connect studio sources (Cameras, **[Tape Decks](/items/mc_player)**, **[Video Switchers](/items/video_switcher)**, **[Sound Mixers](/items/sound_mixer)**, Microphones, **[Auto Tickers](/items/auto_ticker)**, **[Broadcast Receivers](/items/broadcast_receiver)**, or Connectors) into the Computer (`LINE 1`–`LINE 10`).
3. Connect the Computer's **OUTPUT** to a **[Broadcast Transmitter](/items/transmitter)**, **[Cable TV Modulator](/items/cable_broadcaster)**, **[ON AIR Sign](/items/on_air_sign)**, or **[Broadcast Line Breaker](/items/line_breaker)**.
4. Right-click with an empty hand to open the **Broadcast Computer** console and configure your 24-hour schedule.

> [!TIP]
> While powered (`≥ 100 V`), the Broadcast Computer automatically **force-loads its own chunk and the chunks of all connected `LINE 1–10` source devices**, keeping scheduled broadcasts running even when nobody is in the studio.

## Power & Electrical Specs

| Property | Value |
| :--- | :--- |
| **Internal Resistance** | `500 Ω` |
| **Minimum Operating Voltage** | `100 V` |
| **Normal Operating Range** | `100 V – 350 V` (120–300 V nominal) |
| **Maximum Safe Voltage** | `350 V` (overheating past break temperature destroys the block and grants **"Technical Difficulties"** if live) |

## GUI Controls

### Header & Toolbar
| Control | Function |
| :--- | :--- |
| **Time & Voltage** | Shows current 24-hour Minecraft time (`HH:MM`) and terminal voltage (`V`). |
| **Auto/Manual** | Toggles between **Auto** (schedule-driven) and **Manual** override mode. |
| **+ Slot** | Appends a new 2-hour schedule entry (up to **48 entries** max). |
| **Sort** | Sorts all schedule entries chronologically (`00:00` → `23:59`). |
| **Reset** | Restores the default 7-slot 24-hour broadcast schedule. |
| **±5min** | Cycles the schedule time-step increment: `5m → 1m → 10m → 15m → 5m`. |

### Live Switcher & Audio Controls
| Control | Function |
| :--- | :--- |
| **`L1`–`L10`** | Immediately switches output to that line in **Manual** mode. Clicking the currently active manual line again starts a stopped Tape Deck on that line. |
| **Off-Air** | Switches output to `Line 0` (off-air) in **Manual** mode. |
| **Duck:ON / Duck:OFF** | Toggles automatic music ducking (`0.25×` volume on Tape Deck playback when live Microphone/Mixer/Sound Pad audio is active on the Computer). |
| **PA:ON / PA:CUT / No Brk** | Remotely toggles any **[Broadcast Line Breakers](/items/line_breaker)** wired downstream of the Computer. |
| **Music** | Cycles to the next loaded tape slot on the active (or first connected) **Tape Deck** and starts playback. |

### Right Panel (`L1`–`L10` Cable Ports)
- Color-coded labels: **Gray** = Unlinked, **Green** = Tape Deck playing, **Orange** = Tape Deck stopped, **Cyan** = Other connected device.
- **`x`**: Disconnects the cable from that line.
- **`▶` / `■`** (Tape Deck lines) or **`M`** (direct Microphone lines): Remotely toggles playback or microphone mute.

### 24-Hour Schedule Table (7 rows per page)
Use **`◀` / `▶`** or the mouse wheel to scroll pages. Each row contains:
- **`ON` / `OFF`**: Enables or disables the slot.
- **Start / End `◀` / `▶`**: Adjusts start/end `HH:MM` by the current minute step (`Shift + Click` adjusts by **±1 hour**).
- **`L1–L10` / `Off-Air`**: Cycles the target output line.
- **`T1–T6`**: Selects which Tape Deck cassette slot (`1–6`) to load (active when a Tape Deck is wired to that line).
- **`Auto` / `Manual`**: When set to **`Auto`**, entering the slot automatically switches the Tape Deck to `T1–T6` and restarts it from the beginning.
- **`x`**: Deletes the schedule entry (at least 1 entry is always kept).
- **Status (`◀ ON-AIR MM:SS`)**: Displays real-time remaining countdown until the slot ends (yellow at `≤15s`, red at `≤6s`).

## Technical Specs & Mechanics

- **24-Hour Clock Mapping**: `24,000 ticks` = 24 in-game hours (`1,000 ticks` per hour = 50 real-world seconds; `~16.67 ticks` per in-game minute). Tick `0` = `06:00`, Tick `6,000` = `12:00`, Tick `18,000` = `00:00`.
- **Midnight Wrap & Continuous Slots**: Slots crossing midnight (e.g., `21:00 ~ 00:00`, `23:00 ~ 02:00`) work seamlessly; setting Start Time equal to End Time (`00:00 ~ 00:00`) creates a 24-hour continuous slot.
- **Default 24h Schedule**:
  - `06:00–09:00`: `L1` (`Manual`) · `09:00–12:00`: `L2` `T1` (`Auto`) · `12:00–14:00`: `L3` (`Manual`) · `14:00–18:00`: `L2` `T2` (`Auto`) · `18:00–21:00`: `L1` (`Manual`) · `21:00–00:00`: `L2` `T3` (`Auto`) · `00:00–06:00`: `Off-Air` (`Line 0`)
- **Auxiliary Auto Ticker Merging**: Any **[Auto Ticker](/items/auto_ticker)** wired to any `LINE 1–10` merges its station ID and ticker overlays onto the Computer's output even while another line is on air.
- **Audio Hub & Mixer Fallback**: Automatically detects a wired **[Sound Mixer](/items/sound_mixer)** or direct Microphones/Sound Pads across `LINE 1–10` for live audio routing and auto-ducking.
- **Advancement**: Placing a Broadcast Computer grants **"24-Hour Non-Stop Garbage"**.

## Related Pages

- [Tapes & 24h Automation](/guides/tapes-and-automation)
- [Tape Deck](/items/mc_player)
- [Auto Ticker](/items/auto_ticker)
- [Sound Mixer](/items/sound_mixer)
- [Broadcast Transmitter](/items/transmitter)
- [Broadcast Line Breaker](/items/line_breaker)
