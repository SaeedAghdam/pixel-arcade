import { Link } from "react-router-dom";
import ConsoleIcon from "./ConsoleIcon.jsx";

export default function ConsoleCard({ sys, count }) {
  return (
    <Link to={`/console/${sys.id}`} className="console-card" style={{ "--c": sys.color }}>
      <div className="console-card-glow" />
      <div className="console-card-icon">
        <ConsoleIcon id={sys.id} size={56} />
      </div>
      <div className="console-card-text">
        <span className="console-card-meta">
          {sys.maker} · {sys.year} · {sys.bits}
        </span>
        <h3>{sys.name}</h3>
        <span className="console-card-count">{count > 0 ? `${count} game${count === 1 ? "" : "s"}` : "Bring your own ROM"}</span>
      </div>
      <span className="console-card-arrow" aria-hidden="true">→</span>
    </Link>
  );
}
