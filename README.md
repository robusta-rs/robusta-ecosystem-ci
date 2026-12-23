# Robusta Ecosystem CI

This repository is used to run integration tests for [`robusta`](https://github.com/robusta-rs/robusta) on real Java projects. The workflow will be run on a scheduled basis and can also be triggered manually.

## What we are checking

1. Robusta can parse, format and lint the integrated repositories without an error.
2. Robusta does not drop any code in the formatting process.
3. Robusta does not panic while formatting, linting or fixing, with every rule enabled.
4. A change to Robusta does not change its output on the integrated repositories unnoticed.

## How the comparison works

Each repository is formatted and fixed with 3 builds of robusta, and their outputs are compared:

| axis             | compared against | meaning                                  | fails the run                                    |
| ---------------- | ---------------- | ---------------------------------------- | ------------------------------------------------ |
| `robusta@latest` | nothing          | released version health                  | on panic or error                                |
| `main` build     | `robusta@latest` | preview of merged-but-unreleased changes | on panic; on error only on scheduled / push runs |
| `ref` build      | `main` build     | changes introduced by the ref under test | always                                           |

Comparing `ref` against a `main`-built baseline (instead of `robusta@latest`) keeps merged-but-unreleased changes out of PR results.

The outputs are not compared with the repositories' own formatting, since none of them is formatted with `robusta`.

## Manual github workflow

* open [workflow](https://github.com/robusta-rs/robusta-ecosystem-ci/actions/workflows/robusta-ci.yml)
* click 'Run workflow' button on top right of the list
* change `ref` for a different branch

## Local

- `npm run clone` - clones all the repositories
- `npm run reset` - resets all the repositories to their commit in the matrix
- `npm run test -- /path/to/robusta/target/release/robusta ARGS` - run `robusta`

## Integrated Repositories

See [./robusta-matrix.json](./robusta-matrix.json). Each repository is pinned to a commit, and its command leaves out the test data directories that hold files that are not valid Java or not UTF-8.
