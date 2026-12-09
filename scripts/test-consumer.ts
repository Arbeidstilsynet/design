/**
 * Tests the published packages the way a consumer uses them.
 *
 * Builds and packs the packages, checks the type resolution of the react
 * tarball with Are the Types Wrong?, installs the tarballs with npm into a copy
 * of the app in tests/consumer, and runs its typecheck, build and a server-side
 * render in Node. The copy lives in a temporary directory outside the
 * workspace, so nothing resolves through workspace links.
 *
 * Usage: pnpm test:consumer (set KEEP_CONSUMER_DIR=1 to keep the directory)
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const packages = ["css", "react"] as const;
const rootDir = path.resolve(import.meta.dirname, "..");
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "gnist-consumer-"));
const packDir = path.join(workDir, "packs");
const appDir = path.join(workDir, "app");

function run(command: string, args: string[], cwd: string) {
  console.log(`\n$ ${command} ${args.join(" ")}`);
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

try {
  run("pnpm", ["--filter", "./packages/*", "build"], rootDir);
  for (const pkg of packages) {
    run(
      "pnpm",
      ["pack", "--pack-destination", packDir],
      path.join(rootDir, "packages", pkg),
    );
  }

  const tarballs = fs
    .readdirSync(packDir)
    .map((file) => path.join(packDir, file));
  const reactTarball = tarballs.find((file) =>
    path.basename(file).startsWith("arbeidstilsynet-design-react-"),
  );
  if (!reactTarball) {
    throw new Error(`No design-react tarball in ${packDir}`);
  }
  run("pnpm", ["exec", "attw", reactTarball, "--profile", "esm-only"], rootDir);

  fs.cpSync(path.join(rootDir, "tests/consumer"), appDir, {
    recursive: true,
    filter: (src) => !/[/\\](node_modules|dist)$/.test(src),
  });
  run("npm", ["install", ...tarballs], appDir);

  run("npm", ["run", "typecheck"], appDir);
  run("npm", ["run", "build"], appDir);
  run("npm", ["run", "ssr"], appDir);
} finally {
  if (process.env.KEEP_CONSUMER_DIR) {
    console.log(`\nKept ${workDir}`);
  } else {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}
