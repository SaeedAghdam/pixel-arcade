import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="wrap section center">
      <h1 className="pixel glitch">GAME OVER</h1>
      <p className="muted">We couldn't find that page.</p>
      <Link className="btn btn-glow" to="/">Continue?</Link>
    </section>
  );
}
