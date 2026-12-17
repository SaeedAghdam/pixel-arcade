import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CONSOLES, guessConsole, ROM_ACCEPT } from "../data/consoles.js";
import { addUpload } from "../lib/library.js";

const MAX_SIZE = 64 * 1024 * 1024;

export default function UploadModal({ initialConsole, onClose }) {
  const [file, setFile] = useState(null);
  const [consoleId, setConsoleId] = useState(initialConsole || "");
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function pick(f) {
    setError("");
    if (!f) return;
    if (f.size > MAX_SIZE) return setError("That file is over 64 MB, which is too big for these consoles.");
    setFile(f);
    const guess = guessConsole(f.name);
    if (guess) setConsoleId(guess);
  }

  async function play() {
    if (!file || !consoleId) return;
    setBusy(true);
    try {
      const id = await addUpload(file, consoleId);
      onClose();
      navigate(`/play/${id}`);
    } catch (e) {
      setError("Could not save the ROM in this browser: " + e.message);
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="upload-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <h2 id="upload-title" className="pixel">INSERT CARTRIDGE</h2>
        <p className="muted">
          Play a ROM you own. It's stored only in this browser and never uploaded to a server.
        </p>

        <div
          className={"dropzone" + (drag ? " drag" : "") + (file ? " has-file" : "")}
          onClick={() => input.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            pick(e.dataTransfer.files[0]);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current.click()}
        >
          <input ref={input} type="file" accept={ROM_ACCEPT} hidden onChange={(e) => pick(e.target.files[0])} />
          {file ? (
            <>
              <div className="dz-cart" aria-hidden="true">▣</div>
              <strong>{file.name}</strong>
              <span className="muted">{(file.size / 1024).toFixed(0)} KB · click to choose another</span>
            </>
          ) : (
            <>
              <div className="dz-cart" aria-hidden="true">⬆</div>
              <strong>Drop a ROM here or click to browse</strong>
              <span className="muted">.nes .sfc .gb .gbc .gba .md .bin .sms .a26 .pce .zip …</span>
            </>
          )}
        </div>

        <label className="field">
          <span>Console</span>
          <select value={consoleId} onChange={(e) => setConsoleId(e.target.value)}>
            <option value="">Choose a console…</option>
            {CONSOLES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.full}
              </option>
            ))}
          </select>
        </label>

        {error && <p className="error">{error}</p>}

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-glow" disabled={!file || !consoleId || busy} onClick={play}>
            {busy ? "Loading…" : "▶ Play now"}
          </button>
        </div>
      </div>
    </div>
  );
}
