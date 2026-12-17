import { useState } from "react";
import { useFavorites, useRecent } from "../lib/store.js";
import { useAllGames, findGame } from "../lib/library.js";
import GameCard from "../components/GameCard.jsx";

export default function LibraryPage({ onUpload }) {
  const { favs } = useFavorites();
  const recentIds = useRecent();
  const { games, mine } = useAllGames();
  const [tab, setTab] = useState("favs");
  const resolve = (ids) => ids.map((id) => findGame(id, games)).filter(Boolean);
  const lists = { favs: resolve(favs), recent: resolve(recentIds), mine };
  const list = lists[tab];
  const empty = {
    favs: "Tap the ♡ on any game to keep it here.",
    recent: "Games you play show up here.",
    mine: "ROMs you upload are saved in this browser so you can come back to them.",
  };

  return (
    <section className="wrap section">
      <div className="section-head">
        <h1 className="pixel">MY LIBRARY</h1>
        <button className="btn btn-glow btn-sm" onClick={() => onUpload()}>⬆ Upload ROM</button>
      </div>
      <div className="chips tabs" role="tablist">
        <button role="tab" aria-selected={tab === "favs"} className={"chip" + (tab === "favs" ? " on" : "")} onClick={() => setTab("favs")}>♥ Favourites ({lists.favs.length})</button>
        <button role="tab" aria-selected={tab === "recent"} className={"chip" + (tab === "recent" ? " on" : "")} onClick={() => setTab("recent")}>⏱ Recently played ({lists.recent.length})</button>
        <button role="tab" aria-selected={tab === "mine"} className={"chip" + (tab === "mine" ? " on" : "")} onClick={() => setTab("mine")}>▣ My ROMs ({lists.mine.length})</button>
      </div>
      {list.length ? (
        <div className="game-grid">{list.map((g) => <GameCard key={g.id} game={g} />)}</div>
      ) : (
        <p className="empty">{empty[tab]}</p>
      )}
    </section>
  );
}
