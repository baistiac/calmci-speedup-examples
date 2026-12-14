# Test runs

All eleven workflows were run on GitHub-hosted runners (public repository, standard runners) on 2026-12-14 (Asia/Taipei). "Expected red" means the run is meant to fail because the pull request breaks a test on purpose.

The sample project is tiny, so job durations here say nothing about your repository. No speed-up numbers are claimed from these runs; they only show that each workflow runs and behaves as described.

| Example | Scenario | Result | Run |
| --- | --- | --- | --- |
| 01 node cache split | push to main, cold cache (miss, then saved) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684448) |
| 01 | push to main again, same lockfile (cache hit) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241415595) |
| 01 | PR, passing | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240195834) |
| 01 | PR, broken test | expected red | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241437920) |
| 02 path filter gate | push to main | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684282) |
| 02 | PR, docs only (app job skipped, gate green) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240223933) |
| 02 | PR, test-only change, **before** the fix (see below) | gate green, app job skipped | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240245239) |
| 02 | PR, test-only change, broken test, after the fix | expected red (gate red) | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241438149) |
| 03 matrix PR vs main | push to main (6 matrix jobs incl. ubuntu-24.04-arm) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684328) |
| 03 | PR (single `pr-test` job) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240195924) |
| 03 | push to main, final commit | pass (after a re-run; the first attempt waited for a macOS runner and was cancelled) | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241415656) |
| 04 build once, sharded tests | push to main | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684286) |
| 04 | PR, passing | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240195895) |
| 04 | PR, broken test | expected red | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241437974) |
| 05 docker gha cache | push to main (build and push to GHCR) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684317) |
| 05 | push to main again (BuildKit reports the unchanged layers as CACHED) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241415462) |
| 05 | PR (build only, no push) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240195963) |
| A.1 node before | push to main | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684370) |
| A.1 | PR (also triggered by the branch push: duplicate runs) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240195897) |
| A.2 node after | push to main | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684326) |
| A.2 | PR, docs only (heavy jobs skipped, gate green) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240224123) |
| A.2 | draft PR (heavy jobs skipped) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240261213) |
| A.2 | draft marked ready for review (jobs run) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49242009608) |
| A.2 | PR, broken test | expected red (gate red) | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241437943) |
| A.2 | push to main, final commit | pass (after a re-run, as for 03) | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49241415658) |
| A.3 python before | push to main | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684340) |
| A.4 python after | push to main (ruff, mypy, `pytest -n auto`) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684297) |
| A.5 docker before | push to main | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684549) |
| A.6 docker after | push to main (build and push) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49239684397) |
| A.6 | PR (build only) | pass | [run](https://github.com/baistiac/calmci-speedup-examples/actions/runs/49240195745) |

## What the tests found

1. **A gap in the path filter in example 02.** The first version of the `changes` job did not list the tests directory, so a pull request that only broke a test file skipped the app job and the required `ci-gate` went green. The regex now includes `tests/`, and the guide warns that every path that can change a CI result must be in the pattern (the "before the fix" and "after the fix" runs above). Example A.2 already included `tests/`.
2. Everything else behaved as the guide describes: the gate stayed green when jobs were correctly skipped and went red when an upstream job failed; the draft pull request skipped the heavy jobs and `ready_for_review` started them; the cache was restored on the second push; BuildKit reused cached layers.

## Not covered

- The nightly `schedule` trigger of example 03 and A.2 cannot be started manually; the `changes` job's schedule branch was not run. (The scheduled workflows were moved out of `.github/workflows/` after testing so they do not run every night.)
- Some later re-runs on macOS were cancelled while they waited for a macOS runner; the first full run of every workflow, with all macOS jobs, passed.
- No real project, no private repository and no paid larger runners were involved.
