import { Link, NavLink } from "react-router-dom";

export default function Header({ onUpload }) {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link to="/" className="logo" aria-label="Pixel Arcade home">
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 16 16" shape-rendering="crispEdges">
              <path fill="currentColor" d="M3 6h10v5H3z" />
              <path fill="#07060f" d="M4 8h1V7h1v1h1v1H6v1H5V9H4zM10 7h1v1h-1zM11 9h1v1h-1z" />
              <path fill="var(--cyan)" d="M5 4h1v2H5zM10 4h1v2h-1z" />
            </svg>
          </span>
          <span className="logo-text">
            PIXEL<span>ARCADE</span>
          </span>
        </Link>
        <nav className="nav">
          <NavLink to="/" end>Consoles</NavLink>
          <NavLink to="/library">My Library</NavLink>
          <NavLink to="/about">About</NavLink>
          <a className="btn btn-coffee btn-sm" href="https://buymeacoffee.com/SAghdam" target="_blank" rel="noreferrer" aria-label="Buy me a coffee" title="Buy me a coffee">
            <span aria-hidden="true">☕</span> <span className="btn-label">Buy me a coffee</span>
          </a>
          <button className="btn btn-glow btn-sm" onClick={onUpload} aria-label="Upload ROM">
            <span aria-hidden="true">⬆</span> <span className="btn-label">Upload ROM</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
