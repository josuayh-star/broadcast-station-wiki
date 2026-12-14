# Auto Ticker

<ItemCard id="auto_ticker" />

## Overview & How to Use

The **Auto Ticker** is a Master Control Room (MCR) character generator that injects automated weather alerts, scheduled time announcements, emergency manual breaking news, and station branding onto TV and radio feeds.

- **Open Console**: **Right-click** with an empty hand.
- **Two Ways to Wire**:
  1. **Inline**: Wire an upstream source into the Auto Ticker and connect its output (supports **multiple** output targets) downstream toward a [Broadcast Transmitter](/items/transmitter), [Cable TV Modulator](/items/cable_broadcaster), etc.
  2. **Auxiliary CG Input**: Connect a standalone Auto Ticker (no input cable) to any unused channel on a [Video Switcher](/items/video_switcher) or [Broadcast Computer](/items/computer) to overlay its tickers and station name without interrupting the active video channel.
- **Retrieve Cables**: **Right-click** with Shears or a [Cable Cutter](/items/cable_cutter).

> [!NOTE]
> When wired **inline** downstream of another device (`inputSource != null`), if the upstream line is off-air (and has no active audio mixer feed), the Auto Ticker outputs `OFF` rather than transmitting an empty carrier.

## Power & Electrical Specs

| Property | Value |
| --- | --- |
| Minimum Operating Voltage | **100 V** AC |
| Maximum Safe Voltage | **350 V** AC |
| Internal Load Resistance | **1,000 Ω** |

If voltage drops below **100 V**, both ticker overlays and inline signal pass-through cut off immediately (`⚡ NO POWER (100V+)`).

## GUI Controls (`Master Control Auto Ticker (Auto Ticker / CG)`)

- **Top Control Row**:
  - **Mode**: **`🤖 AUTO`** or **`🚨 MANUAL`**
  - **Priority**: **`⚡ Priority: HIGH`** (overrides colliding slots and station name) or **`⚡ Priority: LOW`** (yields to PCR/switcher ticker on collision)
  - **Position**: **`📍 Pos: TOP`** (default—coexists cleanly above the switcher's bottom ticker) or **`📍 Pos: BOTTOM`**
- **Station & Style Row**:
  - **Station**: Station ID input box (up to `20` chars in GUI, `24` server-side)
  - **Style**: **`📜 Style: Marquee`** (scrolling) or **`📌 Style: Static`**
- **`🚨 MANUAL` Mode**:
  - **`🔴 Emergency ON` / `⏸ Standby`**: Immediately broadcasts the manual breaking news text (up to `200` chars in GUI, `256` server-side).
- **`🤖 AUTO` Mode — Weather Alert**:
  - **`🌧 Weather Alert: ON/OFF`**: Enables automatic rain and storm alerts.
  - **`Rain Priority`**: **`Time First`** or **`Weather First`** (determines priority when raining; thunderstorms always prioritize storm alerts while active).
  - **Rain / Storm Text**: Custom alert messages (up to `200` chars in GUI). Weather alerts play for **2 passes** followed by a **400-tick (20-second)** pause cycle.
- **`🤖 AUTO` Mode — Time Rules**:
  - **`⏰ Time Alert: ON/OFF`**: Master toggle for scheduled time announcements (supports up to **32** rules).
  - **Rule Navigation**: **`◀`**, page indicator (`1 / N`), **`▶`**, **`+Add`**, **`🗑Delete`**.
  - **Per-Rule Controls**: Enable toggle (`✔ ON` / `○ OFF`), **`Start HH:MM`**, **`End HH:MM`** (**Left-click `+5m`**, **Right-click `-5m`**, hold **`Shift`** for **`±1h`**), Repeat count (**Left/Right-click** cycles `Continuous`, `1`, `2`, `3`, `5` times), and **Time Text** box.
- **`✔ Save & Broadcast Ticker Settings`**: Saves and applies all settings (settings also save automatically when closing the GUI).

## Technical Specs & Mechanics

- **Dual-Zone Coexistence**: Because the Auto Ticker defaults to **`TOP`** while the [Video Switcher](/items/video_switcher) defaults to **`BOTTOM`**, both tickers can appear simultaneously on [CRT TVs](/items/tv).
- **Advancement**: Broadcasting `"National Nightly News"` (case-insensitive) over a live [Broadcast Transmitter](/items/transmitter) unlocks **Good Evening, I'm Jeremy Donaldson.**.

## Related Pages

- [Graphics, CG & Signage Guide](/guides/graphics)
- [Video Switcher](/items/video_switcher)
- [Broadcast Computer](/items/computer)
- [CRT TV](/items/tv)
- [Power & Electrical Specs](/getting-started/power)
