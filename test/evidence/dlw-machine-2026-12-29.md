# DLW machine verification — 2026-12-29

Full local suite: 613 passed, 2 blocked by Windows PowerShell policy, 16 skipped. Current GitHub CI passed all 14 jobs.

- Project: AskAi
- Source HEAD: 69b28e308f5c222d97dc7878545636a1a62c4313
- Tracked source changes at verification: none
- Host: Windows; Node v24.19.0; Python 3.10.11 where used. Commands ran from the project root unless noted.

## Checks

- `node scripts/ci-test.js full` — exit 1. Two desktop shortcut fixtures were blocked by Windows PowerShell application control; 613 passed, 16 skipped. Policy unchanged.
- `node scripts/gen-docs.js --check` — exit 0.
- `node scripts/sums.js --check` — exit 0. Current checkout manifest matches 356 paths. This does not repair the already-published v1.3.0 manifest.
- `gh run view 51718555651 --repo dlabswork/AskAi` — exit 0. Exact revision CI passed all 14 jobs, including macOS Node 24. The older cancelled check is superseded by a successful run on current HEAD. Run URL: https://github.com/dlabswork/AskAi/actions/runs/51718555651.

Only the checks above were run for this record. Human approvals, external service acceptance, release and deployment are not implied.
