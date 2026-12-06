# REFERENCE REBUILD 01

A five-scene Remotion edit based on the user's own 33.53-second talking-head source clip and the approved editorial reference direction.

## Source footage
The private source video is intentionally not committed to this public repository.
For a render, place the source at `public/source.mp4` in the private render workspace.

## Render
```bash
npm install
npm run render:reference
```
Output: `out/reference-rebuild-01.mp4`

## Current edit
- 1080 × 1920, 30 fps, 31.2 seconds (last CapCut slate excluded)
- Five scenes: kinetic opener; split-screen/circular portrait; editorial promise cards; dark split-screen statement; final decision frame
- Source audio retained as the continuous audio bed
- Captions timed from the verified Descript SRT transcript
- Oswald display and Manrope supporting fonts with Cyrillic support
- Lime accent system, editorial paper/ink palette, animated cards and progress indicators

## Current limitations
- The source file is not in this public repository; no rendered MP4 can be produced from CI until it is provided to a private rendering workspace.
- Background removal is not implemented. Split-screen layouts, crops, graphic panels and circular portrait masks are implemented as overlays; the original wall remains visible in footage crops.
- Music and custom sound effects are not yet mixed. The original speech audio is retained.
- This is a designed first pass, not a frame-accurate reproduction of the Instagram screen recording. The reference is used as visual direction rather than copied as a template.
