import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { consoleById } from "../data/consoles.js";
import { useAllGames, findGame, removeUpload } from "../lib/library.js";
import { markPlayed, useFavorites, forget } from "../lib/store.js";
import { db } from "../lib/db.js";
import NotFound from "./NotFound.jsx";

const SLOTS = 3;
const KEYS = [
  ["Arrow keys", "D-pad"],
  ["Z", "A"],
  ["X", "B"],
  ["A / S", "X / Y"],
  ["Q / E", "L / R"],
  ["Enter", "Start"],
  ["V", "Select"],
];

function timeAgo(t) {
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(t).toLocaleDateString();
}

export default function PlayerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { games, loading } = useAllGames();
  const [checked, setChecked] = useState(false);
  const game = findGame(id, games);
  const sys = game && consoleById[game.console];
  const frame = useRef(null);
  const stage = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | running | error
  const [toast, setToast] = useState(null);
  const [paused, setPaused] = useState(false);
  const [slots, setSlots] = useState([]);
  const { isFav, toggle } = useFavorites();

  // uploaded ROMs load asynchronously; give them a moment before declaring "not found"
  useEffect(() => {
    const t = setTimeout(() => setChecked(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (game) markPlayed(game.id);
  }, [game?.id]);

  const flash = useCallback((text, kind = "ok") => {
    setToast({ text, kind, k: Date.now() });
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const refreshSlots = useCallback(async () => {
    const list = await db.listStates(id, SLOTS);
    setSlots((old) => {
      old.forEach((s) => s?.url && URL.revokeObjectURL(s.url));
      return list.map((s) => (s ? { ...s, url: s.thumb ? URL.createObjectURL(s.thumb) : null } : null));
    });
  }, [id]);
  useEffect(() => {
    refreshSlots();
  }, [refreshSlots]);

  useEffect(() => {
    setStatus("loading");
    setPaused(false);
    function onMsg(e) {
      if (e.origin !== location.origin || e.data?.source !== "pa-player") return;
      const m = e.data;
      if (m.type === "ready") setStatus((s) => (s === "running" ? s : "ready"));
      if (m.type === "started") setStatus("running");
      if (m.type === "saved") { flash(`Saved to slot ${m.slot}`); refreshSlots(); }
      if (m.type === "loaded") flash(`Loaded slot ${m.slot}`);
      if (m.type === "restarted") flash("Game restarted");
      if (m.type === "paused") setPaused(true);
      if (m.type === "resumed") setPaused(false);
      if (m.type === "error") {
        flash(m.message, "err");
        if (/not found|no longer|Unknown|Could not load/.test(m.message)) setStatus("error");
      }
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [id, flash, refreshSlots]);

  // If focus has slipped out of the game (e.g. after clicking a button), arrow keys would
  // scroll the page. Swallow them and hand focus back to the game instead.
  useEffect(() => {
    function onKey(e) {
      if (!e.key.startsWith("Arrow") && e.key !== "PageUp" && e.key !== "PageDown") return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      frame.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const send = (cmd, extra = {}) => {
    frame.current?.contentWindow?.postMessage({ source: "pa-host", cmd, ...extra }, location.origin);
    if (cmd !== "pause") setTimeout(() => frame.current?.focus(), 0);
  };

  const fullscreen = () => {
    const el = stage.current;
    if (document.fullscreenElement) document.exitFullscreen();
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
    frame.current?.focus();
  };

  if (!game) return checked && !loading ? <NotFound /> : <div className="wrap section center muted">Loading…</div>;

  return (
    <div className="player-page" style={{ "--c": sys.color }}>
      <div className="wrap">
        <nav className="crumbs">
          <Link to="/">Consoles</Link> <span>/</span> <Link to={`/console/${sys.id}`}>{sys.name}</Link> <span>/</span>{" "}
          <strong>{game.title}</strong>
        </nav>

        <div className="player-layout">
          <div className="player-main">
            <div className="tv" ref={stage}>
              <div className="tv-screen">
                <iframe
                  key={game.id}
                  ref={frame}
                  src={`/play.html?game=${encodeURIComponent(game.id)}`}
                  title={`${game.title} emulator`}
                  allow="fullscreen; gamepad; autoplay"
                  allowFullScreen
                />
                {status === "loading" && (
                  <div className="tv-loading">
                    <span className="pixel blink">LOADING</span>
                  </div>
                )}
              </div>
              <div className="tv-bezel-label pixel">{sys.name.toUpperCase()}</div>
              <span className={"tv-led" + (status === "running" && !paused ? " on" : "")} aria-hidden="true" />
            </div>

            <div className="controls-bar">
              <div className="control-group">
                <button className="btn btn-sm" onClick={() => send(paused ? "resume" : "pause")} disabled={status === "loading" || status === "error"}>
                  {paused ? "▶ Resume" : "❚❚ Pause"}
                </button>
                <button className="btn btn-sm" onClick={() => send("restart")} disabled={status === "loading" || status === "error"}>↺ Restart</button>
                <button className="btn btn-sm" onClick={fullscreen}>⛶ Fullscreen</button>
              </div>
              <button className={"btn btn-sm fav-inline" + (isFav(game.id) ? " on" : "")} onClick={() => toggle(game.id)} aria-pressed={isFav(game.id)}>
                {isFav(game.id) ? "♥ Favourite" : "♡ Favourite"}
              </button>
            </div>

            <section className="slots" aria-label="Save states">
              <h2 className="pixel">SAVE STATES</h2>
              <div className="slot-grid">
                {Array.from({ length: SLOTS }, (_, i) => {
                  const s = slots[i];
                  const n = i + 1;
                  return (
                    <div className="slot" key={n}>
                      <div className="slot-thumb">
                        {s?.url ? <img src={s.url} alt={`Slot ${n}`} /> : <span className="pixel">{s ? "SAVED" : "EMPTY"}</span>}
                        <span className="slot-n pixel">{n}</span>
                      </div>
                      <div className="slot-meta muted">{s ? timeAgo(s.time) : "No save yet"}</div>
                      <div className="slot-actions">
                        <button className="btn btn-xs" onClick={() => send("save", { slot: n })} disabled={status !== "running"}>Save</button>
                        <button className="btn btn-xs" onClick={() => send("load", { slot: n })} disabled={status !== "running" || !s}>Load</button>
                        {s && (
                          <button className="btn btn-xs btn-ghost" aria-label={`Delete slot ${n}`} onClick={async () => { await db.deleteState(id, n); refreshSlots(); }}>✕</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="player-side">
            <div className="panel">
              <span className="tag" style={{ borderColor: sys.color, color: sys.color }}>{sys.full}</span>
              <h1 className="game-title">{game.title}</h1>
              <p className="muted">
                {game.developer}
                {game.year ? ` · ${game.year}` : ""} · {game.genre}
                {game.players ? ` · ${game.players} player${game.players === "1" ? "" : "s"}` : ""}
              </p>
              {game.description && <p>{game.description}</p>}
              {game.license && (
                <p className="license">
                  Licence: <strong>{game.license}</strong>
                  {game.source && (
                    <>
                      {" · "}
                      <a href={game.source} target="_blank" rel="noreferrer">Source &amp; credits ↗</a>
                    </>
                  )}
                </p>
              )}
              {game.uploaded && (
                <button
                  className="btn btn-sm btn-ghost danger"
                  onClick={async () => {
                    await removeUpload(game.id);
                    forget(game.id);
                    navigate(`/console/${sys.id}`);
                  }}
                >
                  Remove from my library
                </button>
              )}
            </div>

            <div className="panel">
              <h2 className="pixel panel-title">CONTROLS</h2>
              <table className="keys">
                <tbody>
                  {KEYS.map(([k, v]) => (
                    <tr key={k}><td><kbd>{k}</kbd></td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="muted small">
                Gamepads work automatically: press any button to connect. On phones and tablets, touch controls appear on
                screen. Remap keys from the ⚙ menu inside the player.
              </p>
            </div>
          </aside>
        </div>
      </div>
      {toast && <div key={toast.k} className={"toast " + toast.kind}>{toast.text}</div>}
    </div>
  );
}
