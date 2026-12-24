# Machine checks, 2026-12-24

Project: AskAi. Revision `1dcfc3b8f524a57e4fe8d9d9cb6f332eb55e1b51`. Actor: agent:claude. Host: Windows 11.

## Tests

`npm test` (node --test): 607 tests, 589 passed, 3 failed, 15 skipped.
- `desktop rejects an immediate exit after readiness`: child process exit took 159-1370 ms on this PC (8 samples); the test allows 150 ms. Fails alone too. Not changed.
- `Windows setup prepares matching legacy GUI builds...` and `a blocked Windows window installs the shortcut through Python`: the generated .ps1 cannot load because the effective execution policy of this PC is Restricted. The policy was not changed.

## Static gates

- syntax (node --check): 133 files, 0 failures
- secret key patterns in tracked files: 337 files, 0 matches
- tracked env files: 0
- dependency audit: no lockfile: no third-party npm packages resolved
- delivery layout: structure document and out/variables.env present

## Voice input and read-aloud assessment

AskAI is a command-line tool with a small desktop converter window. Voice input: no value, commands and file paths are typed or picked. Read-aloud: the operating system narrator reads the text output. No microphone is used. Recommendation: add neither.

## Not verified

Packaged installer on a clean machine, upgrade and uninstall, screen reader, high DPI and multiple monitors, other operating systems, visual approval, performance.
