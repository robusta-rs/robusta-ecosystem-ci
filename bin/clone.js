#!/usr/bin/env node

const { exec } = require("node:child_process");
const { mkdirSync } = require("node:fs");
const { join } = require("node:path");
const { promisify } = require("node:util");

const matrix = require("../robusta-matrix.json");

/**
 * @typedef {Object} MatrixItem
 * @property {string} repository
 * @property {string} path
 * @property {string} ref
 * @property {string} command
 */

/**
 * `git clone` takes no commit hash, so fetch the commit into an empty repository.
 *
 * @param {MatrixItem} item
 */
async function cloneRepo(item) {
  const cwd = join("repos", item.path);
  mkdirSync(cwd, { recursive: true });

  const command = [
    "git init --quiet",
    `git fetch --quiet --depth=1 --no-tags https://github.com/${item.repository}.git ${item.ref}`,
    "git checkout --quiet --detach FETCH_HEAD",
  ].join(" && ");

  console.log(`Running ${command}`);
  await promisify(exec)(command, { cwd });
  console.log(`Cloned ${item.repository}`);
}

if (require.main === module) {
  for (const item of matrix) {
    cloneRepo(item).catch((err) => {
      console.error(err);
      process.exitCode = 1;
    });
  }
}

module.exports = { cloneRepo };
