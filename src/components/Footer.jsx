import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          <strong className="pixel">PIXEL ARCADE</strong> · Emulation by{" "}
          <a href="https://emulatorjs.org" target="_blank" rel="noreferrer">EmulatorJS</a> and libretro cores.
        </p>
        <p>
          Enjoying the arcade? 
          <a href="https://buymeacoffee.com/SAghdam" target="_blank" rel="noreferrer">☕ Buy me a coffee</a> to keep it running.
        </p>
        <p className="muted">
          Built-in games are open-licensed homebrew, credited on the <Link to="/about">About</Link> page. ROMs you
          upload stay in your own browser and are never sent anywhere.
        </p>
      </div>
    </footer>
  );
}
