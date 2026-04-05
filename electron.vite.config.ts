/** biome-ignore-all lint/correctness/noGlobalDirnameFilename: for the __dirname is*/
import path, { resolve } from "node:path";
import { lingui } from "@lingui/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import tanstackRouter from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";

import { defineConfig } from "electron-vite";

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        "@": resolve("src/renderer/src"),
        "@renderer": resolve("src/renderer/src"),
        "@shared": resolve("src/shared"),
      },
    },
    plugins: [
      lingui(),
      devtools(),
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        routesDirectory: path.resolve(__dirname, "./src/renderer/src/routes"),
        generatedRouteTree: path.resolve(
          __dirname,
          "./src/renderer/src/routeTree.gen.ts"
        ),
      }),
      viteReact({
        babel: {
          plugins: [
            "babel-plugin-react-compiler",
            "@lingui/babel-plugin-lingui-macro",
          ],
        },
      }),
      tailwindcss(),
    ],
  },
});
