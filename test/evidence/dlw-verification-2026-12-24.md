# DLW verification run, 2026-12-24

Project: AskAi. Git HEAD `b58cfc46fa1aa2b614cb216b7af7905bc1c2a589`. Actor: agent:claude.
Environment: Windows_NT 10.0.26300 x64, Node v24.19.0.

Run selection: first type-specific verification, targeted audit. No earlier baseline, no code changed, nothing deployed or published.

## Commands

- `node --test test/*.test.js` (unit): exit 1, 111s, total 607, passed 589, failed 3, skipped 15. Log sha256 prefix `bb82eb3d2729e32f` (log kept in session scratch space, not in the repository).

Working tree when checks started: 
```
M status/action.md
 M status/index.md
 M status/state.json
?? status/prompts/software-testing--software.md
```

## Source inventory (static scan of tracked files; locations only)

- Pages (0): none
- Framework routes (0): none
- Component files (0): none as separate files
- Page sections: none with ids
- Stored settings keys: none found as literals
- Data stores (first hit per file): JSON file writes: askai.js:614, lib/agents.js:377, lib/claude-config.js:90, lib/cursor.js:188, lib/daily.js:47, lib/desktop.js:28, lib/hook.js:26, lib/mcp.js:44; SQLite: lib/project.js:197
- Schema or migration files: lib/desktop-schema.js
- API, auth and export points: auth or session: askai.js:1113, lib/chat.js:55, lib/claude-config.js:259, lib/guide.js:13, lib/help.js:91, lib/models.js:51, lib/selftest.js:38, lib/status.js:288; export or download: askai.js:1398, lib/audit.js:186, lib/help.js:111, lib/platform.js:91, lib/session.js:7, lib/usage.js:150, scripts/gen-docs.js:387, standalone/desktop.py:176
- Server paths: none found as literals
- External hosts called from code: none found as literals
- Secret patterns: no match for the key patterns checked
- CSP: not determined

## Findings

1. F1 medium, `test/desktop.test.js:133`: Two Windows shortcut tests fail: PowerShell refuses to load the temporary .ps1 (execution policy on this host). Rerun alone: still failing. Environment block, not shown to be a code defect. Policy was not changed. Fix: Run on a host that allows the script, or confirm the block is expected. Confidence: high.
2. F2 low, `test/desktop-startup.test.js:37`: "desktop rejects an immediate exit after readiness" failed once while four suites ran in parallel and passed when rerun alone (timing-sensitive). Fix: Make the test independent of machine load. Confidence: medium.

## Verified / Not verified

Verified: the commands above, the source inventory.
Not verified: real browser or native UI behaviour, physical devices, screen reader, visual comparison, load and soak, upgrade and restore, packaged artifact, live deployment. Checklist items without direct evidence stay pending.

## Verdict

BLOCKED: failing checks above, and required checks not yet run. No release claim.

## Human actions

1. H1: Confirm the supported-language list for this project (seen in page markup: not determined from static markup; DLW default is en, gu, hi, mr). Why: Decides the localization gate G04 and UX04.
2. H2: Set performance and load budgets and name an authorized non-production target for load testing. Why: Load, stress and soak checks stay blocked until then.
3. H3: Run the two Windows shortcut tests on a machine that allows PowerShell scripts, or confirm the block is expected. Why: Execution policy blocked test/desktop.test.js shortcut setup on this host.

## Next steps (machine)

1. Triage and fix findings above (needs authorization to change code); rerun the same commands.
2. Work the remaining pending items: journey inventory and cases, network and storage fault paths, visual and performance traces.
