# Astera-GB

A standalone 2D top-down Pokémon-inspired RPG prototype, targeting the visual language and technical constraints of the Game Boy Advance era.

## Project direction

- Original world: Astera and Seliana, separated by the Great Blue.
- First playable location: Newark, a small coastal town in southeast Astera.
- Newark landmarks: coastal homes, harbor atmosphere, and the Pokémon Research Centre.
- Visual target: 2D pixel art, tile-based maps, compact palettes, readable silhouettes, and GBA-era presentation.
- This repository is independent from the earlier 3D/browser prototype.

## Technology

The prototype uses **Phaser 3 + Vite**. Phaser provides a focused 2D tilemap, camera, input, and scene foundation while remaining easy to run locally in a browser.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Initial milestone

The first milestone is a stable, playable Newark blockout: top-down movement, camera bounds, collision-ready tile layers, and a small coastal environment. Replace placeholder graphics with approved project assets as they become available.

## Repository layout

- `src/main.js` — Phaser bootstrap.
- `src/game/` — scenes and game systems.
- `src/style.css` — page and canvas presentation.
- `public/assets/` — runtime assets (add sprites, tilesets, and maps here).
- `docs/` — design and implementation notes.
