# Game library

Every game on the site comes from this folder. Docker mounts it into the container, so you can
add, change or remove games while the site is running. Refresh the page to see changes.

## Add a game

Put the ROM in the folder for its console:

| Folder | Console | ROM files |
|---|---|---|
| `nes/` | NES | `.nes` |
| `snes/` | SNES | `.sfc` `.smc` |
| `gb/` | Game Boy / Color | `.gb` `.gbc` |
| `gba/` | Game Boy Advance | `.gba` |
| `genesis/` | Genesis / Mega Drive | `.md` `.gen` `.smd` `.bin` |
| `sms/` | Master System / Game Gear | `.sms` `.gg` |
| `atari2600/` | Atari 2600 | `.a26` `.bin` |
| `pce/` | PC Engine | `.pce` |

`.zip` and `.7z` archives work too.

That's all you need. The title is made from the file name, for example `super-cool-game.nes`
shows as "Super Cool Game".

### Optional extras

Give them the same name as the ROM:

- **Cover:** `super-cool-game.png` (or `.jpg`, `.gif`, `.webp`)
- **Details:** `super-cool-game.json`

```json
{
  "title": "Super Cool Game",
  "developer": "Someone",
  "year": 2024,
  "genre": "Platformer",
  "players": "1-2",
  "license": "MIT",
  "source": "https://github.com/someone/super-cool-game",
  "description": "One or two sentences about the game.",
  "featured": true
}
```

Every field is optional. `"featured": true` puts the game on the home page.

Only add games you have the right to share.
