# Graphics, CG & Signage

Broadcast Station includes on-screen broadcast character generation (CG), automated emergency/weather/time tickers, an in-studio anchor teleprompter, and cable-driven studio status signage.

## On-Screen Broadcast Graphics (OSD & Tickers)

Broadcast graphics rendered onto [CRT TVs](/items/tv) support **dual-zone tickers** (Bottom and Top) alongside station branding, a clock, and a live badge:

- **Program CG ([Video Switcher](/items/video_switcher))**: Sets the **Station Name** (up to 16 chars in the input box, stored up to 32), **Time** (`World` / `Real` / `OFF`), **`LIVE`** watermark toggle, and a **Breaking News Ticker** with **Size** (`Small` / `Medium` / `Large`), **Position** (`Top` / `Bottom`), and **Style** (`Marquee` / `Static`).
- **Master Control CG ([Auto Ticker](/items/auto_ticker))**: Requires **100V+** AC power (`1,000 Ω`). Can run inline in a signal chain or on an auxiliary input port of a [Video Switcher](/items/video_switcher) or [Broadcast Computer](/items/computer) without overriding the main video feed.
  - **AUTO Mode**: Triggers **Weather Alerts** (Rain and Storm/Thunder) and up to **32** scheduled **Time Rules** with configurable start/end times (`HH:MM`) and repeat counts (`Continuous`, `1`, `2`, `3`, or `5` times).
  - **MANUAL Mode**: Broadcasts an immediate emergency ticker when **Emergency ON** is active.
  - **Priority & Slot Coexistence**: Defaults to **TOP** slot and **HIGH** priority so Master Control alerts coexist above the Video Switcher's bottom ticker or override colliding slots when set to `HIGH`.

> [!TIP]
> Broadcasting a ticker containing `"National Nightly News"` (case-insensitive) through a live [Broadcast Transmitter](/items/transmitter) unlocks the **"Good Evening, I'm Jeremy Donaldson."** advancement.

## Studio Floor Aids & Signage

- **[News Anchor Teleprompter](/items/teleprompter)**: Powered by **100V–350V** AC (`1,200 Ω`), emits light level **5** when powered. Displays multi-line scripts (up to **16,384** characters) on a 45° beamsplitter glass hood that shoots transparently through to a camera placed behind it. Supports **AUTO** smooth scrolling (speed **1–10**), **MANUAL** line stepping (`PageUp` / `PageDown` keybinds within 8 blocks or while looking at it), **Small / Med / Large** text, horizontal **Mirror**, and **`.txt` file import** (UTF-8, UTF-16, or MS949).
- **[ON AIR Sign](/items/on_air_sign)**: Passive wall-mounted sign (no AC power required) wired inline or on an indicator branch. Lights up (light level **14**) only when its circuit actually reaches an actively broadcasting transmitter, relay, or CATV modulator—granting **"Going in 5! 4! 3!..."** when lit.
- **[Studio Timer](/items/studio_timer)**: Passive 2-block-wide wall-mounted LED clock and schedule countdown display (powered via broadcast cable from powered upstream/downstream studio gear). Emits light level **7** on standby and **14** when `ON AIR`. Right-click with an empty hand to toggle **World Time** vs **Real Time (`HH:MM:SS`)** on the upper line while the lower line tracks [Broadcast Computer](/items/computer) schedule countdowns (`-MM:SS` wait / `MM:SS` remaining, blinking at 4 Hz in the final **10 seconds**).

## Related Pages

- [Auto Ticker](/items/auto_ticker)
- [News Anchor Teleprompter](/items/teleprompter)
- [ON AIR Sign](/items/on_air_sign)
- [Studio Timer](/items/studio_timer)
- [Video Switcher](/items/video_switcher)
- [Tapes & 24h Automation](/guides/tapes-and-automation)
