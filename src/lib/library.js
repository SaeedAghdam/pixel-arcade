// Combines the built-in games with ROMs the player uploaded on this device.
import { useEffect, useState, useCallback } from "react";
import { GAMES, gameById } from "../data/games.js";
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

export function useAllGames() {
  const mine = useMyRoms();
  return [...GAMES, ...mine];
}

export function findGame(id, mine) {
  return gameById[id] || mine.find((m) => m.id === id) || null;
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
