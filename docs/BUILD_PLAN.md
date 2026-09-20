# NOIRÉA build plan

## Scope and disclosure
NOIRÉA is a fictional architecture study. All project facts live in `src/data/project.js`; the current visual world is procedurally rendered and makes no market, location, licensing, or availability claim.

## Architecture
The static-first shell delivers semantic content and a cinematic Canvas atmosphere without any network media dependency. The client layer isolates navigation, procedural renderer, scene observation, and lead validation. A production Next/React migration should preserve this separation: data, scene manager, media cache, lead adapters, and visual components must remain independently owned.

## Risks and fallbacks
This container has no FFmpeg and registry access is blocked, so no media packages or footage were acquired. The Canvas experience has a semantic DOM fallback; reduced-motion stops its render loop. The media register is intentionally empty rather than falsely verified.

## Performance
The initial world is procedural and asset-free. Canvas is one surface, one animation loop, and is disabled for reduced motion. Production frame sequences must be fetched progressively through a bounded LRU cache, never fully preloaded.
