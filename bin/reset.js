#!/usr/bin/env node
/**
 * @file reset.js
 * @summary Forcibly reset all repositories to their commit in the matrix.
 * All local changes will be lost.
 */

const { execSync } = require("node:child_process");
const { existsSync } = require("node:fs");
const { join } = require("node:path");

const { cloneRepo } = require("./clone");

const matrix = require("../robusta-matrix.json");

/**
 * @param {import("./clone").MatrixItem} item
 */
async function resetRepo(item) {
  const cwd = join("repos", item.path);
  if (existsSync(cwd)) {
    execSync("git reset --quiet --hard", { cwd, stdio: "inherit" });
  }
  // Fetches the matrix's commit into the existing clone too
  await cloneRepo(item);
}

for (const item of matrix) {
  resetRepo(item).catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
