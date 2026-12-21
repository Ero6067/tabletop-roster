import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import characters from "../backend/data/characters.ts";
import tactics from "../backend/data/tactics.ts";
import crisisCards from "../backend/data/crisis.ts";
import starcraft from "../backend/data/starcraft/index.ts";

// The production build is a static site for GitHub Pages, so it can't call the Express API.
// This writes the same data the API serves into the build as data/characters.json,
// data/tactics.json, data/crisis.json and data/starcraft.json, and copies index.html to 404.html so links straight to a page
// (e.g. /tabletop-roster/mcp/character/hulk) still open the app.
const staticSite = (): Plugin => ({
  name: "static-site",
  apply: "build",
  enforce: "post",
  generateBundle(_options, bundle) {
    const json = (name: string, data: unknown) =>
      this.emitFile({
        type: "asset",
        fileName: `data/${name}.json`,
        source: JSON.stringify(data),
      });
    json("characters", characters);
    json("tactics", tactics);
    json("crisis", crisisCards);
    json("starcraft", starcraft);
    const html = bundle["index.html"];
    if (html?.type === "asset")
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: html.source,
      });
  },
});

// Dev server on :3000, sending /api requests to the Express backend on :5000.
// Builds (and `npm run preview` of a build) are served from https://ero6067.github.io/tabletop-roster/,
// hence the base path.
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/tabletop-roster/" : "/",
  plugins: [react(), staticSite()],
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      "/api": "http://127.0.0.1:5000",
    },
  },
}));
