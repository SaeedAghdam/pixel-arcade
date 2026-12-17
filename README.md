# Pixel Arcade

A retro game website: pick a console, pick a game and play it in the browser.

![Home page](docs/home.png)

- **8 consoles:** NES, SNES, Game Boy / Color, Game Boy Advance, Genesis / Mega Drive, Master System, Atari 2600 and PC Engine.
- **38 free games** built in. All are open-licensed homebrew (see [CREDITS.md](CREDITS.md)).
- **Upload your own ROM:** drop in a file you own and play it. It's stored only in your browser.
- **Save states:** three slots per game with screenshots, kept in the browser.
- **Gamepads, keyboard and touch controls** (EmulatorJS handles all three).
- **Favourites and recently played**, no account needed.
- Fully self-hosted: the emulator and cores are bundled at build time, so nothing loads from a CDN.

Built with React + Vite. Emulation by [EmulatorJS](https://emulatorjs.org).

## Run with Docker

```bash
docker compose up -d --build
```

Then open http://localhost:8080. The `games/` folder is mounted into the container, so new games show up without rebuilding. Use a different port with `PORT=3000 docker compose up -d --build`.

Stop it with:

```bash
docker compose down
```

## Develop locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

`npm run dev` and `npm run build` first copy EmulatorJS and the cores from `node_modules` into `public/emulatorjs`.

## Add a game (no rebuild needed)

The game library lives in the [`games/`](games) folder. `docker compose` mounts it into the
container, so you can add games while the site is running:

1. Copy the ROM into the console's folder, for example `games/nes/my-game.nes`.
2. Optional: add a cover `games/nes/my-game.png` and details `games/nes/my-game.json`.
3. Refresh the page.

See [games/README.md](games/README.md) for the folder names and the `.json` fields.
Only add games you have the right to share. Commercial ROMs are copyrighted.

## Project layout

```
games/          the game library (mounted into Docker)
src/data/        console definitions
src/pages/       home, console shelf, player, library, about
src/player/      code that runs inside the emulator iframe (play.html)
src/lib/         games-folder scanner, IndexedDB (uploads, save states), favourites
scripts/         copies EmulatorJS into public/ before dev and build
Dockerfile       Node build stage + nginx
```

## Support

If you enjoy Pixel Arcade, you can [buy me a coffee](https://buymeacoffee.com/SAghdam) ☕

## Licence

The site's own code is MIT. Games, emulator and cores keep their own licences, listed in [CREDITS.md](CREDITS.md).
