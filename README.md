# Black Vector — Tactical Visual V2

Offline WebGL tactical game. Serve the repository over HTTPS or localhost. No external dependencies.

- index.html: campaign, controls, simulation and renderer
- tactical.js: procedural character, environment and weapon art
- tactical.css: HUD and menu styling
- sw.js: offline cache; increment version on release

## Review checklist
- Launch all five missions and training, check spawn counts and objective reachability.
- Test FPS/TPS/map, touch aiming, reload, single-shot and automatic weapons.
- Test iOS Safari, desktop and offline reload after cache upgrade.
- Verify software renderer and WebGL performance on low-end phones.

## Remaining work
Real rigged glTF characters, textured 3D first-person weapons, lighting/shadows, sound assets, collision improvements and automated browser tests. This version uses procedural meshes and SVG weapon art, not AAA assets.
