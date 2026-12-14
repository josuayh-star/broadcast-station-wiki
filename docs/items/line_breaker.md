# Broadcast Line Breaker

<ItemCard id="line_breaker" />

## Overview & How to Use

The **Broadcast Line Breaker** (`line_breaker`) is a manual and remotely controllable inline cut-off switch for both [Indoor PA System](/guides/pa-system) / studio lines and [Cable TV (CATV)](/guides/cable-tv) coaxial trunks.

1. Place the breaker inline between an upstream source (or CATV hub) and downstream devices (such as a wing of [Indoor PA Speakers](/items/pa_speaker) or a branch of [CRT TVs](/items/tv)).
2. **Right-click** with an empty hand to toggle between **OPEN (Signal Passing)** and **BLOCKED (Signal Cut)**.
3. Optionally, place the breaker downstream of a [Broadcast Computer](/items/computer) to toggle it remotely from the computer's GUI (`PA:ON` / `PA:CUT`).

## Power & Electrical Specs

Passive switching block — **no AC power required**.

## Technical Specs & Mechanics

- **Dual Network Support**:
  - **Studio / PA Mode**: Blocks or passes standard directed studio audio/video/PA signals (`resolveSignalInternal` returns `BroadcastSignal.OFF` when `blocking == true`).
  - **CATV Bus Mode**: Blocks or passes bidirectional multiplexed CATV CH 1–13 signals (`getCatvTraversalNeighbors` returns an empty set and BFS traversal stops when `blocking == true`).
- **Remote Computer Control**: Any [Broadcast Computer](/items/computer) scans its downstream graph (up to 256 nodes across connectors, signs, tickers, timers, and breakers). Its button toggles all reachable downstream line breakers simultaneously.
- **Blockstate**: Exposes `BLOCKING` (`true` / `false`) and updates `DeviceRegistry.updateOnAirStatus` immediately when toggled.
- **Cable Retrieval**: Right-click with **Shears**, use a [Cable Cutter](/items/cable_cutter), or **Shift + Right-click** with a cable to detach all input, output, and CATV cables.

## Related Pages

- [Indoor PA System Guide](/guides/pa-system)
- [Cable TV (CATV) Guide](/guides/cable-tv)
- [Indoor PA Speaker](/items/pa_speaker)
- [Broadcast Computer](/items/computer)
- [Cable TV Modulator](/items/cable_broadcaster)
