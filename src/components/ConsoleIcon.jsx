// Original 24x24 pixel-art drawings of each console's hardware (no official logos).
// Each sprite is a grid of characters; the palette below maps them to fills.
// X = console colour, x = mid tint, g = dark tint, d = shadow, w = highlight, . = empty
const PALETTE = {
  X: { fill: "currentColor" },
  x: { fill: "currentColor", opacity: 0.55 },
  g: { fill: "currentColor", opacity: 0.22 },
  d: { fill: "#07060f", opacity: 0.9 },
  w: { fill: "#ffffff", opacity: 0.9 },
};

const SPRITES = {
  // Front-loading 8-bit box with a flip-up cartridge door
  nes: [
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "..XXXXXXXXXXXXXXXXXXXX..",
    "..XwwwwwwwwwwwwwwwwwwX..",
    "..XxxxxxxxxxxxxxxxxxxX..",
    "..XxddddddddddddddddxX..",
    "..XxdggggggggggggggdxX..",
    "..XxdggggggggggggggdxX..",
    "..XxddddddddddddddddxX..",
    "..XxxxxxxxxxxxxxxxxxxX..",
    "..XXXXXXXXXXXXXXXXXXXX..",
    "..XddddddddddddddddddX..",
    "..XdwXdwXdddddddddXXdX..",
    "..XdXXdXXddddddddddddX..",
    "..XXXXXXXXXXXXXXXXXXXX..",
    "...dd..............dd...",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
  ],
  // Rounded "dog-bone" pad with a diamond of face buttons
  snes: [
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "....xxxxx......xxxxx....",
    "..XXXXXXXXXXXXXXXXXXXX..",
    ".XXXXXXXXXXXXXXXXXXXXXX.",
    ".XXXdXXXXXXXXXXXXXwXXXX.",
    "XXXXdXXXXXXXXXXXXXXXXXXX",
    "XXdddddXXddXddXXwXXXwXXX",
    "XXXXdXXXXXXXXXXXXXXXXXXX",
    ".XXXdXXXXXXXXXXXXXwXXXX.",
    ".XXXXXXXXXXXXXXXXXXXXXX.",
    "..XXXXXX........XXXXXX..",
    "...XXXX..........XXXX...",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
  ],
  // Upright pocket handheld: screen on top, cross pad and two buttons below
  gb: [
    "........................",
    ".....XXXXXXXXXXXXXX.....",
    ".....XddddddddddddX.....",
    ".....XdggggggggggdX.....",
    ".....XdgwggggggggdX.....",
    ".....XdggggggggggdX.....",
    ".....XdggggggggggdX.....",
    ".....XdggggggggggdX.....",
    ".....XdggggggggggdX.....",
    ".....XdggggggggggdX.....",
    ".....XddddddddddddX.....",
    ".....XXXXXXXXXXXXXX.....",
    ".....XXXXXXXXXXXXXX.....",
    ".....XXdXXXXXXXXdXX.....",
    ".....XdddXXXXXdXXXX.....",
    ".....XXdXXXXXXXXXXX.....",
    ".....XXXXXXXXXXXXXX.....",
    ".....XXXXdXdXXXXXXX.....",
    ".....XXXXXXXXXXdXdX.....",
    ".....XXXXXXXXXdXdXX.....",
    ".....XXXXXXXXXXXXXX.....",
    "......XXXXXXXXXXXX......",
    "........................",
    "........................",
  ],
  // Wide handheld: screen in the middle, controls on each side
  gba: [
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "...xxxx..........xxxx...",
    "..XXXXXXXXXXXXXXXXXXXX..",
    ".XXXXddddddddddddddXXXX.",
    "XXXXXdggggggggggggdXXXXX",
    "XXdXXdgwggggggggggdXXXXX",
    "XdddXdggggggggggggdXXwXX",
    "XXdXXdggggggggggggdXwXXX",
    "XXXXXdggggggggggggdXXXXX",
    ".XXXXddddddddddddddXXXX.",
    "..XXXXXXXXXdXdXXXXXXXX..",
    "....XXXXXXXXXXXXXXXX....",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
  ],
  // Top-down 16-bit deck: cartridge in the big round centre ring, ribbed sides
  genesis: [
    "........................",
    "........................",
    ".........XXXXXX.........",
    ".........XwwwwX.........",
    ".........XwddwX.........",
    ".........XwwwwX.........",
    ".XXXXXXXXXxxxxXXXXXXXXX.",
    ".XgggggXXXxxxxXXXgggggX.",
    ".XxxxxXddddddddddXxxxxX.",
    ".XgggXddddddddddddXgggX.",
    ".XxxxXddddddddddddXxxxX.",
    ".XgggXddddddddddddXgggX.",
    ".XxxxXdddxxxxxxdddXxxxX.",
    ".XgggXddddddddddddXgggX.",
    ".XxxxXddddddddddddXxxxX.",
    ".XggggXddddddddddXggggX.",
    ".XxxxxxXXXXXXXXXXxxxxxX.",
    ".XgwggggggggggggggggggX.",
    ".XXXXXXXXXXXXXXXXXXXXXX.",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
  ],
  // Wedge-shaped 8-bit console: flat top, ribbed slope, colour stripe, card slot
  sms: [
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "..XXXXXXXXXX............",
    "..XwwwwwwwwdX...........",
    "..XddddddddddX..........",
    "..XdggggggdddxX.........",
    "..XddddddddddddX........",
    "..XddddddddddxxxX.......",
    "..XXXXXXXXXXXXXXXX......",
    "..XddddddddddxxxxxX.....",
    "..XddddddddddddddddX....",
    "..XdwdXXXXXddxxxxxxxX...",
    "..XddddddddddddddddddX..",
    "..XddddddddddxxxxxxxxX..",
    "..XXXXXXXXXXXXXXXXXXXX..",
    "...dd..............dd...",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
  ],
  // Classic one-button joystick
  atari2600: [
    "........................",
    "........................",
    "..........xxxx..........",
    ".........xXXXXx.........",
    ".........XwXXXX.........",
    ".........xXXXXx.........",
    "..........xXXx..........",
    "...........XX...........",
    "...........XX...........",
    "...........XX...........",
    "...........XX...........",
    "...........XX...........",
    "...........XX...........",
    ".........xXXx...........",
    "...XwwwXXXXXXXXXXXXXX...",
    "..XXwwwXXXXXXXXXXXXXXX..",
    "..XXXXXXXXXXXXXXXXXXXX..",
    "..XggggggggggggggggggX..",
    "..XXXXXXXXXXXXXXXXXXXX..",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
  ],
  // Tiny square console with ridged top, card slot and a card going in
  pce: [
    "........................",
    "........................",
    "........................",
    "........................",
    "....XXXXXXXXXXXXXXXX....",
    "....XwwwwwwwwwwwwwwX....",
    "....XxxxxxxxxxxxxxxX....",
    "....XxddddddddddddxX....",
    "....XxxxxxxxxxxxxxxX....",
    "....XxddddddddddddxX....",
    "....XxxxxxxxxxxxxxxX....",
    "....XxddddddddddddxX....",
    "....XxxxxxxxxxxxxxxX....",
    "....XXXXXXXXXXXXXXXX....",
    "....XdddddddddddddwX....",
    "....XdddXXXXXXXXdddX....",
    "....XddddddddddddddX....",
    "....XXXXXXXXXXXXXXXX....",
    "........wwwwwwww........",
    "........wxxxxxxw........",
    "........wwwwwwww........",
    "........................",
    "........................",
    "........................",
  ],
};

// Turn a sprite into one <path> per palette colour, merging horizontal runs.
const cache = {};
function paths(id) {
  if (cache[id]) return cache[id];
  const rows = SPRITES[id] || SPRITES.snes;
  const d = {};
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (PALETTE[ch]) d[ch] = (d[ch] || "") + `M${x} ${y}h${end - x}v1h-${end - x}z`;
      x = end;
    }
  });
  return (cache[id] = Object.entries(d));
}

export default function ConsoleIcon({ id, size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      {paths(id).map(([ch, path]) => (
        <path key={ch} d={path} {...PALETTE[ch]} />
      ))}
    </svg>
  );
}
