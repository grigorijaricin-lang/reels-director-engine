# REELS DIRECTOR — Motion Engine Benchmark

Cloud-first A/B prototype comparing Remotion and HyperFrames.

## Benchmark brief
- 1080 × 1920, 30 fps, 10 seconds
- Four scenes: kinetic typography, animated statistic, layered editorial cards, final CTA
- Same message, palette, timing and visual intent in both engines
- User-provided references are aesthetic inspiration, not templates to copy

## Cloud render
GitHub Actions workflow: **REELS DIRECTOR A-B Benchmark**.
It installs Node.js, FFmpeg and project dependencies, checks HyperFrames, renders both implementations and uploads MP4 artifacts for 7 days.

Run manually: GitHub → Actions → REELS DIRECTOR A-B Benchmark → Run workflow.

## Local development
Requires Node.js 22+ and FFmpeg.

```bash
npm install
npm run studio
npm run render:remotion
npm run lint:hyperframes
npm run render:hyperframes
```

## Current scope and limitations
- Synthetic motion-graphics scene only; no source footage yet.
- Visual-first test; sound design will be a separate benchmark phase.
- A successful workflow and two MP4 artifacts are required before claiming a completed A/B render.
- Review Remotion's current commercial licensing terms before commercial deployment.
