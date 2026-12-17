// Copies EmulatorJS and the cores we use from node_modules into public/emulatorjs,
// so the site is fully self-hosted (no CDN needed at runtime).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const nm = join(root, "node_modules", "@emulatorjs");
const out = join(root, "public", "emulatorjs");

if (!existsSync(join(nm, "emulatorjs"))) {
  console.error("EmulatorJS is not installed. Run `npm install` first.");
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
cpSync(join(nm, "emulatorjs", "data"), out, { recursive: true });
mkdirSync(join(out, "cores", "reports"), { recursive: true });

// Only copy the cores this site lists in package.json (npm may pull in extra ones).
const pkgJson = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const wanted = Object.keys(pkgJson.dependencies)
  .filter((d) => d.startsWith("@emulatorjs/core-"))
  .map((d) => d.split("/")[1]);

let count = 0;
for (const pkg of wanted) {
  const dir = join(nm, pkg);
  for (const f of readdirSync(dir)) {
    if (f.endsWith(".data")) { cpSync(join(dir, f), join(out, "cores", f)); count++; }
  }
  if (existsSync(join(dir, "reports"))) cpSync(join(dir, "reports"), join(out, "cores", "reports"), { recursive: true });
}
// The npm package ships unminified sources only. The loader asks for emulator.min.js and
// emulator.min.css first, so bundle the sources (in the loader's order) to avoid 404s.
const loader = readFileSync(join(out, "loader.js"), "utf8");
const list = loader.match(/const scripts = \[([\s\S]*?)\]/);
if (list) {
  const files = [...list[1].matchAll(/"([^"]+\.js)"/g)].map((m) => m[1]);
  const js = files.map((f) => readFileSync(join(out, "src", f), "utf8")).join(";\n");
  writeFileSync(join(out, "emulator.min.js"), js);
  cpSync(join(out, "emulator.css"), join(out, "emulator.min.css"));
}

console.log(`EmulatorJS copied to public/emulatorjs (${count} core files).`);
