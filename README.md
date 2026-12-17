# Pixel Arcade

A retro game website: pick a console, pick a game and play it in the browser.

![Home page](docs/home.png)

- **8 consoles:** NES, SNES, Game Boy / Color, Game Boy Advance, Genesis / Mega Drive, Master System, Atari 2600 and PC Engine.
- **32 free games** built in. All are open-licensed homebrew (see [CREDITS.md](CREDITS.md)).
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

Then open http://localhost:8080. Use a different port with `PORT=3000 docker compose up -d --build`.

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

## Add a game

1. Put the ROM in `public/roms/<console>/` and, if you have one, a screenshot in `public/covers/`.
2. Add an entry to [`src/data/games.js`](src/data/games.js):

```js
{
  id: "my-game",
  console: "nes",            // nes, snes, gb, gba, genesis, sms, atari2600, pce
  title: "My Game",
  developer: "Me",
  year: 2025,
  genre: "Platformer",
  players: "1",
  license: "MIT",
  source: "https://github.com/me/my-game",
  rom: "/roms/nes/my-game.nes",
  cover: "/covers/my-game.png", // optional; a neon label is generated otherwise
  description: "One or two sentences.",
},
```

Only add games you have the right to share. Commercial ROMs are copyrighted.

## Project layout

```
src/data/        consoles and the game list
src/pages/       home, console shelf, player, library, about
src/player/      code that runs inside the emulator iframe (play.html)
src/lib/         IndexedDB (uploads, save states) and localStorage (favourites)
public/roms/     built-in ROMs
scripts/         copies EmulatorJS into public/ before dev and build
Dockerfile       Node build stage + nginx
```

## Support

If you enjoy Pixel Arcade, you can [buy me a coffee](https://buymeacoffee.com/SAghdam) ☕

## Licence

The site's own code is MIT. Games, emulator and cores keep their own licences, listed in [CREDITS.md](CREDITS.md).
