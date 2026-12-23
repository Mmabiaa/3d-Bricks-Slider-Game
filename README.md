# 🐂 Moo Breaker

> **Version 2.0.0** — A fast-paced, reflex-driven fruit-slicing game built with vanilla HTML, CSS, and JavaScript.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Play%20Now!-brightgreen)](https://bricks-game-mmabiaa.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-2.0.0-orange)](CHANGELOG.md)

---

## 📚 Table of Contents

- [About the Game](#-about-the-game)
- [Features](#-features)
- [Live Demo](#-live-demo)
- [File Structure](#-file-structure)
- [Getting Started](#-getting-started)
- [How to Play](#-how-to-play)
- [Changelog](#-changelog)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)

---

## 🕹️ About the Game

**Moo Breaker** is a fast-paced, reflex-driven browser game where players slice glossy 3D fruit off the screen to score points while avoiding deadly bombs. Juicy splashes, floating score popups and combo bonuses reward every clean cut, while illustrated worlds change as you clear levels.

Built entirely with **vanilla HTML5, CSS3, and JavaScript** — no frameworks, no dependencies, just pure performance.

---

## 🌟 Features

### 🍉 Core Gameplay
- **3D Rendered Fruit:** Real-time 3D projection and rendering with perspective, shadows, specular gloss and smooth physics. Fruit are generated procedurally from a data-driven registry (Watermelon, Orange, Apple, Lemon, Kiwi, Lime, Plum, Peach).
- **Slice Mechanics:** Slice fruit using a mouse or touchscreen. Speed and direction affect scoring and physics reactions.
- **Ranked & Casual Modes:** Play competitively in Ranked Mode (missed fruit cost a life) or relax in Casual Mode (missed fruit deduct points instead).
- **Slow-Motion Power-Up:** Slicing the special wireframe orb triggers a slow-motion effect with bonus spawns.

### ✨ Juicy Visual Effects
- **Juice Splashes:** Every fruit bursts into particles tinted with its own juice colour, plus a translucent splat stamped onto the backdrop.
- **Floating Score Popups:** `+10` / `+5` / combo text rises and fades at the slice point for immediate feedback.
- **Combo Counter & Bonus:** Slice 3 or more fruit in quick succession to chain a combo and earn bonus points.
- **Richer Backdrop & Blade Trail:** A layered gradient and vignette add depth, and the swipe trail renders as a bright, tapered ninja-blade slash.

### 💣 Bomb Hazard
- Bombs randomly spawn among the fruit. **Do not slice them!** Slicing a bomb costs one life and triggers a dramatic explosion effect and sound.
- Bombs that fall off-screen are safely ignored — the game continues.

### 🔊 Sound Effects System
- Powered by the **Web Audio API** for zero-latency, hardware-accelerated audio — optimized for both desktop and mobile.
- **Game Start Sound:** Plays when the player starts or restarts a game.
- **Splash Sound:** Fires on every successful brick smash — supports simultaneous overlapping playback with no lag.
- **Game Over Sound:** Plays when the player loses (brick missed or bomb swiped).
- **Dynamic Background Sound:** Plays on every completed level when the background changes.
- **Sound Toggle Button (🔊/🔇):** Mounted in the HUD. Preference is saved to `localStorage` and persisted across sessions.

### 🌄 Illustrated Dynamic Backgrounds
- The game cycles through four bundled environment illustrations: a **fruit orchard**, a **beach**, a **dojo**, and a **tropical island**.
- The background smoothly fades to the next scene whenever you complete a level, cycling through the images as you progress.
- Every new game starts in the orchard. A subtle dark overlay and vignette keep fruit and interface text visible against the artwork.
- Mobile screens load a smaller, compressed version of the tropical-island background; the original PNG is preserved.

### 📱 Installable PWA
- Install Moo Breaker from a supported browser on HTTPS or localhost.
- The app shell and game assets are cached so the game can launch offline after installation.

### 📖 How It Works Guide
- An in-game instruction menu accessible from the Main Menu explains the game objective, controls, bomb warnings, and background progression system.

---

## 🚀 Live Demo

▶️ **[Play the Game Now!](https://bricks-game-mmabiaa.vercel.app)**

---

## 📁 File Structure

```
3d-Bricks-Slider-Game/
│
├── index.html                  # Main entry point — game HTML structure & HUD
├── manifest.json               # Installable PWA metadata and app icons
├── service-worker.js           # Offline app-shell caching
│
├── src/
│   ├── css/
│   │   └── style.css           # All game styles, animations, menus & HUD
│   │
│   ├── js/
│   │   ├── globalConfig.js     # Global constants: colors, physics, camera, sizes
│   │   ├── state.js            # Global game state, enums, and localStorage high score
│   │   ├── PERF.js             # Performance measurement utilities
│   │   ├── utils.js            # Math, DOM, color, timing, 3D projection helpers
│   │   ├── 3dModels.js         # Procedural 3D model definitions (cube, sphere/fruit, fragment split)
│   │   ├── fruits.js           # Data-driven fruit registry: targets, hazards, colours & models
│   │   ├── Entity.js           # Entity class for 3D game objects
│   │   ├── getTarget.js        # Fruit/hazard spawning and object pool logic
│   │   ├── createBurst.js      # Burst/fragment explosion effect on fruit slice
│   │   ├── sparks.js           # 2D coloured spark/juice particle system
│   │   ├── fx.js               # 2D juice effects: score popups, splats, combo tracking
│   │   ├── hud.js              # HUD rendering: score, fruit left, slow-mo bar, milestone notifications
│   │   ├── menus.js            # Menu rendering and button click handlers
│   │   ├── audioManager.js     # Web Audio API sound manager: preloading, playback, mute toggle
│   │   └── actions.js          # Core game loop, physics tick, milestone & background logic
│   │
│   └── assets/
│       ├── img/                # Game image assets and PWA icons
│       └── sounds/
│           ├── game-start.mp3          # Sound played when starting a game
│           ├── game-over.mp3           # Sound played on game over
│           ├── dynamic-background.mp3  # Sound played on background milestone change
│           └── splash.mp3              # Sound played when a fruit is sliced
│
├── feature/                    # Feature specification documents
│   ├── BOMB.md
│   ├── DYNAMIC-BACKGROUND.md
│   ├── HOW IT WORKS.md
│   ├── 3-Lives.md
│   ├── CUBE-BASED-LEVEL.md
│   ├── HOW-IT-WORKS.md
│   ├── LEVEL.md
│   └── SOUND.md
├── Release/
│   └── v2.0.0-release-notes.md   # Official v2.0.0 release notes
│
├── CHANGELOG.md                # Full version history and change log
├── CONTRIBUTION.md             # Contribution guidelines
├── CODE_OF_CONDUCT.md          # Community code of conduct
├── LICENSE                     # MIT License
└── README.md                   # This file
```

---

## 🛠️ Getting Started

### Prerequisites

All you need is a modern web browser. No build tools, no package managers, no dependencies.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mmabiaa/3d-bricks-slider-game.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd 3d-bricks-slider-game
   ```

### Running the Game

Simply open `index.html` directly in your browser, or serve it with any local static server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser. 🌐

> **Note:** Running via a local server (rather than opening the file directly) is recommended to ensure audio assets load correctly due to browser security policies.

### Installing Moo Breaker

Serve the game over HTTPS or localhost, then choose **Install app** from your browser's install prompt or menu. Opening `index.html` directly as a file does not support PWA installation.

---

## 🎯 How to Play

| Action | Result |
|---|---|
| Click / Tap **PLAY GAME** | Start a Ranked game |
| Click / Tap **CASUAL MODE** | Start a Casual game |
| **Slice** a fruit fast | Score points + juice splash |
| **Slice** 3 fruit in quick succession | 🍉 Combo bonus (+N points) |
| **Slice** a bomb | 💥 Lose 1 Life |
| Miss a fruit (Ranked) | ❌ Lose 1 Life |
| Miss a fruit (Casual) | -25 points |
| Slice the **wireframe orb** | ⚡ Slow-Motion activated |
| Complete a **level** | 🌍 Background changes + sound cue |
| Press **P** | Pause / Resume |
| Click 🔊 / 🔇 | Toggle sound effects |

---

## 📋 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a full history of all changes, or read the [v2.0.0 Release Notes](Release/v2.0.0-release-notes.md) for the latest major update.

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTION.md](CONTRIBUTION.md) for guidelines on how to submit improvements or bug fixes.

---

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Special thanks to [Rajtlak](https://github.com/rajtilak-2020) for early contributions and support!
- Inspired by classic fruit-slicing and brick-swiping arcade games.
- Audio engine optimized using the Web Audio API specification.

---

<div align="center">
  Made with ❤️ by <a href="https://mmabiaa.vercel.app">Mmabiaa</a>
</div>
