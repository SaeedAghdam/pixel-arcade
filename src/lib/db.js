// Tiny IndexedDB wrapper shared by the site and the emulator page (same origin).
// Stores:
//   roms   - ROMs players upload: { id, name, console, size, added, data: Blob }
//   states - save states: key "<gameId>:<slot>" -> { gameId, slot, time, data: Uint8Array, thumb: Blob|null }

const DB_NAME = "pixel-arcade";
const VERSION = 1;
let dbPromise;

function open() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("roms")) db.createObjectStore("roms", { keyPath: "id" });
        if (!db.objectStoreNames.contains("states")) db.createObjectStore("states");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

async function tx(store, mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const s = t.objectStore(store);
    const req = fn(s);
    t.oncomplete = () => resolve(req && "result" in req ? req.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

export const db = {
  // uploaded ROMs
  listRoms: () => tx("roms", "readonly", (s) => s.getAll()),
  getRom: (id) => tx("roms", "readonly", (s) => s.get(id)),
  putRom: (rom) => tx("roms", "readwrite", (s) => s.put(rom)),
  deleteRom: (id) => tx("roms", "readwrite", (s) => s.delete(id)),

  // save states
  getState: (gameId, slot) => tx("states", "readonly", (s) => s.get(`${gameId}:${slot}`)),
  putState: (gameId, slot, value) => tx("states", "readwrite", (s) => s.put(value, `${gameId}:${slot}`)),
  deleteState: (gameId, slot) => tx("states", "readwrite", (s) => s.delete(`${gameId}:${slot}`)),
  async listStates(gameId, slots = 3) {
    const out = [];
    for (let i = 1; i <= slots; i++) out.push((await db.getState(gameId, i)) || null);
    return out;
  },
};
