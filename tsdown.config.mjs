import { defineConfig } from "tsdown";
import packageJson from "./package.json" with { type: "json" };

const devDeps = packageJson.devDependencies;

const externals = [...Object.keys(devDeps), "vite"];

export default defineConfig({
  clean: true,
  entry: ["./src/index.ts"],
  format: ["esm", "cjs"],
  outDir: "dist",
  deps: {
    neverBundle: [...externals],
  },
  outExtensions({ format }) {
    return {
      js: format === "cjs" ? ".cjs" : ".mjs",
      dts: ".d.ts",
    };
  },
});
