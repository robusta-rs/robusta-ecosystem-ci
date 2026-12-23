#!/usr/bin/env node

const assert = require("node:assert");
const { execSync } = require("node:child_process");
const { existsSync } = require("node:fs");
const { join, resolve } = require("node:path");

const matrix = require("../robusta-matrix.json");

const [binary, ...extraArgs] = process.argv.slice(2);

if (!binary) {
  console.error("USAGE: ./test.js PATH_TO_BINARY [EXTRA_ARGS...]");
  process.exit(1);
}

assert(existsSync("repos"), "No repositories found, did you forget to run clone.js?");

console.log(`Binary: ${resolve(binary)}`);

for (const item of matrix) {
  const command = [item.command.replace(/^robusta/, resolve(binary)), ...extraArgs].join(" ");
  console.log(`${item.path}: ${command}`);
  execSync(command, { cwd: join("repos", item.path), stdio: "inherit" });
}
