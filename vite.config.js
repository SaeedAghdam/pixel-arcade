import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { existsSync, readdirSync, statSync, createReadStream } from "node:fs";

// In `npm run dev`, serve ./games the way nginx does in Docker (JSON folder listings).
function gamesFolder() {
  const root = resolve(__dirname, "games");
  return {
    name: "games-folder",
    configureServer(server) {
      server.middlewares.use("/games", (req, res, next) => {
        const rel = decodeURIComponent(req.url.split("?")[0]);
        const path = resolve(root, "." + rel);
        if (!path.startsWith(root) || !existsSync(path)) return next();
        if (statSync(path).isDirectory()) {
          const list = readdirSync(path)
            .filter((n) => !n.startsWith("."))
            .map((name) => ({ name, type: statSync(resolve(path, name)).isDirectory() ? "directory" : "file" }));
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify(list));
        }
        createReadStream(path).pipe(res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), gamesFolder()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        play: resolve(__dirname, "play.html"),
      },
    },
  },
});
