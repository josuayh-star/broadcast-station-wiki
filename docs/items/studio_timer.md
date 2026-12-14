# Studio Timer

<ItemCard id="studio_timer" />

## Overview & How to Use

The **Studio Timer** is a 2-block-wide wall-mounted LED digital clock and broadcast schedule countdown board for studio control rooms and live sets.

- **Placement**: Mounts flat on walls (`2` blocks wide visually; centered on the block you place). Placing a Studio Timer unlocks the **10 Seconds, Everybody!** advancement.
- **Wiring**: Connect the timer via [Standard Cable](/items/broadcast_cable) inline or as a branch from a [Broadcast Computer](/items/computer), [Video Switcher](/items/video_switcher), [Studio Camera](/items/camera), or other powered studio gear. It supports **1 input** and **multiple output targets** with pass-through.
- **Toggle Clock Mode**: **Right-click** with an empty hand to switch the upper clock display between **World Time** (`HH:MM:SS`) and **Real Time** (`HH:MM:SS`, local system time).
- **Retrieve Cables**: **Right-click** with Shears or a [Cable Cutter](/items/cable_cutter) to cut and retrieve attached cables.

## Power & Electrical Specs

The **Studio Timer** **does not require AC power wires**—it powers on automatically via its broadcast cable connection whenever linked to powered upstream or downstream studio equipment (as long as no inline device is unpowered or blocked by a [Broadcast Line Breaker](/items/line_breaker)).

| State | Light Level |
| --- | --- |
| Unpowered (no cable / powered link) | **0** |
| Cable-Powered Standby | **7** |
| `ON AIR` | **14** |

## Technical Specs & Mechanics

- **Two-Line LED Display**:
  - **Upper Line (Green)**: Live `HH:MM:SS` clock (World Time aligned so tick `0 = 06:00`, `6000 = 12:00`, `18000 = 00:00`, or local system Real Time).
  - **Lower Line (Status & Countdown)**:
    - **Connected to [Broadcast Computer](/items/computer) (Auto Mode)**:
      - During an active scheduled slot: Red **`● ON AIR MM:SS`** (or `HH:MM:SS` if ≥ 1 hour) counting down remaining airtime, or **`● ON AIR LIVE`** if continuous 24h.
      - Waiting for the next scheduled slot for this studio's tracked line: Amber **`-MM:SS`** (or `-HH:MM:SS`) countdown.
      - No upcoming scheduled entries: **`AUTO IDLE`** (or **`● ON AIR LIVE`** if live via fallback).
    - **Connected to [Broadcast Computer](/items/computer) (Manual Mode)**: **`● ON AIR LIVE`** when live, **`STANDBY`** otherwise.
    - **Connected to [Video Switcher](/items/video_switcher) (no Computer)**: **`● ON AIR LIVE`** when on air, **`READY`** when on standby.
- **10-Second Warning Blink**: When **`≤ 10` seconds** remain before a scheduled broadcast starts or ends, the lower countdown line blinks rapidly at **4 Hz** (`250 ms` interval).
- **Graph Caching**: Re-evaluates upstream/downstream computer/switcher topology every **5 ticks** (4 Hz) or immediately when cable connections change.

## Related Pages

- [Graphics, CG & Signage Guide](/guides/graphics)
- [Broadcast Computer](/items/computer)
- [ON AIR Sign](/items/on_air_sign)
- [Video Switcher](/items/video_switcher)
- [Tapes & 24h Automation](/guides/tapes-and-automation)
