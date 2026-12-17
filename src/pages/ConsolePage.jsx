import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { consoleById, CONSOLES } from "../data/consoles.js";
import { gamesFor } from "../data/games.js";
import { useMyRoms } from "../lib/library.js";
import { useFavorites } from "../lib/store.js";
import GameCard from "../components/GameCard.jsx";
import ConsoleIcon from "../components/ConsoleIcon.jsx";
import NotFound from "./NotFound.jsx";

export default function ConsolePage({ onUpload }) {
  const { id } = useParams();
  const sys = consoleById[id];
  const mine = useMyRoms();
  const { favs } = useFavorites();
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("az");
  const [onlyFavs, setOnlyFavs] = useState(false);

  const all = useMemo(() => [...gamesFor(id), ...mine.filter((m) => m.console === id)], [id, mine]);
  const genres = useMemo(() => ["All", ...new Set(all.map((g) => g.genre))], [all]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return all
      .filter((g) => genre === "All" || g.genre === genre)
      .filter((g) => !onlyFavs || favs.includes(g.id))
      .filter((g) => !needle || `${g.title} ${g.developer} ${g.genre}`.toLowerCase().includes(needle))
      .sort((a, b) => (sort === "new" ? (b.year || 9999) - (a.year || 9999) : a.title.localeCompare(b.title)));
  }, [all, q, genre, sort, onlyFavs, favs]);

  if (!sys) return <NotFound />;

  return (
    <div style={{ "--c": sys.color }}>
      <section className="console-hero">
        <div className="wrap console-hero-inner">
          <div className="console-hero-icon"><ConsoleIcon id={sys.id} size={96} /></div>
          <div>
            <Link to="/" className="crumb">← All consoles</Link>
            <h1 className="pixel">{sys.name.toUpperCase()}</h1>
            <p className="console-hero-meta">{sys.full} · {sys.maker} · {sys.year} · {sys.bits}</p>
            <p className="console-hero-blurb">{sys.blurb}</p>
          </div>
        </div>
        <nav className="wrap console-tabs" aria-label="Other consoles">
          {CONSOLES.map((c) => (
            <Link key={c.id} to={`/console/${c.id}`} className={c.id === id ? "active" : ""} style={{ "--c": c.color }}>
              {c.name}
            </Link>
          ))}
        </nav>
      </section>

      <section className="wrap section">
        <div className="toolbar">
          <input className="search" type="search" placeholder={`Search ${sys.name} games…`} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search games" />
          <div className="chips" role="group" aria-label="Filter by genre">
            {genres.map((g) => (
              <button key={g} className={"chip" + (genre === g ? " on" : "")} onClick={() => setGenre(g)}>{g}</button>
            ))}
          </div>
          <div className="toolbar-right">
            <button className={"chip" + (onlyFavs ? " on" : "")} onClick={() => setOnlyFavs(!onlyFavs)} aria-pressed={onlyFavs}>♥ Favourites</button>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
              <option value="az">A → Z</option>
              <option value="new">Newest first</option>
            </select>
          </div>
        </div>

        <div className="game-grid">
          {shown.map((g) => <GameCard key={g.id} game={g} />)}
          <button className="upload-card" onClick={() => onUpload(sys.id)}>
            <span className="upload-card-plus">+</span>
            <strong>Add your own {sys.name} ROM</strong>
            <span className="muted">Runs locally in your browser</span>
          </button>
        </div>
        {all.length === 0 && (
          <p className="empty">
            There are no built-in {sys.name} games yet. Upload a {sys.exts.map((e) => "." + e).join(" / ")} file you own to play it here.
          </p>
        )}
        {all.length > 0 && shown.length === 0 && <p className="empty">No games match your filters.</p>}
      </section>
    </div>
  );
}
