import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts"],
  unbundle: true,
  format: "esm",
  platform: "browser",
  target: "baseline-widely-available",
  banner: { js: "'use client';" },
  sourcemap: false,
  dts: true,
  fixedExtension: false,
});
