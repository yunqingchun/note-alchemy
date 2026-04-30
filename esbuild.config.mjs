import * as esbuild from "esbuild";
import { builtinModules } from "module";

const isProd = process.argv[2] === "production";

esbuild.build({
  entryPoints: ["./main.ts"],
  bundle: true,
  platform: "browser",
  target: "es2020",
  outfile: "./main.js",
  mainFields: ["browser", "module", "main"],
  external: [
    "obsidian",
    "electron",
    ...builtinModules,
    ...builtinModules.map((m) => `node:${m}`),
  ],
  format: "cjs",
  sourcemap: !isProd,
  minify: isProd,
}).catch(() => process.exit(1));
