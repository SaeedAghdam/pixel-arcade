// Runs inside the <iframe>. Boots EmulatorJS for one game and answers commands
// (save / load state, pause, restart) sent by the parent page with postMessage.
import { findCatalogGame } from "../lib/catalog.js";
import { consoleById } from "../data/consoles.js";
import { db } from "../lib/db.js";

const params = new URLSearchParams(location.search);
const gameId = params.get("game");
const post = (msg) => parent !== window && parent.postMessage({ source: "pa-player", ...msg }, location.origin);

function fail(text) {
  const el = document.getElementById("msg");
  el.textContent = text;
  el.style.display = "grid";
  post({ type: "error", message: text });
}

async function boot() {
  let game = null;
  let romUrl;
  if (gameId?.startsWith("my-")) {
    const rom = await db.getRom(gameId);
    if (!rom) return fail("This ROM is no longer in your library.");
    game = { id: rom.id, title: rom.name, console: rom.console };
    // keep the original filename so EmulatorJS can unpack .zip / .7z and detect formats
    romUrl = URL.createObjectURL(new File([rom.data], rom.filename || rom.name, { type: "application/octet-stream" }));
  } else {
    game = await findCatalogGame(gameId);
    if (!game) return fail("Game not found. Was the file removed from the games folder?");
    romUrl = game.rom;
  }
  const sys = consoleById[game.console];
  if (!sys) return fail("Unknown console.");

  Object.assign(window, {
    EJS_player: "#game",
    EJS_core: sys.core,
    EJS_gameUrl: romUrl,
    EJS_gameName: game.title.replace(/[^\w\- ]+/g, "").trim() || game.id,
    EJS_gameID: game.id,
    EJS_pathtodata: "/emulatorjs/",
    EJS_color: sys.color,
    EJS_backgroundColor: "#05040b",
    EJS_startOnLoaded: true,
    EJS_volume: 0.6,
    EJS_defaultOptions: { "save-state-location": "browser" },
    EJS_ready: () => post({ type: "ready" }),
    EJS_onGameStart: () => post({ type: "started" }),
  });

  const s = document.createElement("script");
  s.src = "/emulatorjs/loader.js";
  s.onerror = () => fail("Could not load the emulator.");
  document.body.appendChild(s);
}

// Keys the games use must not scroll the page around the player.
const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "PageUp", "PageDown", "Home", "End"]);
window.addEventListener(
  "keydown",
  (e) => {
    if (SCROLL_KEYS.has(e.key) && !e.target.closest?.("input, textarea, select, [contenteditable]")) e.preventDefault();
  },
  true,
);

const gm = () => window.EJS_emulator?.gameManager;

window.addEventListener("message", async (e) => {
  if (e.origin !== location.origin || e.data?.source !== "pa-host") return;
  const { cmd, slot } = e.data;
  try {
    const m = gm();
    if (!m) throw new Error("The game is still loading.");
    if (cmd === "save") {
      const data = m.getState();
      let thumb = null;
      try {
        const png = await Promise.race([m.screenshot(), new Promise((r) => setTimeout(() => r(null), 1500))]);
        if (png) thumb = new Blob([png], { type: "image/png" });
      } catch {}
      await db.putState(gameId, slot, { gameId, slot, time: Date.now(), data, thumb });
      post({ type: "saved", slot });
    } else if (cmd === "load") {
      const st = await db.getState(gameId, slot);
      if (!st) throw new Error("That slot is empty.");
      m.loadState(st.data);
      post({ type: "loaded", slot });
    } else if (cmd === "restart") {
      m.restart();
      post({ type: "restarted" });
    } else if (cmd === "pause") {
      if (window.EJS_emulator.pause) window.EJS_emulator.pause();
      else m.toggleMainLoop(0);
      post({ type: "paused" });
    } else if (cmd === "resume") {
      if (window.EJS_emulator.play) window.EJS_emulator.play();
      else m.toggleMainLoop(1);
      post({ type: "resumed" });
    } else if (cmd === "focus") {
      document.querySelector("#game")?.focus();
    }
  } catch (err) {
    post({ type: "error", message: err.message || String(err) });
  }
});

boot().catch((err) => fail(err.message || String(err)));
