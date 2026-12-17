// Favourites and "recently played", kept in localStorage so players need no account.
import { useSyncExternalStore } from "react";

const KEYS = { favs: "pa:favorites", recent: "pa:recent" };
const listeners = new Set();

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}
const cache = { favs: read(KEYS.favs), recent: read(KEYS.recent) };

function write(name, value) {
  cache[name] = value;
  localStorage.setItem(KEYS[name], JSON.stringify(value));
  listeners.forEach((l) => l());
}

window.addEventListener("storage", (e) => {
  for (const [name, key] of Object.entries(KEYS)) {
    if (e.key === key) {
      cache[name] = read(key);
      listeners.forEach((l) => l());
    }
  }
});

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useFavorites() {
  const favs = useSyncExternalStore(subscribe, () => cache.favs);
  const toggle = (id) => write("favs", favs.includes(id) ? favs.filter((f) => f !== id) : [id, ...favs]);
  return { favs, isFav: (id) => favs.includes(id), toggle };
}

export function useRecent() {
  return useSyncExternalStore(subscribe, () => cache.recent);
}

export function markPlayed(id) {
  write("recent", [id, ...cache.recent.filter((r) => r !== id)].slice(0, 12));
}

export function forget(id) {
  write("recent", cache.recent.filter((r) => r !== id));
  write("favs", cache.favs.filter((r) => r !== id));
}
