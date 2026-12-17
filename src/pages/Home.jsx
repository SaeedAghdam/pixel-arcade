import { Link } from "react-router-dom";
import { CONSOLES } from "../data/consoles.js";
import ConsoleCard from "../components/ConsoleCard.jsx";
import GameCard from "../components/GameCard.jsx";
import { useRecent } from "../lib/store.js";
import { useAllGames, findGame } from "../lib/library.js";

export default function Home({ onUpload }) {
  const recentIds = useRecent();
  const { games, builtIn } = useAllGames();
  const recent = recentIds.map((id) => findGame(id, games)).filter(Boolean).slice(0, 6);
  const count = (id) => games.filter((g) => g.console === id).length;
  // games marked "featured": true in their .json, topped up with ones that have box art
  const featured = [
    ...builtIn.filter((g) => g.featured),
    ...builtIn.filter((g) => !g.featured && g.cover),
  ].slice(0, 10);

  return (
    <>
      <section className="hero">
        <div className="hero-sky" aria-hidden="true" />
        <div className="hero-sun" aria-hidden="true" />
        <div className="hero-floor" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="eyebrow pixel">◆ INSERT COIN ◆</p>
          <h1 className="hero-title pixel">
            PIXEL<br />
            <span>ARCADE</span>
          </h1>
          <p className="hero-sub">
            Pick a console, pick a game and play instantly in your browser. Save states, gamepads and touch controls
            included. No downloads, no accounts.
          </p>
          <div className="hero-cta">
            <a href="#consoles" className="btn btn-glow btn-lg">▶ Start playing</a>
            <button className="btn btn-ghost btn-lg" onClick={() => onUpload()}>⬆ Play your own ROM</button>
          </div>
          <ul className="hero-stats">
            <li><strong>{CONSOLES.length}</strong> consoles</li>
            <li><strong>{builtIn.length}</strong> free games</li>
            <li><strong>0</strong> sign-ups</li>
          </ul>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="wrap section">
          <div className="section-head">
            <h2 className="pixel">CONTINUE</h2>
            <Link to="/library" className="link">My library →</Link>
          </div>
          <div className="game-grid">
            {recent.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      <section className="wrap section" id="consoles">
        <div className="section-head">
          <h2 className="pixel">CHOOSE YOUR CONSOLE</h2>
        </div>
        <div className="console-grid">
          {CONSOLES.map((c) => <ConsoleCard key={c.id} sys={c} count={count(c.id)} />)}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="wrap section">
          <div className="section-head">
            <h2 className="pixel">FEATURED</h2>
          </div>
          <div className="game-grid">
            {featured.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      <section className="wrap section how">
        <div className="how-step"><span className="how-n pixel">1</span><h3>Pick a console</h3><p>Browse eight classic systems, each with its own shelf of games.</p></div>
        <div className="how-step"><span className="how-n pixel">2</span><h3>Press play</h3><p>The emulator boots right in the page. Use a keyboard, a gamepad or the touch controls.</p></div>
        <div className="how-step"><span className="how-n pixel">3</span><h3>Save anywhere</h3><p>Three save slots per game, stored in your browser. Pick up exactly where you left off.</p></div>
      </section>
    </>
  );
}
