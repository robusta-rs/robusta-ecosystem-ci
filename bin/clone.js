#!/usr/bin/env node

// Puts every project of robusta-matrix.json into repos/ at its commit.
// A project that is already there loses its local changes.

import { execFile } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { promisify } from "node:util";
import projects from "../robusta-matrix.json" with { type: "json" };

await Promise.all(
  projects.map(async ({ repository, path, ref }) => {
    const cwd = `repos/${path}`;
    await mkdir(cwd, { recursive: true });

    const git = (...args) => promisify(execFile)("git", args, { cwd });
    await git("init", "--quiet");
    await git("fetch", "--quiet", "--depth=1", `https://github.com/${repository}.git`, ref);
    await git("checkout", "--quiet", "--force", "--detach", "FETCH_HEAD");
    console.log(`${repository} at ${ref}`);
  }),
);
