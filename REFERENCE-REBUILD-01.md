# REFERENCE REBUILD 01

This branch adds a first Remotion composition based on the user's 35.9-second Instagram screen recording.

## Source footage
The original talking-head clip is intentionally not committed to this public repository.
Place the approved source video at:

`public/source.mp4`

The composition references it through Remotion's `staticFile('source.mp4')`.

## Render
```bash
npm install
npm run render:reference
```

Output: `out/reference-rebuild-01.mp4`

## Composition
- 1080 × 1920, 30 fps, 33.5 seconds
- Five editorial scenes: talking-head opener, paper/circular portrait, product-card layout, dark talking-head composite, closing checklist
- Oswald display typography and Manrope supporting typography, with Cyrillic font files
- Source footage remains a separate video layer so it can be reframed and reused in circular masks
- Graphic backgrounds, cards, labels and progress elements are independent layers

## Important
This is a first structural recreation, not a frame-perfect clone. The source recording includes Instagram UI and compression; exact original animation curves, source assets, and audio mix cannot be recovered from a screen recording. Background removal is not included in this first pass and requires a separate segmentation/preprocessing step.
