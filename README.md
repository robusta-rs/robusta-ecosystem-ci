# Robusta Ecosystem CI

Runs [Robusta](https://github.com/robusta-rs/robusta) on real Java projects, to catch crashes and unexpected changes in its output before a release does.

## What a run does

A run starts every six hours, for a pull request or push here, or by hand. It formats every project and applies every lint fix with three builds of Robusta:

| Build          | Built from                         | Fails the run when                                   |
| -------------- | ---------------------------------- | ---------------------------------------------------- |
| latest release | the published executable           | it crashes or reports an error                       |
| `main`         | Robusta's `main`                   | it crashes or reports an error                       |
| ref            | the branch, tag or commit to check | it crashes, reports an error, or differs from `main` |

The builds of `main` and the ref also crash where formatting would lose code. Where `main` differs from the latest release, the log shows what the next release changes, and the run still passes.

## Check a branch of Robusta

Open the [workflow](https://github.com/robusta-rs/robusta-ecosystem-ci/actions/workflows/robusta-ci.yml), choose "Run workflow", and enter the branch as `ref`. The run's summary has a table of the results, and each project's log has the difference.

## Run locally

Requires Git and Node.js 22 or later.

```bash
npm run clone                                      # fetch the projects into repos/, or reset them
npm test /path/to/robusta/target/release/robusta   # run that executable on each of them
```

## Projects

[`robusta-matrix.json`](./robusta-matrix.json) lists the projects, each at a fixed commit, and the command that runs on it. A command leaves out the test data directories that hold files that are not valid Java or not UTF-8. The projects do not use Robusta themselves, so its output is not compared with their own formatting.
