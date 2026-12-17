import { Link } from "react-router-dom";
import Cover from "./Cover.jsx";
import { useFavorites } from "../lib/store.js";

export default function GameCard({ game }) {
  const { isFav, toggle } = useFavorites();
  const fav = isFav(game.id);
  return (
    <article className="game-card">
      <Link to={`/play/${game.id}`} className="game-card-link" aria-label={`Play ${game.title}`}>
        <Cover game={game} />
        <div className="game-card-body">
          <h3>{game.title}</h3>
          <p className="muted">
            {game.developer}
            {game.year ? ` · ${game.year}` : ""}
          </p>
          <div className="tags">
            <span className="tag">{game.genre}</span>
            {game.players && game.players !== "1" && <span className="tag">{game.players}P</span>}
          </div>
        </div>
        <span className="play-pill" aria-hidden="true">▶ PLAY</span>
      </Link>
      <button
        className={"fav-btn" + (fav ? " on" : "")}
        onClick={() => toggle(game.id)}
        aria-pressed={fav}
        aria-label={fav ? "Remove from favourites" : "Add to favourites"}
        title={fav ? "Remove from favourites" : "Add to favourites"}
      >
        {fav ? "♥" : "♡"}
      </button>
    </article>
  );
}
