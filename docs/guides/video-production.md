# Video Production

Broadcast Station lets you build a live multi-camera television studio with real-time 3D camera feeds, instant production switching, chroma key compositing, and in-camera tape recording.

## Core Studio Workflow

1. **Power your cameras**: Wire each [Studio Camera](/items/camera) to an AC power network providing **100V–350V** (`1,000 Ω` internal load; nominal 220V).
2. **Route video & audio into the switcher**: Connect up to **8** video or program sources into a [Video Switcher](/items/video_switcher) (`INPUT 1`–`INPUT 8`), and optionally connect a [Sound Mixer](/items/sound_mixer) to the switcher's dedicated **`AUDIO IN`** port using [Standard Cable](/items/broadcast_cable).
3. **Wire the program output (`PGM OUT`)**: Route the switcher's `PGM OUT` to a [Broadcast Transmitter](/items/transmitter), [Broadcast Computer](/items/computer), [Auto Ticker](/items/auto_ticker), [VCR Deck](/items/vcr), or inline studio indicators ([ON AIR Sign](/items/on_air_sign), [Studio Timer](/items/studio_timer)).
4. **Cut live and manage CG**: Right-click the [Video Switcher](/items/video_switcher) to open the **Broadcast Video Switcher & CG Console**, use **Shift + Right-click** for quick next-input cuts, or pair a [Switcher Remote](/items/switcher_remote) for wireless cuts up to **64 blocks** away.

## Multi-Camera Framing & Viewfinder

- Right-clicking a powered [Studio Camera](/items/camera) with an empty hand opens its **4:3 Viewfinder** (`480 × 360` live feed resolution).
- Pan/tilt with the mouse (pitch clamped between **-80° and +80°**), zoom smoothly with the scroll wheel (FOV from **70°** down to **8.4°**, up to ~**8.3x**), press **`X`** to lock/unlock the camera angle, and press **`Shift`** to exit.
- Insert a [Blank Tape](/items/blank_tape) (or existing tape) into a [Studio Camera](/items/camera) and press **`C`** inside the viewfinder to record camera footage directly to a [Recorded Tape](/items/recorded_tape).
- On-camera **Tally Lights** automatically indicate status: **Red** when live on air, **Green** when powered and connected to a standby studio chain, and **Off/Dark Gray** when offline.

> [!NOTE]
> Live camera feeds render via **Vista** when installed, or via a standalone `480 × 360` OpenGL framebuffer fallback. If an **Iris/Oculus** shader pack is active without Vista, the standalone FBO camera pass is skipped.

## Live Chroma Key Compositing

Combine a live [Studio Camera](/items/camera) shot with a pre-recorded background feed from a [Tape Deck](/items/mc_player):

1. Build a backdrop behind your subject using [Studio Chroma Key Screen](/items/chroma_key_screen) blocks. Use **Shift + Right-click** with an empty hand to toggle up to **2,048** connected blocks between **Green (`#0CA422`)** and **Blue (`#0A20A8`)**.
2. Connect your foreground camera to one input on the [Video Switcher](/items/video_switcher) and your background [Tape Deck](/items/mc_player) to another input.
3. In the switcher GUI, **Shift + Click** the [Tape Deck](/items/mc_player) channel button (or use the **`BG`** selector button) to assign the background channel, then **Shift + Click** the camera channel (or click the **Key** toggle button) to activate compositing.
4. When active, the camera auto-scans rays (`2–24` blocks ahead) to detect whether the backdrop is green or blue and keys it cleanly over the background tape feed.

## Related Pages

- [Studio Camera](/items/camera)
- [Video Switcher](/items/video_switcher)
- [Switcher Remote](/items/switcher_remote)
- [Studio Chroma Key Screen](/items/chroma_key_screen)
- [Graphics, CG & Signage](/guides/graphics)
- [Power & Electrical Specs](/getting-started/power)
