import { consoleById } from "../data/consoles.js";
import ConsoleIcon from "./ConsoleIcon.jsx";

/** Box art: a screenshot when we have one, otherwise a generated neon cartridge label. */
export default function Cover({ game, big = false }) {
  const sys = consoleById[game.console];
  const color = sys?.color || "#ff3bd4";
  if (game.cover) {
    return (
      <div className={"cover" + (big ? " cover-big" : "")} style={{ "--c": color }}>
        <img src={game.cover} alt="" loading="lazy" />
        <span className="cover-badge">{sys?.name}</span>
      </div>
    );
  }
  return (
    <div className={"cover cover-gen" + (big ? " cover-big" : "")} style={{ "--c": color }}>
      <div className="cover-gen-grid" />
      <div className="cover-gen-icon">
        <ConsoleIcon id={game.console} size={big ? 72 : 44} />
      </div>
      <div className="cover-gen-title">{game.title}</div>
      <span className="cover-badge">{game.uploaded ? "MY ROM" : sys?.name}</span>
    </div>
  );
}
