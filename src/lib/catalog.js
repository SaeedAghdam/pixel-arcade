// Builds the game list at runtime from the games/ folder served by nginx.
//
//   games/<console>/<name>.<rom ext>   the ROM (required)
//   games/<console>/<name>.png|jpg|gif  box art / screenshot (optional)
//   games/<console>/<name>.json         details: title, developer, year, genre, ... (optional)
//
// nginx lists each folder as JSON (autoindex_format json), so dropping files into the
// mounted folder is enough: no rebuild and no container restart.
import { useEffect, useState } from "react";
import { CONSOLES } from "../data/consoles.js";

const IMAGE_EXTS = ["png", "jpg", "jpeg", "gif", "webp", "bmp"];
const ARCHIVE_EXTS = ["zip", "7z"];

let cache = null;
let pending = null;

const slug = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "game";

const prettify = (s) =>
  s
    .replace(/[_.]+/g, " ")
    .replace(/-/g, " ")
    .replace(/\s*[([][^)\]]*[)\]]\s*/g, " ") // drop "(USA)", "[!]" tags
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());

async function listDir(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) return [];
  const data = await res.json().catch(() => []);
  return Array.isArray(data) ? data : [];
}

async function scanConsole(sys) {
  const dir = `/games/${sys.id}/`;
  const files = (await listDir(dir)).filter((e) => e.type === "file").map((e) => e.name);
  const romExts = new Set([...sys.exts, ...ARCHIVE_EXTS]);
  const groups = {};
  for (const f of files) {
    const dot = f.lastIndexOf(".");
    if (dot < 1) continue;
    const base = f.slice(0, dot);
    (groups[base] ||= {})[f.slice(dot + 1).toLowerCase()] = f;
  }

  const games = await Promise.all(
    Object.entries(groups).map(async ([base, byExt]) => {
      const romExt = Object.keys(byExt).find((e) => romExts.has(e));
      if (!romExt) return null;
      const imgExt = Object.keys(byExt).find((e) => IMAGE_EXTS.includes(e));
      let meta = {};
      if (byExt.json) {
        try {
          const r = await fetch(dir + encodeURIComponent(byExt.json), { cache: "no-cache" });
          if (r.ok) meta = await r.json();
        } catch {
          /* a broken .json just means default details */
        }
      }
      const url = (f) => dir + encodeURIComponent(f);
      return {
        genre: "Other",
        ...meta,
        id: `${sys.id}-${slug(base)}`,
        console: sys.id,
        title: meta.title || prettify(base),
        rom: url(byExt[romExt]),
        filename: byExt[romExt],
        cover: imgExt ? url(byExt[imgExt]) : meta.cover || null,
      };
    }),
  );
  return games.filter(Boolean);
}

export async function loadCatalog({ refresh = false } = {}) {
  if (cache && !refresh) return cache;
  if (!pending || refresh) {
    pending = Promise.all(CONSOLES.map((c) => scanConsole(c).catch(() => [])))
      .then((lists) => {
        cache = lists.flat().sort((a, b) => a.title.localeCompare(b.title));
        return cache;
      })
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}

export async function findCatalogGame(id) {
  return (await loadCatalog()).find((g) => g.id === id) || null;
}

/** React hook: { games, loading }. Re-scans the folder each time the app loads. */
export function useCatalog() {
  const [games, setGames] = useState(cache || []);
  const [loading, setLoading] = useState(!cache);
  useEffect(() => {
    let alive = true;
    loadCatalog().then((g) => {
      if (alive) {
        setGames(g);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, []);
  return { games, loading };
}
