// Every console the site supports. `core` is the EmulatorJS / libretro core used to run it.
export const CONSOLES = [
  {
    id: "nes",
    name: "NES",
    full: "Nintendo Entertainment System",
    maker: "Nintendo",
    year: 1983,
    bits: "8-bit",
    core: "fceumm",
    color: "#ff3b5c",
    exts: ["nes", "fds", "unf", "unif"],
    blurb: "The 8-bit home console that brought arcade-style platformers and adventures to the living room.",
  },
  {
    id: "snes",
    name: "SNES",
    full: "Super Nintendo Entertainment System",
    maker: "Nintendo",
    year: 1990,
    bits: "16-bit",
    core: "snes9x",
    color: "#9b5cff",
    exts: ["sfc", "smc", "fig", "swc"],
    blurb: "16-bit colour, Mode 7 scaling and rich sampled sound. A golden age for RPGs and racers.",
  },
  {
    id: "gb",
    name: "Game Boy",
    full: "Game Boy / Game Boy Color",
    maker: "Nintendo",
    year: 1989,
    bits: "8-bit",
    core: "gambatte",
    color: "#9bd65a",
    exts: ["gb", "gbc", "dmg", "cgb"],
    blurb: "The pocket classic and its colour successor. Four shades of green, endless puzzles and adventures.",
  },
  {
    id: "gba",
    name: "Game Boy Advance",
    full: "Game Boy Advance",
    maker: "Nintendo",
    year: 2001,
    bits: "32-bit",
    core: "mgba",
    color: "#3fa9ff",
    exts: ["gba", "agb"],
    blurb: "A 32-bit handheld powerhouse with a thriving modern homebrew scene.",
  },
  {
    id: "genesis",
    name: "Genesis",
    full: "Sega Genesis / Mega Drive",
    maker: "Sega",
    year: 1988,
    bits: "16-bit",
    core: "genesis_plus_gx",
    color: "#2ee6d6",
    exts: ["md", "gen", "smd", "bin", "68k"],
    blurb: "Blast processing! Fast action, punchy FM sound and a huge homebrew community.",
  },
  {
    id: "sms",
    name: "Master System",
    full: "Sega Master System",
    maker: "Sega",
    year: 1985,
    bits: "8-bit",
    core: "smsplus",
    color: "#ff8a3d",
    exts: ["sms", "gg", "sg"],
    blurb: "Sega's 8-bit console, with bright colours and arcade-quality ports. Game Gear games run here too.",
  },
  {
    id: "atari2600",
    name: "Atari 2600",
    full: "Atari 2600 (VCS)",
    maker: "Atari",
    year: 1977,
    bits: "8-bit",
    core: "stella2014",
    color: "#ffd23f",
    exts: ["a26", "bin"],
    blurb: "Where home gaming began. Tiny cartridges, big imagination and a scene still making new games.",
  },
  {
    id: "pce",
    name: "PC Engine",
    full: "PC Engine / TurboGrafx-16",
    maker: "NEC",
    year: 1987,
    bits: "8/16-bit",
    core: "mednafen_pce",
    color: "#ff5fd2",
    exts: ["pce", "sgx"],
    blurb: "A tiny HuCard console known for silky shoot-'em-ups and colourful arcade action.",
  },
];

export const consoleById = Object.fromEntries(CONSOLES.map((c) => [c.id, c]));

/** Guess which console a ROM file belongs to from its extension. Returns null when unsure. */
export function guessConsole(filename) {
  const ext = filename.split(".").pop().toLowerCase();
  if (ext === "bin") return null; // used by both Genesis and Atari 2600
  const hit = CONSOLES.find((c) => c.exts.includes(ext));
  return hit ? hit.id : null;
}

export const ROM_ACCEPT = [
  ...new Set(CONSOLES.flatMap((c) => c.exts.map((e) => "." + e))),
  ".zip",
  ".7z",
].join(",");
