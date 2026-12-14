# Video Production

Build a multi-camera TV studio with live 3D camera feeds, instant production cuts, green/blue-screen compositing, and in-camera tape recording.

<WiringDiagram id="studio-multicam" />

## Studio Setup

1. **Power your cameras**: Supply **100–350V AC** (**220V** recommended) to each [Studio Camera](/items/camera).
2. **Wire inputs to the switcher**: Connect up to **8** video sources ([Studio Camera](/items/camera), [Tape Deck](/items/mc_player), [VCR Deck](/items/vcr), or [Broadcast Receiver](/items/broadcast_receiver)) to a [Video Switcher](/items/video_switcher).
3. **Add studio audio**: Wire a [Sound Mixer](/items/sound_mixer) into the switcher—it automatically uses the dedicated audio slot without taking one of the 8 video channels.
4. **Wire the output**: Connect the switcher's output to a [Broadcast Transmitter](/items/transmitter), [Broadcast Computer](/items/computer), [Auto Ticker](/items/auto_ticker), or studio signage.
5. **Cut live**: Open the [Video Switcher](/items/video_switcher) to switch channels and set on-screen CG, **Shift + Right-click** it to cycle inputs, or pair a [Switcher Remote](/items/switcher_remote) for wireless cuts up to **64 blocks** away.

## Multi-Camera & Recording

- **Viewfinder**: Right-click a powered [Studio Camera](/items/camera) to pan, tilt, and scroll-zoom (up to **~8.3x**). Press **`X`** to lock the angle and **`Shift`** to exit.
- **Record to tape**: Insert a [Blank Tape](/items/blank_tape) (or [Recorded Tape](/items/recorded_tape)) into a camera and press **`C`** inside the viewfinder to record.
- **Tally lights**: The top lamp glows **Red** when live on air, **Green** when powered in standby, and **Off** when unpowered or disconnected.

## Live Chroma Key Compositing

1. Build a backdrop behind your subject with [Studio Chroma Key Screen](/items/chroma_key_screen) blocks. **Shift + Right-click** with an empty hand to flip up to **2,048** connected blocks between **Green** and **Blue**.
2. Wire your foreground camera and a background [Tape Deck](/items/mc_player) into separate channels on the [Video Switcher](/items/video_switcher).
3. In the switcher GUI, **Shift + Click** the [Tape Deck](/items/mc_player) channel to set it as the background, then **Shift + Click** the camera channel to turn Chroma Key on.

## Tips

- Camera angles stay locked against accidental **Shift + Right-click** rotation while **`X`** lock is active in the viewfinder.
- Cutting to a [Tape Deck](/items/mc_player) channel (or setting it as a Chroma Key background) starts the deck automatically and pauses inactive decks.

## Related

- [Studio Camera](/items/camera)
- [Video Switcher](/items/video_switcher)
- [Switcher Remote](/items/switcher_remote)
- [Studio Chroma Key Screen](/items/chroma_key_screen)
- [Graphics, CG & Signage](/guides/graphics)
