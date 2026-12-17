// Simple, original pixel glyphs: a handheld, a joystick or a gamepad.
const HANDHELD = new Set(["gb", "gba"]);

export default function ConsoleIcon({ id, size = 48 }) {
  if (HANDHELD.has(id)) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d="M4 1h8v1h1v12h-1v1H4v-1H3V2h1z" />
        <path fill="#07060f" d="M5 3h6v5H5zM5 10h1v1h1v1H6v1H5v-1H4v-1h1zM10 10h1v1h-1zM9 12h1v1H9zM7 14h2v-1H7z" opacity=".85" />
        <path fill="currentColor" opacity=".35" d="M6 4h4v3H6z" />
      </svg>
    );
  }
  if (id === "atari2600") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d="M7 1h2v1h1v2H9v5H7V4H6V2h1z" />
        <path fill="currentColor" d="M2 9h12v1h1v4H1v-4h1z" />
        <path fill="#07060f" d="M3 11h2v1H3z" opacity=".85" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="currentColor" d="M3 4h10v1h1v1h1v5h-1v1h-3v-1H5v1H2v-1H1V6h1V5h1z" />
      <path fill="#07060f" d="M4 6h1v1h1v1H5v1H4V8H3V7h1zM11 6h1v1h-1zM12 8h1v1h-1zM10 8h1v1h-1z" opacity=".85" />
      <path fill="#07060f" d="M7 7h2v1H7z" opacity=".5" />
    </svg>
  );
}
