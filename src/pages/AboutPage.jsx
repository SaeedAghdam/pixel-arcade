import { Link } from "react-router-dom";
import { GAMES } from "../data/games.js";
import { consoleById } from "../data/consoles.js";

export default function AboutPage() {
  return (
    <section className="wrap section prose">
      <h1 className="pixel">ABOUT</h1>
      <p>
        Pixel Arcade runs classic console games right in your browser. The emulation is done by{" "}
        <a href="https://emulatorjs.org" target="_blank" rel="noreferrer">EmulatorJS</a>, which runs{" "}
        <a href="https://www.libretro.com" target="_blank" rel="noreferrer">libretro</a> cores compiled to WebAssembly
        (FCEUmm, Snes9x, Gambatte, mGBA, Genesis Plus GX, SMS Plus, Stella and Mednafen PCE).
      </p>
      <h2>Only legal games</h2>
      <p>
        Every built-in game is homebrew made by independent developers and released under an open licence that allows
        sharing. Commercial ROMs are not included. If you own a game, you can{" "}
        <strong>upload your own ROM</strong>: it stays in your browser's storage and is never sent to any server.
      </p>
      <h2>Your data</h2>
      <p>Favourites, recently played games, uploaded ROMs and save states are stored only in this browser.</p>
      <h2>Support</h2>
      <p>
        Pixel Arcade is free and has no ads. If you enjoy it, you can{" "}
        <a href="https://buymeacoffee.com/SAghdam" target="_blank" rel="noreferrer">buy me a coffee ☕</a>.
      </p>
      <h2>Game credits</h2>
      <div className="table-wrap">
        <table className="credits">
          <thead>
            <tr><th>Game</th><th>Console</th><th>Author</th><th>Licence</th></tr>
          </thead>
          <tbody>
            {GAMES.map((g) => (
              <tr key={g.id}>
                <td><Link to={`/play/${g.id}`}>{g.title}</Link></td>
                <td>{consoleById[g.console].name}</td>
                <td>{g.developer}</td>
                <td><a href={g.source} target="_blank" rel="noreferrer">{g.license} ↗</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
