# calmci-speedup-examples

Eleven example GitHub Actions workflows for speeding up CI, plus a tiny sample project they run against. The workflows are the examples used in a CI speed-up guide. They were test-run from `.github/workflows/`; they now sit in `workflows/` so they do not run on every push (and the nightly ones do not run every night). To use one, copy it into `.github/workflows/` of your own repository.

Maintained by [baistiac](https://github.com/baistiac). MIT licensed (see `LICENSE`).

## The sample project

It is deliberately tiny, so the workflows run in seconds:

- Node.js: `src/*.js`, 4 Jest test files in `test/` (4 files so that sharding into 4 pieces works), and stand-in `lint`, `typecheck`, `build` and `test:e2e` scripts in `scripts/`.
- Python: `src/pycalc/`, `tests/`, checked with ruff and mypy and run with pytest (+ pytest-xdist).
- Docker: a small `Dockerfile` that installs production dependencies and copies `src/`.

The numbers from such a small project say nothing about your repository. Measure your own.

## The workflows

| File | What it shows |
| --- | --- |
| `01-node-cache-split.yml` | `actions/cache/restore` + `actions/cache/save` split, save only on pushes |
| `02-path-filter-gate.yml` | `changes` job + always-running `ci-gate` (instead of workflow-level `paths:`) |
| `03-matrix-pr-vs-main.yml` | one-job PR matrix vs full main/nightly matrix |
| `04-parallel-sharded-ci.yml` | lint -> build once -> Jest shards, artifact passed between jobs |
| `05-docker-gha-cache.yml` | Buildx with `type=gha` cache; push to GHCR only from main |
| `appendix-a1-node-before.yml` / `appendix-a2-node-after.yml` | Node CI, before and after |
| `appendix-a3-python-before.yml` / `appendix-a4-python-after.yml` | Python CI, before and after |
| `appendix-a5-docker-before.yml` / `appendix-a6-docker-after.yml` | Docker build, before and after |

All actions are pinned to full commit SHAs, and every job has `permissions` and `timeout-minutes`. Re-pin to current releases before copying them into your own repository.

## Test runs

See [TEST-RUNS.md](TEST-RUNS.md) for the runs and results (linked to the actual runs).
