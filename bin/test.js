#!/usr/bin/env node

// Runs the given robusta executable on every project in repos/, with the
// command robusta-matrix.json has for it, and lists the projects it fails on.

import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import projects from "../robusta-matrix.json" with { type: "json" };

const [executable] = process.argv.slice(2);
if (!executable) {
  console.error("Usage: npm test <path to the robusta executable>");
  process.exit(2);
}

// The commands call `robusta`, whatever the file is named
const define = 'robusta() { "$EXECUTABLE" "$@"; }';
const env = { ...process.env, EXECUTABLE: resolve(executable) };
const failed = projects.filter(({ path, command }) => {
  console.log(`${path}: ${command}`);
  const { status } = spawnSync(`${define}; ${command}`, {
    cwd: `repos/${path}`,
    env,
    shell: true,
    stdio: "inherit",
  });
  return status !== 0;
});

if (failed.length > 0) {
  console.error(`Failed on ${failed.map(({ path }) => path).join(", ")}`);
  process.exit(1);
}
