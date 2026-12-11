import { defineConfig } from "vite";
import { ViteFaviconsPlugin } from "vite-plugin-favicon";
import injectHTML from "vite-plugin-html-inject";
import { ViteMinifyPlugin } from "vite-plugin-minify";

export default defineConfig({
  root: "resources",
  publicDir: "static",
  plugins: [
    injectHTML(),
    ViteFaviconsPlugin({
      source: "images/favicon.png",
      rootIco: true,
    }),
    ViteMinifyPlugin(),
  ],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
