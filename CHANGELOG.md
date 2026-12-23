# Changelog

All notable changes to the Moo Breaker game will be documented in this file.

## [Unreleased]

### Added
- **Fruit Ninja-Inspired Visual Re-Skin** (juicy, lively aesthetic pass):
  - **Procedural fruit meshes** — added `makeSphereModel()` in `3dModels.js`, a UV sphere/ellipsoid generator (shared poles, quad interior bands, triangle caps, outward CCW winding). It produces the round silhouette all targets now use, replacing the recursive Menger-sponge brick geometry.
  - **Data-driven fruit registry** — new `src/js/fruits.js` is the single source of truth for the slicable set (Watermelon, Orange, Apple, Lemon, Kiwi, Lime, Plum, Peach). Each entry declares its silhouette (`radius`, `squash`) and palette (body colour for the mesh, `juice` colour for particles/splats). Adding or tweaking a fruit requires editing only this file. The bomb and slow-mo hazards reuse the same sphere model.
  - **New `src/js/fx.js` module** — houses the three 2D "juice" effects: floating score popups, juice splats, and combo tracking, all drawn in scene coordinates during the draw phase.
  - **Glossy specular shading** — `Entity` now accepts a `glossy` flag; the renderer adds a cheap specular highlight (`Math.pow(spec, 9)`) so fruit read as wet, shiny produce instead of flat solids.
  - **Coloured juice particles** — the spark system is now colour-aware (`addSpark(..., color)`, `sparkBurst(..., color)`), so each fruit bursts into its own juice colour; the damage "glue" rim also uses the fruit's juice colour (`makeTargetGlueColor`).
  - **Floating score popups** — `+10` / `+5` / combo text rises and fades at the slice point for immediate feedback.
  - **Combo system** — slicing 3 or more fruit within a 700 ms window chains into a combo and awards a bonus (`3x COMBO +3`).
  - **Juice splats** — a translucent juice splat is stamped onto the backdrop on each successful slice.
  - **Richer background** — a layered vertical gradient plus a radial vignette is composited over the environment artwork for depth.
  - **Tapered blade trail** — the swipe trail now renders a soft coloured glow behind a bright, tapered white core that narrows toward the tail, evoking a ninja blade.
  - **Illustrated worlds** — replaced flat level colours with a smoothly transitioning cycle of orchard, beach, dojo, and tropical-island backgrounds.
  - **Mobile background optimization** — added a compressed 900×1800 island image for narrow screens, reducing its download from about 5.9 MB to about 520 KB while preserving the original PNG and a full-resolution desktop JPEG.
  - **Installable PWA** — added app metadata and icons, service-worker registration, and offline caching for the game shell and assets.
  - **Moo Breaker branding** — updated the app title and main menu to feature the supplied bull logo and matching red accent.

- **Cube-Based Level Progression System** (from `feature/CUBE-BASED-LEVEL.MD`):
  - Replaced the score-based progression system with a target-based progression system.
  - Level progression follows a repeating mathematical sequence of 10, 15, 20, 25, and 30 cubes smashed.
  - The HUD now features a real-time "CUBES LEFT: {n}" indicator calculating remaining targets required for the next level.
  - Ensures robust integration by maintaining independence from game score math, bombs, and lives.

- **3-Lives System** (from `feature/3-lives.md`):
  - Players now begin each game with **3 lives** displayed as ❤️❤️❤️ in the HUD.
  - Both **bomb hits** and **missed bricks** (Ranked mode) each cost one life instead of triggering an instant Game Over.
  - The HUD lives display updates immediately after each mistake, with a bounce-flash animation to signal damage.
  - The game only ends when all 3 lives are exhausted, keeping existing explosion sounds and visual effects intact.
  - Lives reset to 3 automatically when starting or restarting a game.
  - Casual mode is unaffected — missed bricks still deduct 25 points as before.

### Changed
- **Targets are now 3D fruit** — regular targets spawn as glossy fruit meshes (varied size, colour and squash) instead of flat‑colour cubes/bricks. Tough targets remain fruit and are now telegraphed by a juice‑coloured rim rather than a distinct colour.
- **Object pools re-keyed for scalability** — target and fragment pools are now string‑keyed (`targetPool`/`fragPool` are `Map`s with lazily created buckets) so new fruit colours/models need no manual pool wiring.
- **Per‑particle colour** — spark particles carry their own colour, and the 2D draw pass batches them into one path per colour to keep the effect cheap.
- **HUD wording** — the progress indicator label changed from "CUBES LEFT" to "FRUIT LEFT" to match the new targets.
- **How It Works copy** — the in‑game guide now refers to slicing fruit, introduces the combo bonus, and updates the hazard/progression wording accordingly.
- **Ranked Mode Missed Brick**: Missing a brick in Ranked mode no longer causes an instant Game Over — it now costs one life via the 3-lives system.
- **Bomb Mechanic**: Bomb swipes no longer cause instant Game Over. Swiping a bomb now deducts one life from the player's ❤️ counter. Game Over only triggers when all lives are lost.

---

## [2.0.0] - 2026-09-22

### Refactored
- **File Modularization**: Refactored the monolithic gameplay architecture into distinct, maintainable modules (`state.js`, `actions.js`, `hud.js`, `globalConfig.js`, etc.). This structural improvement ensures cleaner codebase management and easier integration of new features.

### Added
- **Gameplay Sound Effects System** (from `feature/SOUND.md`):
  - Created a centralized Audio Manager (`audioManager.js`) to handle logic for game sound effects.
  - Implemented core sound cues: a confirmation sound on game start, an explosion/game-over sound, and an environment transition sound at 100-point milestones.
  - Integrated `splash.mp3` audio feedback that fires immediately whenever a regular brick is successfully slashed/smashed.
  - Added an accessible sound toggle button integrated with `localStorage` to save player preferences for enabling or muting audio across sessions.

- **Bomb Mechanic Feature** (from `feature/BOMB.md`):
  - Introduced hazardous Bomb objects that randomly spawn alongside regular score bricks.
  - Added critical game-over mechanics when a player accidentally swipes a bomb.
  - Implemented distinct visual effects (dark color model with spark/explosion animations) and sound effects to differentiate bombs from regular target bricks.
  
- **How It Works Page** (from `feature/HOW IT WORKS.md`):
  - Created a dedicated instruction menu overlay, accessible directly from the Main Menu.
  - Documented the game's objective, premise, and interaction controls for new players.
  - Integrated a prominently visible "Bomb Warning" instructing players to avoid swiping bombs.
  - Included a section detailing the new Dynamic Backgrounds and progression incentives.
  - Added a "Start Playing" button and intuitive navigation back to the main menu without breaking game flow.

- **Dynamic Backgrounds Feature** (from `feature/DYNAMIC-BACKGROUND.md`):
  - Engineered a Dynamic Background System that automatically updates the game environment every 100 points.
  - Crafted distinct, high-contrast color themes (Teal, Blue Night, Cosmic Space Purple, Sunset Red, Digital Green, and Deep Violet) fitting the suggested game environments without hindering readability or clashing with gameplay objects.
  - Added an unobtrusive milestone notification popup (e.g., "100 Points! New World Unlocked!") accompanied by smooth color transitions.
  - Handled progress tracking within ranked mode sessions and ensured the background resets gracefully upon game restarts.

### Fixed
- **Bomb Mechanic**: Resolved an issue where ignoring a bomb and letting it fall offscreen incorrectly resulted in a Game Over sequence. Ignoring bombs now correctly allows gameplay to proceed unaffected.
