// Combines the built-in games with ROMs the player uploaded on this device.
import { useEffect, useState, useCallback } from "react";
import { useCatalog } from "./catalog.js";
import { db } from "./db.js";

const listeners = new Set();
export const libraryChanged = () => listeners.forEach((l) => l());

/** Uploaded ROMs, shaped like built-in games. Ids start with "my-". */
export function useMyRoms() {
  const [roms, setRoms] = useState([]);
  const load = useCallback(() => {
    db.listRoms()
      .then((list) =>
        setRoms(
          list
            .sort((a, b) => b.added - a.added)
            .map((r) => ({
              id: r.id,
              console: r.console,
              title: r.name,
              developer: "Your upload",
              genre: "My ROMs",
              size: r.size,
              uploaded: true,
            })),
        ),
      )
      .catch(() => setRoms([]));
  }, []);
  useEffect(() => {
    load();
    listeners.add(load);
    return () => listeners.delete(load);
  }, [load]);
  return roms;
}

/** Built-in games from the games/ folder plus the player's uploads. */
export function useAllGames() {
  const { games, loading } = useCatalog();
  const mine = useMyRoms();
  return { games: [...games, ...mine], builtIn: games, mine, loading };
}

export function findGame(id, list) {
  return list.find((g) => g.id === id) || null;
}

export async function addUpload(file, consoleId) {
  const id = "my-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const name = file.name.replace(/\.[^.]+$/, "").replace(/[_]+/g, " ");
  await db.putRom({ id, name, console: consoleId, size: file.size, added: Date.now(), filename: file.name, data: file });
  libraryChanged();
  return id;
}

export async function removeUpload(id) {
  await db.deleteRom(id);
  libraryChanged();
}
