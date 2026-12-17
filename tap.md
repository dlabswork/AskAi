TAP version 13
# Subtest: askai chat names each app and the same short instruction
ok 1 - askai chat names each app and the same short instruction
  ---
  duration_ms: 318.1531
  type: 'test'
  ...
# Subtest: applyBaseline adds only missing keys and never overrides
ok 2 - applyBaseline adds only missing keys and never overrides
  ---
  duration_ms: 1.1042
  type: 'test'
  ...
# Subtest: migrateRetired updates only the old AskAI defaults
ok 3 - migrateRetired updates only the old AskAI defaults
  ---
  duration_ms: 0.1759
  type: 'test'
  ...
# Subtest: applyBaseline: the main model is claude-haiku-5-5 by default, never overrides one already set, and --main-model keep skips it
ok 4 - applyBaseline: the main model is claude-haiku-5-5 by default, never overrides one already set, and --main-model keep skips it
  ---
  duration_ms: 0.1606
  type: 'test'
  ...
# Subtest: editUnixPath adds the shim dir to bashrc and profile, and a second run changes nothing
ok 5 - editUnixPath adds the shim dir to bashrc and profile, and a second run changes nothing
  ---
  duration_ms: 44.4857
  type: 'test'
  ...
# Subtest: removeKey removes nested keys only while they still hold the value askai set
ok 6 - removeKey removes nested keys only while they still hold the value askai set
  ---
  duration_ms: 0.2544
  type: 'test'
  ...
# Subtest: removeLegacyHooks drops askai hook entries and keeps everything else
ok 7 - removeLegacyHooks drops askai hook entries and keeps everything else
  ---
  duration_ms: 0.2564
  type: 'test'
  ...
# Subtest: readJson: missing file is {}, unparseable file throws instead of being overwritten
ok 8 - readJson: missing file is {}, unparseable file throws instead of being overwritten
  ---
  duration_ms: 1.6578
  type: 'test'
  ...
# Subtest: setStatusLine takes a free slot, updates its own, keeps someone elses
ok 9 - setStatusLine takes a free slot, updates its own, keeps someone elses
  ---
  duration_ms: 0.2414
  type: 'test'
  ...
# Subtest: managed block: upsert is idempotent, remove restores the original text
ok 10 - managed block: upsert is idempotent, remove restores the original text
  ---
  duration_ms: 0.3915
  type: 'test'
  ...
# Subtest: terse directive is not duplicated when one already exists outside the block
ok 11 - terse directive is not duplicated when one already exists outside the block
  ---
  duration_ms: 0.221
  type: 'test'
  ...
# Subtest: CRLF files keep CRLF line endings when the block is added
ok 12 - CRLF files keep CRLF line endings when the block is added
  ---
  duration_ms: 0.1306
  type: 'test'
  ...
# Subtest: backup copies a file once per run and skips missing files
ok 13 - backup copies a file once per run and skips missing files
  ---
  duration_ms: 3.65
  type: 'test'
  ...
# Subtest: prepare selects the chat folder, one registered project, or asks
ok 14 - prepare selects the chat folder, one registered project, or asks
  ---
  duration_ms: 36.8203
  type: 'test'
  ...
# Subtest: prepare asks for a type it cannot detect and not for commands it found
ok 15 - prepare asks for a type it cannot detect and not for commands it found
  ---
  duration_ms: 0.5743
  type: 'test'
  ...
# Subtest: default prepare launches without analysis, initialization, or review-marker changes
ok 16 - default prepare launches without analysis, initialization, or review-marker changes
  ---
  duration_ms: 291.0381
  type: 'test'
  ...
# Subtest: explicit --review initializes a named folder offline and launches only after review done
ok 17 - explicit --review initializes a named folder offline and launches only after review done
  ---
  duration_ms: 20781.7634
  type: 'test'
  ...
# Subtest: review becomes stale when README or manifest changes and exposes every path on request
ok 18 - review becomes stale when README or manifest changes and exposes every path on request
  ---
  duration_ms: 1343.6813
  type: 'test'
  ...
# Subtest: cli --prepare requires a description before a review
ok 19 - cli --prepare requires a description before a review
  ---
  duration_ms: 4876.5346
  type: 'test'
  ...
# Subtest: askai help lists command names in alphabetical order
ok 20 - askai help lists command names in alphabetical order
  ---
  duration_ms: 385.3625
  type: 'test'
  ...
# Subtest: launchPlan: a headless machine uses tmux, then screen, then this terminal
ok 21 - launchPlan: a headless machine uses tmux, then screen, then this terminal
  ---
  duration_ms: 0.7164
  type: 'test'
  ...
# Subtest: cliInstallPlan: prepare installs max, and skips dry, sandbox, and test runs
ok 22 - cliInstallPlan: prepare installs max, and skips dry, sandbox, and test runs
  ---
  duration_ms: 0.0928
  type: 'test'
  ...
# Subtest: sessionTerminalPlan: headless Linux installs tmux without a password prompt
ok 23 - sessionTerminalPlan: headless Linux installs tmux without a password prompt
  ---
  duration_ms: 0.1005
  type: 'test'
  ...
# Subtest: parseArgs: flags, values, --opt=value, and errors
ok 24 - parseArgs: flags, values, --opt=value, and errors
  ---
  duration_ms: 0.8722
  type: 'test'
  ...
# Subtest: select: caveman-plugin only with --caveman-plugin or --only; unknown ids rejected; uninstall runs in reverse
ok 25 - select: caveman-plugin only with --caveman-plugin or --only; unknown ids rejected; uninstall runs in reverse
  ---
  duration_ms: 0.4956
  type: 'test'
  ...
# Subtest: version, help and savings exit codes
ok 26 - version, help and savings exit codes
  ---
  duration_ms: 38935.8668
  type: 'test'
  ...
# Subtest: install writes only into the given home, is idempotent, and records a manifest
ok 27 - install writes only into the given home, is idempotent, and records a manifest
  ---
  duration_ms: 1616.9619
  type: 'test'
  ...
# Subtest: AskAI CLI entry installs and uninstalls in all four hosts
ok 28 - AskAI CLI entry installs and uninstalls in all four hosts
  ---
  duration_ms: 1915.6603
  type: 'test'
  ...
# Subtest: askai cli runs commands without prefixes and exits
ok 29 - askai cli runs commands without prefixes and exits
  ---
  duration_ms: 379.2366
  type: 'test'
  ...
# Subtest: Windows CLI requests a visible window, preserves quoted paths and returns launch errors
ok 30 - Windows CLI requests a visible window, preserves quoted paths and returns launch errors
  ---
  duration_ms: 1.0979
  type: 'test'
  ...
# Subtest: terminal editing handles Backspace and DEL before category help, including after a command
ok 31 - terminal editing handles Backspace and DEL before category help, including after a command
  ---
  duration_ms: 365.7473
  type: 'test'
  ...
# Subtest: CLI shows an init command for its current uninitialized folder without writing files
ok 32 - CLI shows an init command for its current uninitialized folder without writing files
  ---
  duration_ms: 395.4796
  type: 'test'
  ...
# Subtest: install replaces owned generic askai entry without deleting edited copies
ok 33 - install replaces owned generic askai entry without deleting edited copies
  ---
  duration_ms: 2369.8096
  type: 'test'
  ...
# Subtest: --dry-run writes nothing at all
ok 34 - --dry-run writes nothing at all
  ---
  duration_ms: 376.9893
  type: 'test'
  ...
# Subtest: unparseable settings.json: install refuses and leaves the file untouched
ok 35 - unparseable settings.json: install refuses and leaves the file untouched
  ---
  duration_ms: 294.5429
  type: 'test'
  ...
# Subtest: non-interactive install without --yes refuses instead of hanging
ok 36 - non-interactive install without --yes refuses instead of hanging
  ---
  duration_ms: 315.0329
  type: 'test'
  ...
# Subtest: uninstall removes only what askai added and keeps the rest and the backups
ok 37 - uninstall removes only what askai added and keeps the rest and the backups
  ---
  duration_ms: 1029.6783
  type: 'test'
  ...
# Subtest: uninstall on a machine askai never touched changes nothing
ok 38 - uninstall on a machine askai never touched changes nothing
  ---
  duration_ms: 264.0857
  type: 'test'
  ...
# Subtest: a command file the user edited after install is not deleted on uninstall
ok 39 - a command file the user edited after install is not deleted on uninstall
  ---
  duration_ms: 1188.2839
  type: 'test'
  ...
# Subtest: install retires tracked slash commands and keeps edited ones
ok 40 - install retires tracked slash commands and keeps edited ones
  ---
  duration_ms: 1290.0805
  type: 'test'
  ...
# Subtest: restore lists backups and puts a backed-up file back
ok 41 - restore lists backups and puts a backed-up file back
  ---
  duration_ms: 1253.6998
  type: 'test'
  ...
# Subtest: status --json and doctor run read-only against an empty home
ok 42 - status --json and doctor run read-only against an empty home
  ---
  duration_ms: 7764.2051
  type: 'test'
  ...
# Subtest: retired report points to savings and check
ok 43 - retired report points to savings and check
  ---
  duration_ms: 94.6585
  type: 'test'
  ...
# Subtest: removed inventory and upgrade are unknown commands
ok 44 - removed inventory and upgrade are unknown commands
  ---
  duration_ms: 194.7893
  type: 'test'
  ...
# Subtest: statusline prints a single line and never fails, even on garbage stdin
ok 45 - statusline prints a single line and never fails, even on garbage stdin
  ---
  duration_ms: 2383.2063
  type: 'test'
  ...
# Subtest: the installed copy is self-contained and runs from the app folder
ok 46 - the installed copy is self-contained and runs from the app folder
  ---
  duration_ms: 886.9915
  type: 'test'
  ...
# Subtest: shim is written for Windows
ok 47 - shim is written for Windows
  ---
  duration_ms: 541.9221
  type: 'test'
  ...
# Subtest: native client checks remain reported evidence, separate from process verification
ok 48 - native client checks remain reported evidence, separate from process verification
  ---
  duration_ms: 150.1722
  type: 'test'
  ...
# Subtest: failed reports, disabled servers and corrupt evidence do not appear connected
ok 49 - failed reports, disabled servers and corrupt evidence do not appear connected
  ---
  duration_ms: 131.7526
  type: 'test'
  ...
# Subtest: CLI connection commands use the selected project without calling a server
ok 50 - CLI connection commands use the selected project without calling a server
  ---
  duration_ms: 778.4849
  type: 'test'
  ...
# Subtest: todo and brief status reflect pending, reported and stale client checks without probing
ok 51 - todo and brief status reflect pending, reported and stale client checks without probing
  ---
  duration_ms: 933.2379
  type: 'test'
  ...
# Subtest: askai cli --help
ok 52 - askai cli --help
  ---
  duration_ms: 155.9107
  type: 'test'
  ...
# Subtest: askai install --help
ok 53 - askai install --help
  ---
  duration_ms: 114.9371
  type: 'test'
  ...
# Subtest: askai update --help
ok 54 - askai update --help
  ---
  duration_ms: 148.2224
  type: 'test'
  ...
# Subtest: askai tools --help
ok 55 - askai tools --help
  ---
  duration_ms: 130.4754
  type: 'test'
  ...
# Subtest: askai status --help
ok 56 - askai status --help
  ---
  duration_ms: 133.4367
  type: 'test'
  ...
# Subtest: askai setup --help
ok 57 - askai setup --help
  ---
  duration_ms: 129.0111
  type: 'test'
  ...
# Subtest: askai check --help
ok 58 - askai check --help
  ---
  duration_ms: 173.4373
  type: 'test'
  ...
# Subtest: askai why --help
ok 59 - askai why --help
  ---
  duration_ms: 224.8193
  type: 'test'
  ...
# Subtest: askai next --help
ok 60 - askai next --help
  ---
  duration_ms: 168.1861
  type: 'test'
  ...
# Subtest: askai handoff --help
ok 61 - askai handoff --help
  ---
  duration_ms: 193.8167
  type: 'test'
  ...
# Subtest: askai weigh --help
ok 62 - askai weigh --help
  ---
  duration_ms: 158.4358
  type: 'test'
  ...
# Subtest: askai run --help
ok 63 - askai run --help
  ---
  duration_ms: 235.3214
  type: 'test'
  ...
# Subtest: askai errors --help
ok 64 - askai errors --help
  ---
  duration_ms: 228.4019
  type: 'test'
  ...
# Subtest: askai snapshot --help
ok 65 - askai snapshot --help
  ---
  duration_ms: 164.5124
  type: 'test'
  ...
# Subtest: askai route --help
ok 66 - askai route --help
  ---
  duration_ms: 217.599
  type: 'test'
  ...
# Subtest: askai stop --help
ok 67 - askai stop --help
  ---
  duration_ms: 235.0048
  type: 'test'
  ...
# Subtest: askai bootstrap --help
ok 68 - askai bootstrap --help
  ---
  duration_ms: 244.5987
  type: 'test'
  ...
# Subtest: askai ask --help
ok 69 - askai ask --help
  ---
  duration_ms: 175.1329
  type: 'test'
  ...
# Subtest: askai start --help
ok 70 - askai start --help
  ---
  duration_ms: 210.1304
  type: 'test'
  ...
# Subtest: askai break --help
ok 71 - askai break --help
  ---
  duration_ms: 150.2003
  type: 'test'
  ...
# Subtest: askai resume --help
ok 72 - askai resume --help
  ---
  duration_ms: 182.6413
  type: 'test'
  ...
# Subtest: askai session --help
ok 73 - askai session --help
  ---
  duration_ms: 157.5552
  type: 'test'
  ...
# Subtest: askai scaffold --help
ok 74 - askai scaffold --help
  ---
  duration_ms: 140.6542
  type: 'test'
  ...
# Subtest: askai suggest --help
ok 75 - askai suggest --help
  ---
  duration_ms: 122.1011
  type: 'test'
  ...
# Subtest: askai profiles --help
ok 76 - askai profiles --help
  ---
  duration_ms: 118.5854
  type: 'test'
  ...
# Subtest: askai project --help
ok 77 - askai project --help
  ---
  duration_ms: 129.4246
  type: 'test'
  ...
# Subtest: askai set --help
ok 78 - askai set --help
  ---
  duration_ms: 167.3124
  type: 'test'
  ...
# Subtest: askai shell --help
ok 79 - askai shell --help
  ---
  duration_ms: 139.5326
  type: 'test'
  ...
# Subtest: askai tips --help
ok 80 - askai tips --help
  ---
  duration_ms: 140.6773
  type: 'test'
  ...
# Subtest: askai test --help
ok 81 - askai test --help
  ---
  duration_ms: 140.3877
  type: 'test'
  ...
# Subtest: askai statusline --help
ok 82 - askai statusline --help
  ---
  duration_ms: 129.6358
  type: 'test'
  ...
# Subtest: askai restore --help
ok 83 - askai restore --help
  ---
  duration_ms: 120.8369
  type: 'test'
  ...
# Subtest: askai uninstall --help
ok 84 - askai uninstall --help
  ---
  duration_ms: 143.1375
  type: 'test'
  ...
# Subtest: askai version --help
ok 85 - askai version --help
  ---
  duration_ms: 119.4974
  type: 'test'
  ...
# Subtest: askai init --help
ok 86 - askai init --help
  ---
  duration_ms: 112.5781
  type: 'test'
  ...
# Subtest: askai review --help
ok 87 - askai review --help
  ---
  duration_ms: 124.5914
  type: 'test'
  ...
# Subtest: askai map --help
ok 88 - askai map --help
  ---
  duration_ms: 118.1158
  type: 'test'
  ...
# Subtest: askai models --help
ok 89 - askai models --help
  ---
  duration_ms: 150.8346
  type: 'test'
  ...
# Subtest: askai go --help
ok 90 - askai go --help
  ---
  duration_ms: 141.1981
  type: 'test'
  ...
# Subtest: askai prompt --help
ok 91 - askai prompt --help
  ---
  duration_ms: 129.7718
  type: 'test'
  ...
# Subtest: askai mcp --help
ok 92 - askai mcp --help
  ---
  duration_ms: 125.8078
  type: 'test'
  ...
# Subtest: askai audit --help
ok 93 - askai audit --help
  ---
  duration_ms: 149.0119
  type: 'test'
  ...
# Subtest: askai infra --help
ok 94 - askai infra --help
  ---
  duration_ms: 123.8475
  type: 'test'
  ...
# Subtest: askai guide --help
ok 95 - askai guide --help
  ---
  duration_ms: 120.9122
  type: 'test'
  ...
# Subtest: askai docs --help
ok 96 - askai docs --help
  ---
  duration_ms: 132.2392
  type: 'test'
  ...
# Subtest: askai plugins --help
ok 97 - askai plugins --help
  ---
  duration_ms: 131.3243
  type: 'test'
  ...
# Subtest: askai convert --help
ok 98 - askai convert --help
  ---
  duration_ms: 122.1955
  type: 'test'
  ...
# Subtest: askai clear --help
ok 99 - askai clear --help
  ---
  duration_ms: 117.6115
  type: 'test'
  ...
# Subtest: askai context --help
ok 100 - askai context --help
  ---
  duration_ms: 168.7539
  type: 'test'
  ...
# Subtest: askai savings --help
ok 101 - askai savings --help
  ---
  duration_ms: 130.6219
  type: 'test'
  ...
# Subtest: askai todo --help
ok 102 - askai todo --help
  ---
  duration_ms: 115.6088
  type: 'test'
  ...
# Subtest: askai diff --help
ok 103 - askai diff --help
  ---
  duration_ms: 132.6748
  type: 'test'
  ...
# Subtest: askai graph --help
ok 104 - askai graph --help
  ---
  duration_ms: 123.419
  type: 'test'
  ...
# Subtest: askai chat --help
ok 105 - askai chat --help
  ---
  duration_ms: 125.9726
  type: 'test'
  ...
# Subtest: askai direction --help
ok 106 - askai direction --help
  ---
  duration_ms: 117.9138
  type: 'test'
  ...
# Subtest: askai help --help
ok 107 - askai help --help
  ---
  duration_ms: 100.3066
  type: 'test'
  ...
# Subtest: askai desktop --help
ok 108 - askai desktop --help
  ---
  duration_ms: 98.041
  type: 'test'
  ...
# Subtest: two projects: setup, isolated infra, repeat init, global uninstall
ok 109 - two projects: setup, isolated infra, repeat init, global uninstall
  ---
  duration_ms: 6468.7646
  type: 'test'
  ...
# Subtest: mcp off/on restores all four hosts; dry run leaves config unchanged
ok 110 - mcp off/on restores all four hosts; dry run leaves config unchanged
  ---
  duration_ms: 3193.064
  type: 'test'
  ...
# Subtest: command execution matrix: runs each command, dumps output, and analyzes for errors and structure
ok 111 - command execution matrix: runs each command, dumps output, and analyzes for errors and structure
  ---
  duration_ms: 4623.258
  type: 'test'
  ...
# Subtest: suggest.scan: counts code, text and PDF/Office files; skips dependency and dot dirs; stops at depth 3
ok 112 - suggest.scan: counts code, text and PDF/Office files; skips dependency and dot dirs; stops at depth 3
  ---
  duration_ms: 19.2183
  type: 'test'
  ...
# Subtest: suggest.scan: stops at the entry limit and says so
ok 113 - suggest.scan: stops at the entry limit and says so
  ---
  duration_ms: 1085.9095
  type: 'test'
  ...
# Subtest: suggest.scan: an unreadable or missing directory yields zero counts
ok 114 - suggest.scan: an unreadable or missing directory yields zero counts
  ---
  duration_ms: 1.259
  type: 'test'
  ...
# Subtest: suggest.recommend: thresholds pick full / coding / docs / minimal
ok 115 - suggest.recommend: thresholds pick full / coding / docs / minimal
  ---
  duration_ms: 0.2567
  type: 'test'
  ...
# Subtest: suggest command: text and --json output, and a bad directory exits 1
ok 116 - suggest command: text and --json output, and a bad directory exits 1
  ---
  duration_ms: 511.9258
  type: 'test'
  ...
# Subtest: project --print shows the rules and writes nothing
ok 117 - project --print shows the rules and writes nothing
  ---
  duration_ms: 257.456
  type: 'test'
  ...
# Subtest: project: writes the rules of the suggested profile and records the project and its profile
ok 118 - project: writes the rules of the suggested profile and records the project and its profile
  ---
  duration_ms: 593.1456
  type: 'test'
  ...
# Subtest: project --profile overrides the suggestion, removes rule files the new profile drops, and is remembered
ok 119 - project --profile overrides the suggestion, removes rule files the new profile drops, and is remembered
  ---
  duration_ms: 1066.9275
  type: 'test'
  ...
# Subtest: project --dry-run writes and records nothing
ok 120 - project --dry-run writes and records nothing
  ---
  duration_ms: 266.3927
  type: 'test'
  ...
# Subtest: project: a rule file askai did not write is skipped (exit 1 when nothing was written) and --force overwrites it
ok 121 - project: a rule file askai did not write is skipped (exit 1 when nothing was written) and --force overwrites it
  ---
  duration_ms: 436.6818
  type: 'test'
  ...
# Subtest: project --remove deletes only the marked askai files, keeps the user's rules, and forgets the project
ok 122 - project --remove deletes only the marked askai files, keeps the user's rules, and forgets the project
  ---
  duration_ms: 857.2166
  type: 'test'
  ...
# Subtest: project: a missing directory and an unknown profile both fail without writing
ok 123 - project: a missing directory and an unknown profile both fail without writing
  ---
  duration_ms: 313.9862
  type: 'test'
  ...
# Subtest: cursor components: without a Cursor directory (sandbox, no --cursor-home) they report "other" and refuse to install
ok 124 - cursor components: without a Cursor directory (sandbox, no --cursor-home) they report "other" and refuse to install
  ---
  duration_ms: 90.337
  type: 'test'
  ...
# Subtest: cursor-rules: writes the profile rules under <cursorHome>/rules and removes only marked files
ok 125 - cursor-rules: writes the profile rules under <cursorHome>/rules and removes only marked files
  ---
  duration_ms: 96.2781
  type: 'test'
  ...
# Subtest: cursor-context-mode: installs the npm package once, adds the MCP entry, records ownership; detect goes ok
ok 126 - cursor-context-mode: installs the npm package once, adds the MCP entry, records ownership; detect goes ok
  ---
  duration_ms: 77.1772
  type: 'test'
  ...
# Subtest: cursor-context-mode: refuses old Node, needs npm, and a failed npm install is an error, not a success
ok 127 - cursor-context-mode: refuses old Node, needs npm, and a failed npm install is an error, not a success
  ---
  duration_ms: 398.6841
  type: 'test'
  ...
# Subtest: cursor-context-mode: an entry the user already has is left as it is, is not askai's to remove, and --force removes it
ok 128 - cursor-context-mode: an entry the user already has is left as it is, is not askai's to remove, and --force removes it
  ---
  duration_ms: 306.5791
  type: 'test'
  ...
# Subtest: cursor-context-mode: uninstall removes what askai added; the package only with --tools
ok 129 - cursor-context-mode: uninstall removes what askai added; the package only with --tools
  ---
  duration_ms: 279.6619
  type: 'test'
  ...
# Subtest: cursor-context-mode: update touches only what askai set up; dry-run writes nothing
ok 130 - cursor-context-mode: update touches only what askai set up; dry-run writes nothing
  ---
  duration_ms: 261.5563
  type: 'test'
  ...
# Subtest: cursor-serena: adds an ide-context MCP entry, keeps the uv tool with the serena record, removes only the entry
ok 131 - cursor-serena: adds an ide-context MCP entry, keeps the uv tool with the serena record, removes only the entry
  ---
  duration_ms: 170.5754
  type: 'test'
  ...
# Subtest: cursor-serena: on a machine without serena the shared install runs and ownership lands on the serena record
ok 132 - cursor-serena: on a machine without serena the shared install runs and ownership lands on the serena record
  ---
  duration_ms: 96.7281
  type: 'test'
  ...
# Subtest: cursor-serena: an entry the user has is kept; without --force it is not removed
ok 133 - cursor-serena: an entry the user has is kept; without --force it is not removed
  ---
  duration_ms: 177.9508
  type: 'test'
  ...
# Subtest: cursor-rtk: runs `rtk init --agent cursor` once, records the hook as askai's, leaves the rtk binary record alone
ok 134 - cursor-rtk: runs `rtk init --agent cursor` once, records the hook as askai's, leaves the rtk binary record alone
  ---
  duration_ms: 112.917
  type: 'test'
  ...
# Subtest: cursor-rtk: failures name the cause (init fails, init writes no hook, wrong rtk package)
ok 135 - cursor-rtk: failures name the cause (init fails, init writes no hook, wrong rtk package)
  ---
  duration_ms: 279.8062
  type: 'test'
  ...
# Subtest: cursor-rtk: uninstall removes only the RTK entries and only when askai registered them (or --force)
ok 136 - cursor-rtk: uninstall removes only the RTK entries and only when askai registered them (or --force)
  ---
  duration_ms: 176.4153
  type: 'test'
  ...
# Subtest: cursor-rtk: update puts back a missing hook only for a recorded setup; dry-run does nothing
ok 137 - cursor-rtk: update puts back a missing hook only for a recorded setup; dry-run does nothing
  ---
  duration_ms: 243.0941
  type: 'test'
  ...
# Subtest: presence and cursorProjectFiles: Cursor rules mention only the tools Cursor has, and follow the recorded caveman level
ok 138 - presence and cursorProjectFiles: Cursor rules mention only the tools Cursor has, and follow the recorded caveman level
  ---
  duration_ms: 212.4789
  type: 'test'
  ...
# Subtest: refreshDerived: rewrites the Cursor project rules of recorded projects when the tool set changes; skips missing dirs; dry-run writes nothing
ok 139 - refreshDerived: rewrites the Cursor project rules of recorded projects when the tool set changes; skips missing dirs; dry-run writes nothing
  ---
  duration_ms: 204.1142
  type: 'test'
  ...
# Subtest: markitdown: installs through uv with the PDF/Office extras, puts uv's bin dir on PATH, records ownership
ok 140 - markitdown: installs through uv with the PDF/Office extras, puts uv's bin dir on PATH, records ownership
  ---
  duration_ms: 86.9366
  type: 'test'
  ...
# Subtest: markitdown: a failed uv install is an error; one the user made stays theirs; a hand-finished failed run is adopted
ok 141 - markitdown: a failed uv install is an error; one the user made stays theirs; a hand-finished failed run is adopted
  ---
  duration_ms: 263.0911
  type: 'test'
  ...
# Subtest: markitdown: uninstall keeps the tool without --tools; with --tools removes it only if askai installed it (or --force), and undoes PATH
ok 142 - markitdown: uninstall keeps the tool without --tools; with --tools removes it only if askai installed it (or --force), and undoes PATH
  ---
  duration_ms: 314.1884
  type: 'test'
  ...
# Subtest: markitdown and serena share uv's bin dir: the PATH entry is handed over, then removed with the last tool
ok 143 - markitdown and serena share uv's bin dir: the PATH entry is handed over, then removed with the last tool
  ---
  duration_ms: 151.2931
  type: 'test'
  ...
# Subtest: markitdown: update needs uv; dry-run installs nothing
ok 144 - markitdown: update needs uv; dry-run installs nothing
  ---
  duration_ms: 233.5111
  type: 'test'
  ...
# Subtest: ccusage: installs the pinned npm version, records ownership, and needs npm and a PATH that sees it
ok 145 - ccusage: installs the pinned npm version, records ownership, and needs npm and a PATH that sees it
  ---
  duration_ms: 308.9258
  type: 'test'
  ...
# Subtest: ccusage: a copy the user already had is not askai's; uninstall --tools removes only askai's (or --force)
ok 146 - ccusage: a copy the user already had is not askai's; uninstall --tools removes only askai's (or --force)
  ---
  duration_ms: 501.6937
  type: 'test'
  ...
# Subtest: ccusage: update moves to the latest release and needs npm
ok 147 - ccusage: update moves to the latest release and needs npm
  ---
  duration_ms: 167.9187
  type: 'test'
  ...
# Subtest: install --dry-run --target both --profile full lists the Cursor and opt-in tools and writes nothing
ok 148 - install --dry-run --target both --profile full lists the Cursor and opt-in tools and writes nothing
  ---
  duration_ms: 7860.7549
  type: 'test'
  ...
# Subtest: install --dry-run --target cursor: only Cursor components, no Claude-only ones
ok 149 - install --dry-run --target cursor: only Cursor components, no Claude-only ones
  ---
  duration_ms: 3299.7111
  type: 'test'
  ...
# Subtest: install --target cursor without a Cursor directory in a sandbox is an error, not a silent no-op
ok 150 - install --target cursor without a Cursor directory in a sandbox is an error, not a silent no-op
  ---
  duration_ms: 207.7381
  type: 'test'
  ...
# Subtest: full uninstall removes the Cursor rule files `askai project` wrote and forgets the projects; the user's rules stay
ok 151 - full uninstall removes the Cursor rule files `askai project` wrote and forgets the projects; the user's rules stay
  ---
  duration_ms: 10281.7258
  type: 'test'
  ...
# Subtest: uninstall --only leaves the Cursor project rules alone
ok 152 - uninstall --only leaves the Cursor project rules alone
  ---
  duration_ms: 596.9313
  type: 'test'
  ...
# Subtest: baseline: installs keys, keeps user values, removes legacy hooks, uninstall only removes what it added
ok 153 - baseline: installs keys, keeps user values, removes legacy hooks, uninstall only removes what it added
  ---
  duration_ms: 67.9135
  type: 'test'
  ...
# Subtest: baseline: dry-run changes nothing
ok 154 - baseline: dry-run changes nothing
  ---
  duration_ms: 39.8107
  type: 'test'
  ...
# Subtest: caveman: block added once, existing CLAUDE.md preserved and backed up, removal restores the file
ok 155 - caveman: block added once, existing CLAUDE.md preserved and backed up, removal restores the file
  ---
  duration_ms: 62.3552
  type: 'test'
  ...
# Subtest: caveman: an existing terse directive is not duplicated
ok 156 - caveman: an existing terse directive is not duplicated
  ---
  duration_ms: 59.4779
  type: 'test'
  ...
# Subtest: statusline: sets when free, leaves another statusLine alone, uninstall removes only ours
ok 157 - statusline: sets when free, leaves another statusLine alone, uninstall removes only ours
  ---
  duration_ms: 110.3212
  type: 'test'
  ...
# Subtest: rtk: already installed + gain works -> only runs init, records not-installed-by-askai, hook flagged as askai-registered
ok 158 - rtk: already installed + gain works -> only runs init, records not-installed-by-askai, hook flagged as askai-registered
  ---
  duration_ms: 58.39
  type: 'test'
  ...
# Subtest: rtk: gain failing after install is reported as the wrong package
ok 159 - rtk: gain failing after install is reported as the wrong package
  ---
  duration_ms: 50.218
  type: 'test'
  ...
# Subtest: rtk: hook the user set up themselves is left alone on uninstall unless --force
ok 160 - rtk: hook the user set up themselves is left alone on uninstall unless --force
  ---
  duration_ms: 104.9252
  type: 'test'
  ...
# Subtest: context-mode: refuses old Node; skips when already enabled; installs via marketplace + plugin otherwise
ok 161 - context-mode: refuses old Node; skips when already enabled; installs via marketplace + plugin otherwise
  ---
  duration_ms: 111.4701
  type: 'test'
  ...
# Subtest: context-mode: fresh install runs marketplace add + plugin install and verifies it is enabled
ok 162 - context-mode: fresh install runs marketplace add + plugin install and verifies it is enabled
  ---
  duration_ms: 56.5725
  type: 'test'
  ...
# Subtest: context-mode: failed install surfaces an error instead of recording success
ok 163 - context-mode: failed install surfaces an error instead of recording success
  ---
  duration_ms: 45.9181
  type: 'test'
  ...
# Subtest: context-mode: a plugin the user installed is not removed without --force
ok 164 - context-mode: a plugin the user installed is not removed without --force
  ---
  duration_ms: 105.279
  type: 'test'
  ...
# Subtest: opt-in components: caveman-plugin, markitdown, ccusage and rules; the Cursor mirrors are not opt-in
ok 165 - opt-in components: caveman-plugin, markitdown, ccusage and rules; the Cursor mirrors are not opt-in
  ---
  duration_ms: 0.2071
  type: 'test'
  ...
# Subtest: serena: registers the MCP server at user scope with the dashboard off; uninstall only removes it when askai added it
ok 166 - serena: registers the MCP server at user scope with the dashboard off; uninstall only removes it when askai added it
  ---
  duration_ms: 110.2571
  type: 'test'
  ...
# Subtest: serena: a dangling uv python minor-version link is removed before install; the real interpreter dir is kept
ok 167 - serena: a dangling uv python minor-version link is removed before install; the real interpreter dir is kept
  ---
  duration_ms: 55.0932
  type: 'test'
  ...
# Subtest: serena: a valid link is left alone when the install works
ok 168 - serena: a valid link is left alone when the install works
  ---
  duration_ms: 88.7519
  type: 'test'
  ...
# Subtest: serena: uv naming the missing-target error triggers a link repair and one more attempt; the target dir survives
ok 169 - serena: uv naming the missing-target error triggers a link repair and one more attempt; the target dir survives
  ---
  duration_ms: 63.4401
  type: 'test'
  ...
# Subtest: serena: an unrelated uv failure throws after one captured re-run and touches no links
ok 170 - serena: an unrelated uv failure throws after one captured re-run and touches no links
  ---
  duration_ms: 68.0732
  type: 'test'
  ...
# Subtest: serena: a link error that names a path outside uv's python dir is ignored
ok 171 - serena: a link error that names a path outside uv's python dir is ignored
  ---
  duration_ms: 75.8625
  type: 'test'
  ...
# Subtest: serena: ownership is recorded as soon as uv installs it, so uninstall --tools works even if the MCP step then fails
ok 172 - serena: ownership is recorded as soon as uv installs it, so uninstall --tools works even if the MCP step then fails
  ---
  duration_ms: 135.1651
  type: 'test'
  ...
# Subtest: serena: a tool finished by hand after an askai run failed at the uv step is adopted; uninstall --tools removes it
ok 173 - serena: a tool finished by hand after an askai run failed at the uv step is adopted; uninstall --tools removes it
  ---
  duration_ms: 111.4076
  type: 'test'
  ...
# Subtest: serena: a tool the user installed themselves stays theirs; only --force removes it
ok 174 - serena: a tool the user installed themselves stays theirs; only --force removes it
  ---
  duration_ms: 251.4597
  type: 'test'
  ...
# Subtest: serena: adds the uv bin dir to the user PATH, records it only when askai changed it, and undoes it with --tools
ok 175 - serena: adds the uv bin dir to the user PATH, records it only when askai changed it, and undoes it with --tools
  ---
  duration_ms: 287.1058
  type: 'test'
  ...
# Subtest: serena: a PATH edit that errors only warns; the install still completes
ok 176 - serena: a PATH edit that errors only warns; the install still completes
  ---
  duration_ms: 69.0035
  type: 'test'
  ...
# Subtest: serena: dry-run plans the stale link removal and changes nothing
ok 177 - serena: dry-run plans the stale link removal and changes nothing
  ---
  duration_ms: 81.653
  type: 'test'
  ...
# Subtest: claude: present CLI is detected and never reinstalled; missing CLI needs winget
ok 178 - claude: present CLI is detected and never reinstalled; missing CLI needs winget
  ---
  duration_ms: 144.0036
  type: 'test'
  ...
# Subtest: nodeOk compares against 22.5
ok 179 - nodeOk compares against 22.5
  ---
  duration_ms: 0.1434
  type: 'test'
  ...
# Subtest: tables preserve long evidence and align continuation columns within terminal width
ok 180 - tables preserve long evidence and align continuation columns within terminal width
  ---
  duration_ms: 1.3402
  type: 'test'
  ...
# Subtest: infra does not claim a desktop exists from a configuration path
ok 181 - infra does not claim a desktop exists from a configuration path
  ---
  duration_ms: 4.1534
  type: 'test'
  ...
# Subtest: Cursor infra requirements do not borrow Claude rules or Claude-only recommendations
ok 182 - Cursor infra requirements do not borrow Claude rules or Claude-only recommendations
  ---
  duration_ms: 48.4598
  type: 'test'
  ...
# Subtest: status adapts environment columns to a narrow container terminal
ok 183 - status adapts environment columns to a narrow container terminal
  ---
  duration_ms: 280.934
  type: 'test'
  ...
# Subtest: blank and invalid measurements never create fake observations
ok 184 - blank and invalid measurements never create fake observations
  ---
  duration_ms: 86.5329
  type: 'test'
  ...
# Subtest: self-test includes weigh input and quotes shell expressions with expected failure exits
ok 185 - self-test includes weigh input and quotes shell expressions with expected failure exits
  ---
  duration_ms: 364.8156
  type: 'test'
  ...
# Subtest: check --fix --dry-run does not create a project pack
ok 186 - check --fix --dry-run does not create a project pack
  ---
  duration_ms: 55.8294
  type: 'test'
  ...
# Subtest: audit groups findings and labels cross-tool candidate estimates without truncation
ok 187 - audit groups findings and labels cross-tool candidate estimates without truncation
  ---
  duration_ms: 53.3756
  type: 'test'
  ...
# Subtest: hosts: explicit targets
ok 188 - hosts: explicit targets
  ---
  duration_ms: 1.2626
  type: 'test'
  ...
# Subtest: hosts: auto is Claude, plus Cursor when its directory exists, the cursor command is on PATH, or --cursor-home was given
ok 189 - hosts: auto is Claude, plus Cursor when its directory exists, the cursor command is on PATH, or --cursor-home was given
  ---
  duration_ms: 1.0964
  type: 'test'
  ...
# Subtest: hosts: cursor or both in a sandbox without --cursor-home is an error that says what to pass
ok 190 - hosts: cursor or both in a sandbox without --cursor-home is an error that says what to pass
  ---
  duration_ms: 0.4898
  type: 'test'
  ...
# Subtest: hosts: buildCtx keeps the real ~/.cursor out of a sandboxed run
ok 191 - hosts: buildCtx keeps the real ~/.cursor out of a sandboxed run
  ---
  duration_ms: 110.6305
  type: 'test'
  ...
# Subtest: mcp: a missing file has no servers; addMcp creates the file and the directory
ok 192 - mcp: a missing file has no servers; addMcp creates the file and the directory
  ---
  duration_ms: 39.7258
  type: 'test'
  ...
# Subtest: mcp: addMcp never replaces an entry that exists and keeps every other key
ok 193 - mcp: addMcp never replaces an entry that exists and keeps every other key
  ---
  duration_ms: 62.4208
  type: 'test'
  ...
# Subtest: mcp: an unchanged file is not rewritten or backed up
ok 194 - mcp: an unchanged file is not rewritten or backed up
  ---
  duration_ms: 48.6135
  type: 'test'
  ...
# Subtest: mcp: a change is backed up first
ok 195 - mcp: a change is backed up first
  ---
  duration_ms: 59.962
  type: 'test'
  ...
# Subtest: mcp: "mcpServers" that is not an object, or a file that is not JSON, is refused and left as it was
ok 196 - mcp: "mcpServers" that is not an object, or a file that is not JSON, is refused and left as it was
  ---
  duration_ms: 46.5328
  type: 'test'
  ...
# Subtest: mcp: removeMcp removes only the named entry and says whether it did
ok 197 - mcp: removeMcp removes only the named entry and says whether it did
  ---
  duration_ms: 55.3561
  type: 'test'
  ...
# Subtest: mcp: dry-run plans the change and writes nothing
ok 198 - mcp: dry-run plans the change and writes nothing
  ---
  duration_ms: 57.1729
  type: 'test'
  ...
# Subtest: hookCommands: reads flat entries and nested { hooks: [...] } entries, ignores everything else
ok 199 - hookCommands: reads flat entries and nested { hooks: [...] } entries, ignores everything else
  ---
  duration_ms: 0.2467
  type: 'test'
  ...
# Subtest: rtkHooked: true only when a hook command runs rtk; false with no file or no Cursor home
ok 200 - rtkHooked: true only when a hook command runs rtk; false with no file or no Cursor home
  ---
  duration_ms: 55.1717
  type: 'test'
  ...
# Subtest: removeRtkHooks: drops only rtk entries, counts them, drops event arrays that end up empty
ok 201 - removeRtkHooks: drops only rtk entries, counts them, drops event arrays that end up empty
  ---
  duration_ms: 0.3715
  type: 'test'
  ...
# Subtest: projectFiles: an always-applied tokens file plus one file per rule kind of the profile
ok 202 - projectFiles: an always-applied tokens file plus one file per rule kind of the profile
  ---
  duration_ms: 0.6461
  type: 'test'
  ...
# Subtest: projectFiles: no Claude-only text, tool lines only for the tools present, terse section follows the level
ok 203 - projectFiles: no Claude-only text, tool lines only for the tools present, terse section follows the level
  ---
  duration_ms: 0.286
  type: 'test'
  ...
# Subtest: writeProject: writes, then reports unchanged; overwrites a marked file that was edited
ok 204 - writeProject: writes, then reports unchanged; overwrites a marked file that was edited
  ---
  duration_ms: 58.4544
  type: 'test'
  ...
# Subtest: writeProject: a file without the marker is skipped, --force replaces it
ok 205 - writeProject: a file without the marker is skipped, --force replaces it
  ---
  duration_ms: 55.7268
  type: 'test'
  ...
# Subtest: writeProject: a narrower set removes marked askai files it no longer wants and nothing else
ok 206 - writeProject: a narrower set removes marked askai files it no longer wants and nothing else
  ---
  duration_ms: 65.6178
  type: 'test'
  ...
# Subtest: writeProject: dry-run plans and writes nothing
ok 207 - writeProject: dry-run plans and writes nothing
  ---
  duration_ms: 56.8698
  type: 'test'
  ...
# Subtest: removeProject: removes the marked askai files only; a project with none is a no-op
ok 208 - removeProject: removes the marked askai files only; a project with none is a no-op
  ---
  duration_ms: 55.3962
  type: 'test'
  ...
# Subtest: cursorCommandText keeps a description and drops Claude-only frontmatter
ok 209 - cursorCommandText keeps a description and drops Claude-only frontmatter
  ---
  duration_ms: 0.259
  type: 'test'
  ...
# Subtest: scopeGraphifyRule turns an always-on graphify rule off
ok 210 - scopeGraphifyRule turns an always-on graphify rule off
  ---
  duration_ms: 1.5147
  type: 'test'
  ...
# Subtest: removeProject: dry-run leaves the files
ok 211 - removeProject: dry-run leaves the files
  ---
  duration_ms: 106.8323
  type: 'test'
  ...
# Subtest: claude resume quotes the documented cache rules and the model-switch penalty
ok 212 - claude resume quotes the documented cache rules and the model-switch penalty
  ---
  duration_ms: 0.6988
  type: 'test'
  ...
# Subtest: a non-claude resume makes no cache claim
ok 213 - a non-claude resume makes no cache claim
  ---
  duration_ms: 0.1658
  type: 'test'
  ...
# Subtest: status hides token-kit, handoff and prompt-hooks on a fresh install
ok 214 - status hides token-kit, handoff and prompt-hooks on a fresh install
  ---
  duration_ms: 276.0895
  type: 'test'
  ...
# Subtest: a missing Claude Code install is one hint and not a question
ok 215 - a missing Claude Code install is one hint and not a question
  ---
  duration_ms: 54.0118
  type: 'test'
  ...
# Subtest: plugins info serena states the C/C++ compile_commands rules
ok 216 - plugins info serena states the C/C++ compile_commands rules
  ---
  duration_ms: 0.4564
  type: 'test'
  ...
# Subtest: convert scan --ignore-originals writes .cursorignore and a plain scan does not
ok 217 - convert scan --ignore-originals writes .cursorignore and a plain scan does not
  ---
  duration_ms: 2.8464
  type: 'test'
  ...
# Subtest: bootstrap prints the optional askai home mount
ok 218 - bootstrap prints the optional askai home mount
  ---
  duration_ms: 1.7444
  type: 'test'
  ...
# Subtest: model and effort findings carry an estimate and evidence
ok 219 - model and effort findings carry an estimate and evidence
  ---
  duration_ms: 73.6632
  type: 'test'
  ...
# Subtest: guide with no topic is one moment and at most 8 lines
ok 220 - guide with no topic is one moment and at most 8 lines
  ---
  duration_ms: 152.7823
  type: 'test'
  ...
# Subtest: savings --import-cursor sums tokens and rejects an unknown layout
ok 221 - savings --import-cursor sums tokens and rejects an unknown layout
  ---
  duration_ms: 364.7515
  type: 'test'
  ...
# Subtest: go names the model-switch penalty for Claude Code
ok 222 - go names the model-switch penalty for Claude Code
  ---
  duration_ms: 78.0343
  type: 'test'
  ...
# Subtest: the default help banner stays within 30 lines
ok 223 - the default help banner stays within 30 lines
  ---
  duration_ms: 37151.0926
  type: 'test'
  ...
# Subtest: hide-local writes exclude and does not touch a tracked .gitignore
ok 224 - hide-local writes exclude and does not touch a tracked .gitignore
  ---
  duration_ms: 538.284
  type: 'test'
  ...
# Subtest: a handoff draft with TODO(you) is not safe to clear
ok 225 - a handoff draft with TODO(you) is not safe to clear
  ---
  duration_ms: 2.1977
  type: 'test'
  ...
# Subtest: the Node 20 line is once per day, skipped for json, and kept for check --env
ok 226 - the Node 20 line is once per day, skipped for json, and kept for check --env
  ---
  duration_ms: 0.7672
  type: 'test'
  ...
# Subtest: say hi is a chore and check does not repeat the fix
ok 227 - say hi is a chore and check does not repeat the fix
  ---
  duration_ms: 293.6509
  type: 'test'
  ...
# Subtest: map excludes ThirdParty and does not tell you to read the graph report whole
ok 228 - map excludes ThirdParty and does not tell you to read the graph report whole
  ---
  duration_ms: 589.663
  type: 'test'
  ...
# Subtest: help shows seven categories and keeps the command group metadata
ok 229 - help shows seven categories and keeps the command group metadata
  ---
  duration_ms: 0.9146
  type: 'test'
  ...
# Subtest: next ranks only findings that check already shows, and check has no peak-hours row
ok 230 - next ranks only findings that check already shows, and check has no peak-hours row
  ---
  duration_ms: 39.0555
  type: 'test'
  ...
# Subtest: askai test flags a command that is over its line budget
ok 231 - askai test flags a command that is over its line budget
  ---
  duration_ms: 1.2131
  type: 'test'
  ...
# Subtest: chat prints the standing instruction once and default tips stay short
ok 232 - chat prints the standing instruction once and default tips stay short
  ---
  duration_ms: 0.7539
  type: 'test'
  ...
# Subtest: profiles lists four primary names and the shell is never unknown
ok 233 - profiles lists four primary names and the shell is never unknown
  ---
  duration_ms: 259.8595
  type: 'test'
  ...
# Subtest: untracked counts name entries and files, and session compact keeps structured events
ok 234 - untracked counts name entries and files, and session compact keeps structured events
  ---
  duration_ms: 399.9389
  type: 'test'
  ...
# Subtest: a stale agent file is agents.drift and plugins use the short columns
ok 235 - a stale agent file is agents.drift and plugins use the short columns
  ---
  duration_ms: 40.7656
  type: 'test'
  ...
# Subtest: the scan cache is reused and headroom is limited to 3 seconds
ok 236 - the scan cache is reused and headroom is limited to 3 seconds
  ---
  duration_ms: 700.7531
  type: 'test'
  ...
# Subtest: askai test builds a fixture and flags a repeated block
ok 237 - askai test builds a fixture and flags a repeated block
  ---
  duration_ms: 321.3221
  type: 'test'
  ...
# Subtest: run -- ends options and the child exit code is kept
ok 238 - run -- ends options and the child exit code is kept
  ---
  duration_ms: 394.6679
  type: 'test'
  ...
# Subtest: hosts and help stay inside the flag budget
ok 239 - hosts and help stay inside the flag budget
  ---
  duration_ms: 1.417
  type: 'test'
  ...
# Subtest: handoff sentence completes the note and clear is safe
ok 240 - handoff sentence completes the note and clear is safe
  ---
  duration_ms: 8021.1217
  type: 'test'
  ...
# Subtest: session init writes exclude and does not create .gitignore
ok 241 - session init writes exclude and does not create .gitignore
  ---
  duration_ms: 164.31
  type: 'test'
  ...
# Subtest: plugin verdicts follow the evidence and RTK is not add
ok 242 - plugin verdicts follow the evidence and RTK is not add
  ---
  duration_ms: 0.4557
  type: 'test'
  ...
# Subtest: cheat sheet is the working loop and matches the registry
ok 243 - cheat sheet is the working loop and matches the registry
  ---
  duration_ms: 361.0019
  type: 'test'
  ...
# Subtest: a prompt inside askai cli consumes one input line
ok 244 - a prompt inside askai cli consumes one input line
  ---
  duration_ms: 20176.566
  type: 'test'
  ...
# Subtest: detect scans the folder again after a file changes
ok 245 - detect scans the folder again after a file changes
  ---
  duration_ms: 1009.5223
  type: 'test'
  ...
# Subtest: next stays within 15 lines
ok 246 - next stays within 15 lines
  ---
  duration_ms: 40.0127
  type: 'test'
  ...
# Subtest: handoff writes ticket and TODO fields
ok 247 - handoff writes ticket and TODO fields
  ---
  duration_ms: 671.3431
  type: 'test'
  ...
# Subtest: weigh labels an estimate and flags a large file
ok 248 - weigh labels an estimate and flags a large file
  ---
  duration_ms: 1.5751
  type: 'test'
  ...
# Subtest: run keeps a risky command until --yes
ok 249 - run keeps a risky command until --yes
  ---
  duration_ms: 311.6698
  type: 'test'
  ...
# Subtest: errors pulls a failing line with context
ok 250 - errors pulls a failing line with context
  ---
  duration_ms: 1.3048
  type: 'test'
  ...
# Subtest: route picks chore for a rename
ok 251 - route picks chore for a rename
  ---
  duration_ms: 277.2913
  type: 'test'
  ...
# Subtest: prompt --kind commit names the log style
ok 252 - prompt --kind commit names the log style
  ---
  duration_ms: 169.4307
  type: 'test'
  ...
# Subtest: status names a recorded project profile
ok 253 - status names a recorded project profile
  ---
  duration_ms: 416.7634
  type: 'test'
  ...
# Subtest: bootstrap writes the devcontainer script once
ok 254 - bootstrap writes the devcontainer script once
  ---
  duration_ms: 1.8083
  type: 'test'
  ...
# Subtest: convert scan lists an office file
ok 255 - convert scan lists an office file
  ---
  duration_ms: 1.4391
  type: 'test'
  ...
# Subtest: go without a host uses Claude Code and the chore tier for a rename
ok 256 - go without a host uses Claude Code and the chore tier for a rename
  ---
  duration_ms: 73.0187
  type: 'test'
  ...
# Subtest: go preflight stays within 6 lines before a paste note
ok 257 - go preflight stays within 6 lines before a paste note
  ---
  duration_ms: 113.1557
  type: 'test'
  ...
# Subtest: a firmware tree asks for compile_commands.json
ok 258 - a firmware tree asks for compile_commands.json
  ---
  duration_ms: 95.1258
  type: 'test'
  ...
# Subtest: askai next and askai weigh run from the CLI
ok 259 - askai next and askai weigh run from the CLI
  ---
  duration_ms: 393.5933
  type: 'test'
  ...
# Subtest: every public command has structured forms using recognized CLI options
ok 260 - every public command has structured forms using recognized CLI options
  ---
  duration_ms: 2.1929
  type: 'test'
  ...
# Subtest: forms identify mandatory fields and options before invoking a process
ok 261 - forms identify mandatory fields and options before invoking a process
  ---
  duration_ms: 6.0411
  type: 'test'
  ...
# Subtest: typed options, branches and paths reach the CLI without shell quoting
ok 262 - typed options, branches and paths reach the CLI without shell quoting
  ---
  duration_ms: 2.1924
  type: 'test'
  ...
# Subtest: result display preserves paragraphs, pretty prints JSON and previews saved Markdown
ok 263 - result display preserves paragraphs, pretty prints JSON and previews saved Markdown
  ---
  duration_ms: 4.0335
  type: 'test'
  ...
# Subtest: heading title case preserves commands, paths, inline code and data
ok 264 - heading title case preserves commands, paths, inline code and data
  ---
  duration_ms: 0.2597
  type: 'test'
  ...
# Subtest: GUI help uses the complete command help and preserves its command syntax
ok 265 - GUI help uses the complete command help and preserves its command syntax
  ---
  duration_ms: 220.5255
  type: 'test'
  ...
# Subtest: desktop command catalog covers every public command and routes help without launching a window
ok 266 - desktop command catalog covers every public command and routes help without launching a window
  ---
  duration_ms: 331.0565
  type: 'test'
  ...
# Subtest: desktop output paths preserve existing files, reject deceptive URLs and normalize names
ok 267 - desktop output paths preserve existing files, reject deceptive URLs and normalize names
  ---
  duration_ms: 3.0354
  type: 'test'
  ...
# Subtest: desktop request uses the selected project and rejects unknown commands or missing files
ok 268 - desktop request uses the selected project and rejects unknown commands or missing files
  ---
  duration_ms: 191.3277
  type: 'test'
  ...
# Subtest: desktop process capture enforces deadlines and treats shell text as data
ok 269 - desktop process capture enforces deadlines and treats shell text as data
  ---
  duration_ms: 649.3688
  type: 'test'
  ...
# Subtest: desktop setup respects dry runs and isolated configuration homes
ok 270 - desktop setup respects dry runs and isolated configuration homes
  ---
  duration_ms: 38.9414
  type: 'test'
  ...
# Subtest: Windows desktop PowerShell sources parse without errors
ok 271 - Windows desktop PowerShell sources parse without errors
  ---
  duration_ms: 460.2345
  type: 'test'
  ...
# Subtest: Linux GUI installs only in graphical sessions outside containers
ok 272 - Linux GUI installs only in graphical sessions outside containers
  ---
  duration_ms: 0.94
  type: 'test'
  ...
# Subtest: Linux desktop launchers quote paths and preserve unrelated files
ok 273 - Linux desktop launchers quote paths and preserve unrelated files
  ---
  duration_ms: 5.4127
  type: 'test'
  ...
# Subtest: native Windows shortcut installation is repeatable and removal preserves unrelated files
ok 274 - native Windows shortcut installation is repeatable and removal preserves unrelated files
  ---
  duration_ms: 610.6698
  type: 'test'
  ...
# Subtest: help lists seven categories with current command counts
ok 275 - help lists seven categories with current command counts
  ---
  duration_ms: 129.9452
  type: 'test'
  ...
# Subtest: category help has one short description per command and supports aliases
ok 276 - category help has one short description per command and supports aliases
  ---
  duration_ms: 262.9975
  type: 'test'
  ...
# Subtest: every explicit category name and alias resolves, including system
ok 277 - every explicit category name and alias resolves, including system
  ---
  duration_ms: 855.9111
  type: 'test'
  ...
# Subtest: command help includes detailed options and disambiguates category names
ok 278 - command help includes detailed options and disambiguates category names
  ---
  duration_ms: 769.0937
  type: 'test'
  ...
# Subtest: source cache notices another edit to an already-dirty nested file
ok 279 - source cache notices another edit to an already-dirty nested file
  ---
  duration_ms: 914.2125
  type: 'test'
  ...
# Subtest: runtime stamps distinguish same-version copies, tampering and unknown revisions
ok 280 - runtime stamps distinguish same-version copies, tampering and unknown revisions
  ---
  duration_ms: 752.7471
  type: 'test'
  ...
# Subtest: orphaned Headroom is detected and repaired with an explicitly selected Python
ok 281 - orphaned Headroom is detected and repaired with an explicitly selected Python
  ---
  duration_ms: 44.6152
  type: 'test'
  ...
# Subtest: MCP telemetry counts structured calls, bounds scans, deduplicates exports and drops secrets
ok 282 - MCP telemetry counts structured calls, bounds scans, deduplicates exports and drops secrets
  ---
  duration_ms: 128.6122
  type: 'test'
  ...
# Subtest: graph query bounds process lifetime and never rebuilds a missing graph
ok 283 - graph query bounds process lifetime and never rebuilds a missing graph
  ---
  duration_ms: 1546.3691
  type: 'test'
  ...
# Subtest: quota plans require acceptance and exclude unpaired, cross-window or failed workloads
ok 284 - quota plans require acceptance and exclude unpaired, cross-window or failed workloads
  ---
  duration_ms: 526.6741
  type: 'test'
  ...
# Subtest: a registry-only modern folder does not replace legacy installation state
ok 285 - a registry-only modern folder does not replace legacy installation state
  ---
  duration_ms: 3.5304
  type: 'test'
  ...
# Subtest: updating modern AskAI refreshes the app reached through an old PATH shim
ok 286 - updating modern AskAI refreshes the app reached through an old PATH shim
  ---
  duration_ms: 814.4646
  type: 'test'
  ...
# Subtest: legacy compatibility sync skips sandboxes and unrelated applications
ok 287 - legacy compatibility sync skips sandboxes and unrelated applications
  ---
  duration_ms: 3.3551
  type: 'test'
  ...
# Subtest: every ask topic is rendered from knowledge/*.yaml and the answer is unchanged
ok 288 - every ask topic is rendered from knowledge/*.yaml and the answer is unchanged
  ---
  duration_ms: 1.9942
  type: 'test'
  ...
# Subtest: ask compact is rendered from knowledge/compact.yaml
ok 289 - ask compact is rendered from knowledge/compact.yaml
  ---
  duration_ms: 1.4742
  type: 'test'
  ...
# Subtest: askai ask compact prints the same answer
ok 290 - askai ask compact prints the same answer
  ---
  duration_ms: 120.4571
  type: 'test'
  ...
# Subtest: unknown command suggests a close name and does not print the banner
ok 291 - unknown command suggests a close name and does not print the banner
  ---
  duration_ms: 241.476
  type: 'test'
  ...
# Subtest: the help banner keeps the host list in one sentence
ok 292 - the help banner keeps the host list in one sentence
  ---
  duration_ms: 140.4327
  type: 'test'
  ...
# Subtest: a failing plugin report is one line and the vendor text stays in the log
ok 293 - a failing plugin report is one line and the vendor text stays in the log
  ---
  duration_ms: 95.3017
  type: 'test'
  ...
# Subtest: a linux container does not open the architecture diagram
ok 294 - a linux container does not open the architecture diagram
  ---
  duration_ms: 0.1508
  type: 'test'
  ...
# Subtest: ledger events are whole records and a template handoff is one line
ok 295 - ledger events are whole records and a template handoff is one line
  ---
  duration_ms: 825.4562
  type: 'test'
  ...
# Subtest: ask with no topic lists groups, and a topic prints one answer
ok 296 - ask with no topic lists groups, and a topic prints one answer
  ---
  duration_ms: 213.7835
  type: 'test'
  ...
# Subtest: the short banner names seven categories and no flags
ok 297 - the short banner names seven categories and no flags
  ---
  duration_ms: 38341.514
  type: 'test'
  ...
# Subtest: a host that is not installed adds no warnings
ok 298 - a host that is not installed adds no warnings
  ---
  duration_ms: 71.0185
  type: 'test'
  ...
# Subtest: deletion-only review stays current, a content change is stale
ok 299 - deletion-only review stays current, a content change is stale
  ---
  duration_ms: 1090.3952
  type: 'test'
  ...
# Subtest: init prints changes only, and habits are not open to-dos
ok 300 - init prints changes only, and habits are not open to-dos
  ---
  duration_ms: 702.4138
  type: 'test'
  ...
# Subtest: statusline on a terminal explains itself
ok 301 - statusline on a terminal explains itself
  ---
  duration_ms: 2.9007
  type: 'test'
  ...
# Subtest: check always names four hosts, including passing and unchecked hosts
ok 302 - check always names four hosts, including passing and unchecked hosts
  ---
  duration_ms: 59.9091
  type: 'test'
  ...
# Subtest: check collects findings once and renders that list
ok 303 - check collects findings once and renders that list
  ---
  duration_ms: 54.3172
  type: 'test'
  ...
# Subtest: a fresh folder is scanned again after forget, and warns alone exit 0
ok 304 - a fresh folder is scanned again after forget, and warns alone exit 0
  ---
  duration_ms: 52.0852
  type: 'test'
  ...
# Subtest: doctor renders the memoized findings view and rereads when settings change
ok 305 - doctor renders the memoized findings view and rereads when settings change
  ---
  duration_ms: 49.3312
  type: 'test'
  ...
# Subtest: audit cost rows are the cost findings, collected once
ok 306 - audit cost rows are the cost findings, collected once
  ---
  duration_ms: 54.5335
  type: 'test'
  ...
# askai scaffold   C:\\Users\\aalok\\AppData\\Local\\Temp\\askai-test-8NQmFj
#   created         AGENTS.md
#   created         CLAUDE.md
#   created         docs\\ai\\PROJECT_PROFILE.md
#   created         docs\\ai\\HANDOFF_PROMPTS.md
#   created         .cursorignore
#   create C:\\Users\\aalok\\AppData\\Local\\Temp\\askai-test-8NQmFj\\.ai-work\\SESSION_LEDGER.md
#   create C:\\Users\\aalok\\AppData\\Local\\Temp\\askai-test-8NQmFj\\.ai-work\\HANDOFF.md
#   create C:\\Users\\aalok\\AppData\\Local\\Temp\\askai-test-8NQmFj\\.ai-work\\measurements.csv
#   noted           firmware runs in docs/ai/PROJECT_PROFILE.md
# Next: fill docs/ai/PROJECT_PROFILE.md with commands you have run yourself, and keep AGENTS.md short (an index, not a manual).
# Subtest: resume reads expires_at from the latest status-line snapshot
ok 307 - resume reads expires_at from the latest status-line snapshot
  ---
  duration_ms: 378.5839
  type: 'test'
  ...
# Subtest: usage cache prints expires_at when a snapshot has it
ok 308 - usage cache prints expires_at when a snapshot has it
  ---
  duration_ms: 37.2526
  type: 'test'
  ...
# Subtest: ask cache names the legacy env vars and does not recommend them
ok 309 - ask cache names the legacy env vars and does not recommend them
  ---
  duration_ms: 118.2175
  type: 'test'
  ...
# Subtest: a recorded legacy install shows token-kit, and a fresh one does not
ok 310 - a recorded legacy install shows token-kit, and a fresh one does not
  ---
  duration_ms: 215.1575
  type: 'test'
  ...
# Subtest: a Zephyr tree with no docs source says so
ok 311 - a Zephyr tree with no docs source says so
  ---
  duration_ms: 253.531
  type: 'test'
  ...
# Subtest: check and the validator share validateFiles
ok 312 - check and the validator share validateFiles
  ---
  duration_ms: 42.4399
  type: 'test'
  ...
# Subtest: clangd-lsp with no clangd process is lsp.clangd-inactive, and --lsp auto adds cpp only when both inputs exist
ok 313 - clangd-lsp with no clangd process is lsp.clangd-inactive, and --lsp auto adds cpp only when both inputs exist
  ---
  duration_ms: 5950.261
  type: 'test'
  ...
# Subtest: profiles migrate renames max and keeps the tool list
ok 314 - profiles migrate renames max and keeps the tool list
  ---
  duration_ms: 203.2382
  type: 'test'
  ...
# Subtest: stop never selects the current process, tmux, sshd, or the Cursor server
ok 315 - stop never selects the current process, tmux, sshd, or the Cursor server
  ---
  duration_ms: 1.1695
  type: 'test'
  ...
# Subtest: snapshot only reads git diff and leaves the branch alone
ok 316 - snapshot only reads git diff and leaves the branch alone
  ---
  duration_ms: 613.6917
  type: 'test'
  ...
# Subtest: hide-local undo works when .git is a file
ok 317 - hide-local undo works when .git is a file
  ---
  duration_ms: 343.0916
  type: 'test'
  ...
# Subtest: a successful run offers run --save, and --save records it
ok 318 - a successful run offers run --save, and --save records it
  ---
  duration_ms: 430.9935
  type: 'test'
  ...
# Subtest: setup without a TTY continues, and --dry-run still writes nothing
ok 319 - setup without a TTY continues, and --dry-run still writes nothing
  ---
  duration_ms: 610.2508
  type: 'test'
  ...
# Subtest: line budgets for next, check, status, usage, break and resume
ok 320 - line budgets for next, check, status, usage, break and resume
  ---
  duration_ms: 682.4847
  type: 'test'
  ...
# Subtest: the same sentence is not printed by both guide and tips
ok 321 - the same sentence is not printed by both guide and tips
  ---
  duration_ms: 0.8232
  type: 'test'
  ...
# Subtest: retired doctor points to check without printing a duplicate audit
ok 322 - retired doctor points to check without printing a duplicate audit
  ---
  duration_ms: 112.7252
  type: 'test'
  ...
# Subtest: home flags stay accepted and stay out of rendered help
ok 323 - home flags stay accepted and stay out of rendered help
  ---
  duration_ms: 47856.3988
  type: 'test'
  ...
# Subtest: opus waits for two sonnet failures and a chore stays on haiku
ok 324 - opus waits for two sonnet failures and a chore stays on haiku
  ---
  duration_ms: 420.6907
  type: 'test'
  ...
# Subtest: assert-skips prints a skip reason and rejects a silent skip
ok 325 - assert-skips prints a skip reason and rejects a silent skip
  ---
  duration_ms: 97.9928
  type: 'test'
  ...
# Subtest: the model ladder is data and starts at Haiku
ok 326 - the model ladder is data and starts at Haiku
  ---
  duration_ms: 1.4754
  type: 'test'
  ...
# Subtest: install --add puts a component on the lean default
ok 327 - install --add puts a component on the lean default
  ---
  duration_ms: 0.5054
  type: 'test'
  ...
# Subtest: a container home is the ephemeral-home finding
ok 328 - a container home is the ephemeral-home finding
  ---
  duration_ms: 52.1889
  type: 'test'
  ...
# Subtest: askai install --list prints component ids and writes nothing
ok 329 - askai install --list prints component ids and writes nothing
  ---
  duration_ms: 180.8154
  type: 'test'
  ...
# Subtest: hide-local offers ignores for a markdown and docx pair
ok 330 - hide-local offers ignores for a markdown and docx pair
  ---
  duration_ms: 189.8048
  type: 'test'
  ...
# (node:27928) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
# (Use `node --trace-deprecation ...` to show where the warning was created)
# Subtest: W1 spawnHost runs a Windows .cmd with shell so Node does not throw EINVAL
ok 331 - W1 spawnHost runs a Windows .cmd with shell so Node does not throw EINVAL
  ---
  duration_ms: 1.1752
  type: 'test'
  ...
# Subtest: W1 a fake .cmd host runs and receives its argument
ok 332 - W1 a fake .cmd host runs and receives its argument
  ---
  duration_ms: 104.413
  type: 'test'
  ...
# Subtest: W2 findProcesses reads tasklist, then Get-CimInstance, then /proc
ok 333 - W2 findProcesses reads tasklist, then Get-CimInstance, then /proc
  ---
  duration_ms: 1.8645
  type: 'test'
  ...
# Subtest: W3 clipboard uses clip, then a file when nothing else works
ok 334 - W3 clipboard uses clip, then a file when nothing else works
  ---
  duration_ms: 1.1367
  type: 'test'
  ...
# Subtest: W4 every shipped shell script is LF
ok 335 - W4 every shipped shell script is LF
  ---
  duration_ms: 23.6043
  type: 'test'
  ...
# Subtest: W5 ASCII marks when the console is not UTF-8
ok 336 - W5 ASCII marks when the console is not UTF-8
  ---
  duration_ms: 0.2779
  type: 'test'
  ...
# Subtest: W6 get.ps1 stays Windows PowerShell 5.1 and names the bypass
ok 337 - W6 get.ps1 stays Windows PowerShell 5.1 and names the bypass
  ---
  duration_ms: 0.5824
  type: 'test'
  ...
# Subtest: W7 copyFile never creates a symlink
ok 338 - W7 copyFile never creates a symlink
  ---
  duration_ms: 2.4516
  type: 'test'
  ...
# Subtest: W8 a deep path still gets a 12-character name
ok 339 - W8 a deep path still gets a 12-character name
  ---
  duration_ms: 0.5244
  type: 'test'
  ...
# Subtest: W9 an EBUSY rename retries and then lands
ok 340 - W9 an EBUSY rename retries and then lands
  ---
  duration_ms: 47.154
  type: 'test'
  ...
# Subtest: W10 homeDirs uses os paths and a temp dir when HOME is unwritable
ok 341 - W10 homeDirs uses os paths and a temp dir when HOME is unwritable
  ---
  duration_ms: 1.2674
  type: 'test'
  ...
# Subtest: W11 and L2 package managers are detected, and a missing one prints the command
ok 342 - W11 and L2 package managers are detected, and a missing one prints the command
  ---
  duration_ms: 0.2176
  type: 'test'
  ...
# Subtest: L3 privilege text never waits on a password
ok 343 - L3 privilege text never waits on a password
  ---
  duration_ms: 0.0639
  type: 'test'
  ...
# Subtest: L5 headless copy uses OSC 52 before a file
ok 344 - L5 headless copy uses OSC 52 before a file
  ---
  duration_ms: 0.2003
  type: 'test'
  ...
# Subtest: C1 Continue defaults to yes when stdin is closed, and --yes does not ask
ok 345 - C1 Continue defaults to yes when stdin is closed, and --yes does not ask
  ---
  duration_ms: 0.1226
  type: 'test'
  ...
# Subtest: C2 dubious ownership prints the safe.directory line and does not throw
ok 346 - C2 dubious ownership prints the safe.directory line and does not throw
  ---
  duration_ms: 0.2308
  type: 'test'
  ...
# Subtest: C8 LANG=C is ASCII and Node 20 prints one line without throwing
ok 347 - C8 LANG=C is ASCII and Node 20 prints one line without throwing
  ---
  duration_ms: 0.1148
  type: 'test'
  ...
# Subtest: askai test header records the platform and stays inside the sandbox
ok 348 - askai test header records the platform and stays inside the sandbox
  ---
  duration_ms: 354.0598
  type: 'test'
  ...
# Subtest: check --env and version --all print the matrix without writing a home
ok 349 - check --env and version --all print the matrix without writing a home
  ---
  duration_ms: 1624.4316
  type: 'test'
  ...
# Subtest: profiles: default is coding, unknown name throws and lists the valid ones
ok 350 - profiles: default is coding, unknown name throws and lists the valid ones
  ---
  duration_ms: 1.146
  type: 'test'
  ...
# Subtest: profiles: every profile lists real components and rule kinds, and rules is in all of them
ok 351 - profiles: every profile lists real components and rule kinds, and rules is in all of them
  ---
  duration_ms: 0.2447
  type: 'test'
  ...
# Subtest: profiles: work kinds differ the way the README says
ok 352 - profiles: work kinds differ the way the README says
  ---
  duration_ms: 0.6143
  type: 'test'
  ...
# Subtest: select: a profile picks its components for install, opt-in flags add to it, --skip removes
ok 353 - select: a profile picks its components for install, opt-in flags add to it, --skip removes
  ---
  duration_ms: 0.7131
  type: 'test'
  ...
# Subtest: select: the recorded profile is used when none is asked for, and --profile wins over it
ok 354 - select: the recorded profile is used when none is asked for, and --profile wins over it
  ---
  duration_ms: 0.228
  type: 'test'
  ...
# Subtest: select: --only replaces the profile and ignores --no-statusline; unknown ids throw
ok 355 - select: --only replaces the profile and ignores --no-statusline; unknown ids throw
  ---
  duration_ms: 0.1851
  type: 'test'
  ...
# Subtest: code and experimental match coding and max; lean is the small set
ok 356 - code and experimental match coding and max; lean is the small set
  ---
  duration_ms: 0.0923
  type: 'test'
  ...
# Subtest: select: update and uninstall take every component; uninstall is in reverse order
ok 357 - select: update and uninstall take every component; uninstall is in reverse order
  ---
  duration_ms: 0.1169
  type: 'test'
  ...
# Subtest: select: Cursor twins follow the tool they mirror and only when Cursor is a target
ok 358 - select: Cursor twins follow the tool they mirror and only when Cursor is a target
  ---
  duration_ms: 0.2948
  type: 'test'
  ...
# Subtest: profiles command: lists every profile, marks the one in use and where it came from
ok 359 - profiles command: lists every profile, marks the one in use and where it came from
  ---
  duration_ms: 360.4289
  type: 'test'
  ...
# Subtest: profiles command: rejects an unknown profile with exit 1 and touches nothing
ok 360 - profiles command: rejects an unknown profile with exit 1 and touches nothing
  ---
  duration_ms: 121.7484
  type: 'test'
  ...
# Subtest: install --profile records the profile in the manifest; dry-run and --only do not
ok 361 - install --profile records the profile in the manifest; dry-run and --only do not
  ---
  duration_ms: 2006.6027
  type: 'test'
  ...
# Subtest: generic CMake, shell wrappers and Swift packages do not imply firmware or iOS
ok 362 - generic CMake, shell wrappers and Swift packages do not imply firmware or iOS
  ---
  duration_ms: 794.3927
  type: 'test'
  ...
# Subtest: language inventory is shared by project analysis, review scan and profile suggestions
ok 363 - language inventory is shared by project analysis, review scan and profile suggestions
  ---
  duration_ms: 411.6607
  type: 'test'
  ...
# Subtest: unknown language projects initialize with explicit commands and preserve owner files
ok 364 - unknown language projects initialize with explicit commands and preserve owner files
  ---
  duration_ms: 1534.2224
  type: 'test'
  ...
# Subtest: terminal root discovery supports non-JavaScript build systems without source analysis
ok 365 - terminal root discovery supports non-JavaScript build systems without source analysis
  ---
  duration_ms: 19.5141
  type: 'test'
  ...
# Subtest: review tracks non-JavaScript manifests and a generic wrapper creates no firmware todo
ok 366 - review tracks non-JavaScript manifests and a generic wrapper creates no firmware todo
  ---
  duration_ms: 940.8743
  type: 'test'
  ...
# Subtest: init fills project docs from README, manifest and entry code, and refresh preserves edits
ok 367 - init fills project docs from README, manifest and entry code, and refresh preserves edits
  ---
  duration_ms: 1197.5059
  type: 'test'
  ...
# Subtest: sparse projects leave unsupported architecture and features visibly unverified
ok 368 - sparse projects leave unsupported architecture and features visibly unverified
  ---
  duration_ms: 390.1253
  type: 'test'
  ...
# Subtest: init scans every eligible source file and keeps detailed inventory out of AGENTS.md
ok 369 - init scans every eligible source file and keeps detailed inventory out of AGENTS.md
  ---
  duration_ms: 521.5092
  type: 'test'
  ...
# Subtest: official research uses detected public docs only and supports offline refresh
ok 370 - official research uses detected public docs only and supports offline refresh
  ---
  duration_ms: 10.4926
  type: 'test'
  ...
# Subtest: init upgrades blank pack files and keeps a written goal, handoff and ignore list
ok 371 - init upgrades blank pack files and keeps a written goal, handoff and ignore list
  ---
  duration_ms: 923.2751
  type: 'test'
  ...
# Subtest: a CLI bin, README folder labels, an includes list and Safety rules are written as evidence
ok 372 - a CLI bin, README folder labels, an includes list and Safety rules are written as evidence
  ---
  duration_ms: 327.2281
  type: 'test'
  ...
# Subtest: work-order checks skip watch and e2e scripts, and an XcodeGen project is ios
ok 373 - work-order checks skip watch and e2e scripts, and an XcodeGen project is ios
  ---
  duration_ms: 1115.6619
  type: 'test'
  ...
# Subtest: Zephyr firmware with a gradle file and Java is embedded, and Main.cpp is an entry
ok 374 - Zephyr firmware with a gradle file and Java is embedded, and Main.cpp is an entry
  ---
  duration_ms: 237.5989
  type: 'test'
  ...
# Subtest: project refresh creates missing files, keeps an existing file, and stays within 8 lines
ok 375 - project refresh creates missing files, keeps an existing file, and stays within 8 lines
  ---
  duration_ms: 1821.3837
  type: 'test'
  ...
# Subtest: registered names resolve for flags, active selection, cwd discovery and default
ok 376 - registered names resolve for flags, active selection, cwd discovery and default
  ---
  duration_ms: 51528.9535
  type: 'test'
  ...
# Subtest: rename, move and unregister preserve project files and reject bad registry state
ok 377 - rename, move and unregister preserve project files and reject bad registry state
  ---
  duration_ms: 10267.957
  type: 'test'
  ...
# Subtest: shell profile integration is idempotent and uninstall keeps user text
ok 378 - shell profile integration is idempotent and uninstall keeps user text
  ---
  duration_ms: 12.5117
  type: 'test'
  ...
# Subtest: AskAI CLI keeps active project for later commands in the same terminal
ok 379 - AskAI CLI keeps active project for later commands in the same terminal
  ---
  duration_ms: 3856.4135
  type: 'test'
  ...
# Subtest: PowerShell integration keeps separate active projects in separate terminals
ok 380 - PowerShell integration keeps separate active projects in separate terminals
  ---
  duration_ms: 4593.8771
  type: 'test'
  ...
# Subtest: concurrent registrations keep every alias and an initialized legacy folder is discovered
ok 381 - concurrent registrations keep every alias and an initialized legacy folder is discovered
  ---
  duration_ms: 95.3496
  type: 'test'
  ...
# Subtest: report with no transcripts uses the usage two-line message
ok 382 - report with no transcripts uses the usage two-line message
  ---
  duration_ms: 1.4995
  type: 'test'
  ...
# Subtest: report keeps a transcript ledger when sessions exist
ok 383 - report keeps a transcript ledger when sessions exist
  ---
  duration_ms: 0.1963
  type: 'test'
  ...
# Subtest: rules.render: path-scoped frontmatter first, and lines about a tool only when it is present
ok 384 - rules.render: path-scoped frontmatter first, and lines about a tool only when it is present
  ---
  duration_ms: 1.3191
  type: 'test'
  ...
# Subtest: rules: unknown kinds and prototype keys render nothing; kinds and file names
ok 385 - rules: unknown kinds and prototype keys render nothing; kinds and file names
  ---
  duration_ms: 0.9807
  type: 'test'
  ...
# Subtest: rules.sha: stable, content-sensitive, 16 hex chars
ok 386 - rules.sha: stable, content-sensitive, 16 hex chars
  ---
  duration_ms: 0.6664
  type: 'test'
  ...
# Subtest: rules.expandBraces: one group, several groups, and plain globs
ok 387 - rules.expandBraces: one group, several groups, and plain globs
  ---
  duration_ms: 0.2888
  type: 'test'
  ...
# Subtest: rules.renderCursor: mdc frontmatter with expanded globs, marker, alwaysApply false; the tokens file is always applied
ok 388 - rules.renderCursor: mdc frontmatter with expanded globs, marker, alwaysApply false; the tokens file is always applied
  ---
  duration_ms: 0.3851
  type: 'test'
  ...
# Subtest: presence: Claude reads enabledPlugins, the serena MCP entry and PATH; Cursor reads mcp.json
ok 389 - presence: Claude reads enabledPlugins, the serena MCP entry and PATH; Cursor reads mcp.json
  ---
  duration_ms: 63.1797
  type: 'test'
  ...
# Subtest: presence: without a Cursor home there is nothing to read; no tools gives an empty list
ok 390 - presence: without a Cursor home there is nothing to read; no tools gives an empty list
  ---
  duration_ms: 69.7361
  type: 'test'
  ...
# Subtest: rules component: writes the profile kinds, records hashes, and a second install rewrites nothing
ok 391 - rules component: writes the profile kinds, records hashes, and a second install rewrites nothing
  ---
  duration_ms: 58.078
  type: 'test'
  ...
# Subtest: rules component: uninstall removes unedited files and leaves an edited one
ok 392 - rules component: uninstall removes unedited files and leaves an edited one
  ---
  duration_ms: 47.9574
  type: 'test'
  ...
# Subtest: rules component: a file that is not askai's is left alone; --force replaces it after a backup
ok 393 - rules component: a file that is not askai's is left alone; --force replaces it after a backup
  ---
  duration_ms: 87.6937
  type: 'test'
  ...
# Subtest: rules component: a narrower profile removes the files a wider one wrote, and detect flags them until then
ok 394 - rules component: a narrower profile removes the files a wider one wrote, and detect flags them until then
  ---
  duration_ms: 141.5408
  type: 'test'
  ...
# Subtest: rules component: detect says partial when only some kinds are on disk, missing when none
ok 395 - rules component: detect says partial when only some kinds are on disk, missing when none
  ---
  duration_ms: 48.0291
  type: 'test'
  ...
# Subtest: rules component: dry-run plans the writes and changes nothing
ok 396 - rules component: dry-run plans the writes and changes nothing
  ---
  duration_ms: 58.1733
  type: 'test'
  ...
# Subtest: rules component: update refreshes the kinds askai wrote, with the tools present now, and adds no kinds
ok 397 - rules component: update refreshes the kinds askai wrote, with the tools present now, and adds no kinds
  ---
  duration_ms: 70.6511
  type: 'test'
  ...
# Subtest: refreshDerived: rewrites the CLAUDE.md block and the rule files askai owns, and nothing else
ok 398 - refreshDerived: rewrites the CLAUDE.md block and the rule files askai owns, and nothing else
  ---
  duration_ms: 60.8884
  type: 'test'
  ...
# Subtest: refreshDerived: writes nothing on a machine where askai manages nothing, and nothing in a dry run
ok 399 - refreshDerived: writes nothing on a machine where askai manages nothing, and nothing in a dry run
  ---
  duration_ms: 109.0592
  type: 'test'
  ...
# Subtest: rules install leaves settings.json alone
ok 400 - rules install leaves settings.json alone
  ---
  duration_ms: 48.3328
  type: 'test'
  ...
# Subtest: askai test runs only commands that do not install or launch an agent
ok 401 - askai test runs only commands that do not install or launch an agent
  ---
  duration_ms: 0.8397
  type: 'test'
  ...
# Subtest: askai test writes one capture and a short status
ok 402 - askai test writes one capture and a short status
  ---
  duration_ms: 380.7194
  type: 'test'
  ...
# Subtest: a clean run says every command finished fine
ok 403 - a clean run says every command finished fine
  ---
  duration_ms: 393.5598
  type: 'test'
  ...
# Subtest: askai help test describes the capture
ok 404 - askai help test describes the capture
  ---
  duration_ms: 119.4203
  type: 'test'
  ...
# Subtest: presentation checks distinguish indentation and table headers from git status and duplicated evidence
ok 405 - presentation checks distinguish indentation and table headers from git status and duplicated evidence
  ---
  duration_ms: 1.0058
  type: 'test'
  ...
# Subtest: detailed help wraps prose while preserving copyable commands
ok 406 - detailed help wraps prose while preserving copyable commands
  ---
  duration_ms: 0.71
  type: 'test'
  ...
# Subtest: setup is a short wizard and does not reprint the other commands
ok 407 - setup is a short wizard and does not reprint the other commands
  ---
  duration_ms: 58.3006
  type: 'test'
  ...
# Subtest: setup with nothing to fix now points at next
ok 408 - setup with nothing to fix now points at next
  ---
  duration_ms: 42.1946
  type: 'test'
  ...
# Subtest: status includes configured MCP hosts beyond the recorded install target
ok 409 - status includes configured MCP hosts beyond the recorded install target
  ---
  duration_ms: 59.0782
  type: 'test'
  ...
# Subtest: status renders four columns in requested environment order
ok 410 - status renders four columns in requested environment order
  ---
  duration_ms: 272.0675
  type: 'test'
  ...
# Subtest: status filters one environment and projects shared registrations without cross-host claims
ok 411 - status filters one environment and projects shared registrations without cross-host claims
  ---
  duration_ms: 0.7641
  type: 'test'
  ...
# Subtest: status reuses one component scan until the profile record changes
ok 412 - status reuses one component scan until the profile record changes
  ---
  duration_ms: 388.5508
  type: 'test'
  ...
# Subtest: fmt: plain, thousands, millions
ok 413 - fmt: plain, thousands, millions
  ---
  duration_ms: 0.8929
  type: 'test'
  ...
# Subtest: rtkSavings: reads rtk gain json; a missing rtk or unexpected output is reported, never guessed
ok 414 - rtkSavings: reads rtk gain json; a missing rtk or unexpected output is reported, never guessed
  ---
  duration_ms: 196.0708
  type: 'test'
  ...
# Subtest: rtkSavings: the cache is used within the TTL and is only written where askai is installed
ok 415 - rtkSavings: the cache is used within the TTL and is only written where askai is installed
  ---
  duration_ms: 93.3109
  type: 'test'
  ...
# Subtest: statusline: context and cache figures from Claude Code, rtk total, first line of context-mode
ok 416 - statusline: context and cache figures from Claude Code, rtk total, first line of context-mode
  ---
  duration_ms: 61.6055
  type: 'test'
  ...
# Subtest: statusline: a failing context-mode or rtk drops only its own segment; nothing to show falls back to "askai"
ok 417 - statusline: a failing context-mode or rtk drops only its own segment; nothing to show falls back to "askai"
  ---
  duration_ms: 112.3003
  type: 'test'
  ...
# Subtest: statusline: garbage, arrays, wrong types and missing fields never throw
ok 418 - statusline: garbage, arrays, wrong types and missing fields never throw
  ---
  duration_ms: 45.8236
  type: 'test'
  ...
# Subtest: statusline: no snapshot is written where askai is not installed
ok 419 - statusline: no snapshot is written where askai is not installed
  ---
  duration_ms: 41.5733
  type: 'test'
  ...
# Subtest: statusline: a snapshot keeps the compact fields; the throttle keeps it for 30 s and then refreshes it
ok 420 - statusline: a snapshot keeps the compact fields; the throttle keeps it for 30 s and then refreshes it
  ---
  duration_ms: 55.2652
  type: 'test'
  ...
# Subtest: statusline: only safe session ids become file names
ok 421 - statusline: only safe session ids become file names
  ---
  duration_ms: 52.7062
  type: 'test'
  ...
# Subtest: statusline: snapshots older than 14 days are dropped on the next write, newer ones stay
ok 422 - statusline: snapshots older than 14 days are dropped on the next write, newer ones stay
  ---
  duration_ms: 52.5361
  type: 'test'
  ...
# Subtest: sessionSnapshots: newest first, limited to the window, damaged and foreign files skipped
ok 423 - sessionSnapshots: newest first, limited to the window, damaged and foreign files skipped
  ---
  duration_ms: 53.662
  type: 'test'
  ...
# Subtest: renderCache: null when nothing was recorded
ok 424 - renderCache: null when nothing was recorded
  ---
  duration_ms: 53.6296
  type: 'test'
  ...
# Subtest: renderCache: a table with the recorded figures, "-" where a field was absent, no invented numbers
ok 425 - renderCache: a table with the recorded figures, "-" where a field was absent, no invented numbers
  ---
  duration_ms: 45.8803
  type: 'test'
  ...
# Subtest: renderCache: adds the plan-limits line from the newest report that has rate data
ok 426 - renderCache: adds the plan-limits line from the newest report that has rate data
  ---
  duration_ms: 43.5486
  type: 'test'
  ...
# Subtest: profileInfo: --profile, then the recorded profile, then the default; a bad recorded name falls back
ok 427 - profileInfo: --profile, then the recorded profile, then the default; a bad recorded name falls back
  ---
  duration_ms: 221.3625
  type: 'test'
  ...
# Subtest: collect: a tool outside the profile is "not wanted"; opt-in tools appear only when added; no Cursor rows in a plain sandbox
ok 428 - collect: a tool outside the profile is "not wanted"; opt-in tools appear only when added; no Cursor rows in a plain sandbox
  ---
  duration_ms: 97.6247
  type: 'test'
  ...
# Subtest: collect: a component whose check throws becomes "partial" instead of breaking the report
ok 429 - collect: a component whose check throws becomes "partial" instead of breaking the report
  ---
  duration_ms: 64.3466
  type: 'test'
  ...
# Subtest: collect: Cursor rows appear when Cursor is in play, with what each one is wired to
ok 430 - collect: Cursor rows appear when Cursor is in play, with what each one is wired to
  ---
  duration_ms: 266.1378
  type: 'test'
  ...
# Subtest: renderStatus: profile line, per-tool wiring, and the honesty footer
ok 431 - renderStatus: profile line, per-tool wiring, and the honesty footer
  ---
  duration_ms: 255.8321
  type: 'test'
  ...
# Subtest: doctor: a tool outside the profile is omitted, one inside it is a warning
ok 432 - doctor: a tool outside the profile is omitted, one inside it is a warning
  ---
  duration_ms: 103.6152
  type: 'test'
  ...
# Subtest: doctor: unparseable settings.json is a failure and stops the per-tool rows
ok 433 - doctor: unparseable settings.json is a failure and stops the per-tool rows
  ---
  duration_ms: 71.3742
  type: 'test'
  ...
# Subtest: doctor: Cursor config files are checked only when Cursor is in play and only if they exist
ok 434 - doctor: Cursor config files are checked only when Cursor is in play and only if they exist
  ---
  duration_ms: 55.209
  type: 'test'
  ...
# Subtest: doctor: warns about a missing manifest and about two terse directives in CLAUDE.md
ok 435 - doctor: warns about a missing manifest and about two terse directives in CLAUDE.md
  ---
  duration_ms: 80.705
  type: 'test'
  ...
# Subtest: MCP performs initialize and tools/list without executing tools or exposing server logs
ok 436 - MCP performs initialize and tools/list without executing tools or exposing server logs
  ---
  duration_ms: 393.1101
  type: 'test'
  ...
# Subtest: MCP timeout and protocol errors do not leak environment or raw server messages
ok 437 - MCP timeout and protocol errors do not leak environment or raw server messages
  ---
  duration_ms: 741.3237
  type: 'test'
  ...
# Subtest: MCP reports early server exit without a false cleanup failure
ok 438 - MCP reports early server exit without a false cleanup failure
  ---
  duration_ms: 112.1645
  type: 'test'
  ...
# Subtest: plugin reports request the durable Headroom ledger rather than proxy performance
ok 439 - plugin reports request the durable Headroom ledger rather than proxy performance
  ---
  duration_ms: 110.1916
  type: 'test'
  ...
# Subtest: MCP resolves all four clients and project overrides without printing configuration secrets
ok 440 - MCP resolves all four clients and project overrides without printing configuration secrets
  ---
  duration_ms: 41.7647
  type: 'test'
  ...
# Subtest: build discovery never guesses a target or configures files; selection records argv only
ok 441 - build discovery never guesses a target or configures files; selection records argv only
  ---
  duration_ms: 159.8573
  type: 'test'
  ...
# Subtest: quota observations keep windows separate, detect resets, and compare only labeled workloads
ok 442 - quota observations keep windows separate, detect resets, and compare only labeled workloads
  ---
  duration_ms: 508.9086
  type: 'test'
  ...
# Subtest: oversized terminal clipboard requests fall back to a file without emitting escape sequences
ok 443 - oversized terminal clipboard requests fall back to a file without emitting escape sequences
  ---
  duration_ms: 1.7833
  type: 'test'
  ...
# Subtest: CLI exposes build and quota workflows through project resolution and JSON
ok 444 - CLI exposes build and quota workflows through project resolution and JSON
  ---
  duration_ms: 511.2841
  type: 'test'
  ...
# Subtest: resume always saves fallback text and does not claim OSC 52 paste confirmation
ok 445 - resume always saves fallback text and does not claim OSC 52 paste confirmation
  ---
  duration_ms: 417.4146
  type: 'test'
  ...
# Subtest: todo reuses one item list until the done-list changes
ok 446 - todo reuses one item list until the done-list changes
  ---
  duration_ms: 51.0693
  type: 'test'
  ...
# Subtest: a confirmed to-do stays hidden until reopened; detected items cannot be dismissed
ok 447 - a confirmed to-do stays hidden until reopened; detected items cannot be dismissed
  ---
  duration_ms: 61.5823
  type: 'test'
  ...
# Subtest: savings --cache with no snapshots is one line
ok 448 - savings --cache with no snapshots is one line
  ---
  duration_ms: 205.7466
  type: 'test'
  ...
# Subtest: savings --cache prints cache hit for a snapshot in the window
ok 449 - savings --cache prints cache hit for a snapshot in the window
  ---
  duration_ms: 204.555
  type: 'test'
  ...
# Subtest: savings --cache ignores a snapshot outside the window
ok 450 - savings --cache ignores a snapshot outside the window
  ---
  duration_ms: 199.4715
  type: 'test'
  ...
# Subtest: Codex report separates uncached input without double-counting cached input
ok 451 - Codex report separates uncached input without double-counting cached input
  ---
  duration_ms: 15.4559
  type: 'test'
  ...
# Subtest: zero input has a finite cache share
ok 452 - zero input has a finite cache share
  ---
  duration_ms: 0.1837
  type: 'test'
  ...
# Subtest: prepare keeps existing installations and installs only for first setup or explicit refresh
ok 453 - prepare keeps existing installations and installs only for first setup or explicit refresh
  ---
  duration_ms: 0.1263
  type: 'test'
  ...
# Subtest: usage with no transcripts is two lines and has no zero table
ok 454 - usage with no transcripts is two lines and has no zero table
  ---
  duration_ms: 1.1194
  type: 'test'
  ...
# Subtest: usage still prints a Codex table when sessions exist
ok 455 - usage still prints a Codex table when sessions exist
  ---
  duration_ms: 12.1961
  type: 'test'
  ...
# Subtest: usage --full stacks the short lines and skips zero tables
ok 456 - usage --full stacks the short lines and skips zero tables
  ---
  duration_ms: 0.896
  type: 'test'
  ...
# Subtest: askai savings --full includes the cache and plugin lines
ok 457 - askai savings --full includes the cache and plugin lines
  ---
  duration_ms: 203.3353
  type: 'test'
  ...
# Subtest: usage --plugins with nothing installed is one line
ok 458 - usage --plugins with nothing installed is one line
  ---
  duration_ms: 63.2507
  type: 'test'
  ...
# Subtest: usage --plugins prints one savings line and omits a missing plugin
ok 459 - usage --plugins prints one savings line and omits a missing plugin
  ---
  duration_ms: 119.6892
  type: 'test'
  ...
# Subtest: a failing plugin does not print its usage text
ok 460 - a failing plugin does not print its usage text
  ---
  duration_ms: 81.8046
  type: 'test'
  ...
# Subtest: askai savings is one line when no plugin is on PATH
ok 461 - askai savings is one line when no plugin is on PATH
  ---
  duration_ms: 137.5866
  type: 'test'
  ...
# Subtest: MIT licence, code owner, ruleset that keeps main safe, read-only workflow token
ok 462 - MIT licence, code owner, ruleset that keeps main safe, read-only workflow token
  ---
  duration_ms: 3.5756
  type: 'test'
  ...
# Subtest: setup-github.js: dry run lists every setting; with gh it applies them and checks collaborators
ok 463 - setup-github.js: dry run lists every setting; with gh it applies them and checks collaborators # SKIP uses a fake gh shell script
  ---
  duration_ms: 0.1328
  type: 'test'
  ...
# Subtest: toml-lite: adds keys only when absent, keeps comments, tables and CRLF, removes only unchanged values
ok 464 - toml-lite: adds keys only when absent, keeps comments, tables and CRLF, removes only unchanged values
  ---
  duration_ms: 1.5365
  type: 'test'
  ...
# Subtest: hosts: comma lists, all, and auto detection of Codex and Antigravity; sandboxed runs need their homes
ok 465 - hosts: comma lists, all, and auto detection of Codex and Antigravity; sandboxed runs need their homes
  ---
  duration_ms: 3.8939
  type: 'test'
  ...
# Subtest: parseArgs: new targets and options are accepted, bad values are not
ok 466 - parseArgs: new targets and options are accepted, bad values are not
  ---
  duration_ms: 0.5111
  type: 'test'
  ...
# Subtest: select: Codex and Antigravity components follow the tools they mirror and only for their host
ok 467 - select: Codex and Antigravity components follow the tools they mirror and only for their host
  ---
  duration_ms: 0.5383
  type: 'test'
  ...
# Subtest: codex-baseline: adds the four keys (and --codex-model), keeps the user's values, uninstall removes only its own
ok 468 - codex-baseline: adds the four keys (and --codex-model), keeps the user's values, uninstall removes only its own
  ---
  duration_ms: 98.108
  type: 'test'
  ...
# Subtest: codex-rules and agy-rules: one managed block each, idempotent, user text kept, removed cleanly
ok 469 - codex-rules and agy-rules: one managed block each, idempotent, user text kept, removed cleanly
  ---
  duration_ms: 60.4513
  type: 'test'
  ...
# Subtest: codex-rtk and agy-rtk: run RTK's own init; uninstall only what askai wired
ok 470 - codex-rtk and agy-rtk: run RTK's own init; uninstall only what askai wired
  ---
  duration_ms: 107.6423
  type: 'test'
  ...
# Subtest: agy-serena adds an entry only when absent and removes only its own
ok 471 - agy-serena adds an entry only when absent and removes only its own
  ---
  duration_ms: 68.7198
  type: 'test'
  ...
# Subtest: retired handoff launcher is not installed and cleanup removes only its own files
ok 472 - retired handoff launcher is not installed and cleanup removes only its own files
  ---
  duration_ms: 129.6964
  type: 'test'
  ...
# Subtest: lean: three keys added only when absent and removed only while unchanged
ok 473 - lean: three keys added only when absent and removed only while unchanged
  ---
  duration_ms: 59.7953
  type: 'test'
  ...
# Subtest: pkg: off Windows it prefers Homebrew, then the vendor script, then cargo, and says what to run when none exists
ok 474 - pkg: off Windows it prefers Homebrew, then the vendor script, then cargo, and says what to run when none exists # SKIP
  ---
  duration_ms: 0.0858
  type: 'test'
  ...
# Subtest: pkg: uv falls back to pip when its installer host is blocked
ok 475 - pkg: uv falls back to pip when its installer host is blocked
  ---
  duration_ms: 95.7141
  type: 'test'
  ...
# Subtest: session: init, ledger entries, measurements with commas, and the report
ok 476 - session: init, ledger entries, measurements with commas, and the report
  ---
  duration_ms: 1405.2431
  type: 'test'
  ...
# Subtest: scaffold: writes the repo files once, never overwrites, and hints at @AGENTS.md
ok 477 - scaffold: writes the repo files once, never overwrites, and hints at @AGENTS.md
  ---
  duration_ms: 388.823
  type: 'test'
  ...
# Subtest: tips and peak: every topic renders; the peak window follows US Eastern weekdays
ok 478 - tips and peak: every topic renders; the peak window follows US Eastern weekdays
  ---
  duration_ms: 9.2374
  type: 'test'
  ...
# Subtest: CLI: version, tips, peak and a four-host dry-run install that writes nothing
ok 479 - CLI: version, tips, peak and a four-host dry-run install that writes nothing
  ---
  duration_ms: 1430.5997
  type: 'test'
  ...
# Subtest: 3.1: RTK and Context Mode are opt-in everywhere, and their host twins follow the flags
ok 480 - 3.1: RTK and Context Mode are opt-in everywhere, and their host twins follow the flags
  ---
  duration_ms: 0.4229
  type: 'test'
  ...
# Subtest: 3.1: the token rules carry the build-lean line on every host
ok 481 - 3.1: the token rules carry the build-lean line on every host
  ---
  duration_ms: 0.2674
  type: 'test'
  ...
# Subtest: 3.1: lean adds the idle-drain switches, inside env where needed, and removes only its own
ok 482 - 3.1: lean adds the idle-drain switches, inside env where needed, and removes only its own
  ---
  duration_ms: 77.73
  type: 'test'
  ...
# Subtest: codex-baseline turns off automatic recaps in [tui]
ok 483 - codex-baseline turns off automatic recaps in [tui]
  ---
  duration_ms: 72.2811
  type: 'test'
  ...
# Subtest: 3.1: agy-path-rules writes glob-triggered rules for the profile, keeps foreign files, removes its own
ok 484 - 3.1: agy-path-rules writes glob-triggered rules for the profile, keeps foreign files, removes its own
  ---
  duration_ms: 86.4146
  type: 'test'
  ...
# Subtest: 3.1: code-intel installs the language server with npm and the official plugin; unknown languages are refused
ok 485 - 3.1: code-intel installs the language server with npm and the official plugin; unknown languages are refused
  ---
  duration_ms: 223.1686
  type: 'test'
  ...
# Subtest: 3.1: doctor flags a CLAUDE.md over 200 lines and survives an unreadable settings.json
ok 486 - 3.1: doctor flags a CLAUDE.md over 200 lines and survives an unreadable settings.json
  ---
  duration_ms: 93.1852
  type: 'test'
  ...
# Subtest: ask: natural questions find the matching rules, and every entry renders with its evidence
ok 487 - ask: natural questions find the matching rules, and every entry renders with its evidence
  ---
  duration_ms: 266.5642
  type: 'test'
  ...
# Subtest: check: flags billing traps, Opus default, Antigravity credits and repo gaps; --fix scaffolds the repo
ok 488 - check: flags billing traps, Opus default, Antigravity credits and repo gaps; --fix scaffolds the repo
  ---
  duration_ms: 415.7165
  type: 'test'
  ...
# Subtest: break and resume: checklist, ledger entry, time away and advice; the prompt is always printed
ok 489 - break and resume: checklist, ledger entry, time away and advice; the prompt is always printed
  ---
  duration_ms: 7078.7934
  type: 'test'
  ...
# Subtest: usage: Codex session files are summed per day, best effort, ignoring junk lines
ok 490 - usage: Codex session files are summed per day, best effort, ignoring junk lines
  ---
  duration_ms: 23.3162
  type: 'test'
  ...
# Subtest: agy-baseline: sets useG1Credits false only when absent and removes only its own key
ok 491 - agy-baseline: sets useG1Credits false only when absent and removes only its own key
  ---
  duration_ms: 78.0855
  type: 'test'
  ...
# Subtest: preview matrix: install --dry-run plans every tool on simulated Windows, macOS and Linux and writes nothing
ok 492 - preview matrix: install --dry-run plans every tool on simulated Windows, macOS and Linux and writes nothing # SKIP needs bash; on Windows run install.ps1 -DryRun instead
  ---
  duration_ms: 0.1886
  type: 'test'
  ...
# Subtest: codex-serena without the codex CLI writes [mcp_servers.serena] itself and removes it cleanly
ok 493 - codex-serena without the codex CLI writes [mcp_servers.serena] itself and removes it cleanly
  ---
  duration_ms: 78.593
  type: 'test'
  ...
# Subtest: help: every command has detailed help, reachable as askai help <cmd> and askai <cmd> --help
ok 494 - help: every command has detailed help, reachable as askai help <cmd> and askai <cmd> --help
  ---
  duration_ms: 503.3319
  type: 'test'
  ...
# Subtest: docs/ARCHITECTURE.md is generated from the code and up to date
ok 495 - docs/ARCHITECTURE.md is generated from the code and up to date
  ---
  duration_ms: 114.623
  type: 'test'
  ...
# Subtest: standalone script: preview writes nothing; apply, re-apply and uninstall round-trip in a sandbox
ok 496 - standalone script: preview writes nothing; apply, re-apply and uninstall round-trip in a sandbox
  ---
  duration_ms: 1257.7776
  type: 'test'
  ...
# Subtest: ask: the newer tools from the research are answered
ok 497 - ask: the newer tools from the research are answered
  ---
  duration_ms: 1.1835
  type: 'test'
  ...
# Subtest: install.ps1: every option it passes is an askai.js flag, every -Action is a command, every parameter is documented
ok 498 - install.ps1: every option it passes is an askai.js flag, every -Action is a command, every parameter is documented
  ---
  duration_ms: 4.7903
  type: 'test'
  ...
# Subtest: AskAI applies every setting the standalone script applies, with the same values
ok 499 - AskAI applies every setting the standalone script applies, with the same values
  ---
  duration_ms: 1607.1418
  type: 'test'
  ...
# Subtest: askai install takes over a previous token-setup run: same settings, one rules block, no duplicate handoff
ok 500 - askai install takes over a previous token-setup run: same settings, one rules block, no duplicate handoff
  ---
  duration_ms: 1935.3609
  type: 'test'
  ...
# Subtest: install then uninstall through the CLI leaves nothing of AskAI behind in any of the four tools
ok 501 - install then uninstall through the CLI leaves nothing of AskAI behind in any of the four tools
  ---
  duration_ms: 12278.5865
  type: 'test'
  ...
# Subtest: windows-selftest.ps1 only uses install.ps1 parameters and askai.js flags that exist, and works in a temporary folder
ok 502 - windows-selftest.ps1 only uses install.ps1 parameters and askai.js flags that exist, and works in a temporary folder
  ---
  duration_ms: 1.8549
  type: 'test'
  ...
# Subtest: models: the user tiers by default, overridable, Antigravity limited to tiers, tier guessing ignores file names
ok 503 - models: the user tiers by default, overridable, Antigravity limited to tiers, tier guessing ignores file names
  ---
  duration_ms: 52.6466
  type: 'test'
  ...
# Subtest: prompt: dictation is cleaned, files found, tier and modes applied; output-safe template
ok 504 - prompt: dictation is cleaned, files found, tier and modes applied; output-safe template
  ---
  duration_ms: 0.8858
  type: 'test'
  ...
# Subtest: go starts the selected agent in the selected project folder
ok 505 - go starts the selected agent in the selected project folder
  ---
  duration_ms: 49.3168
  type: 'test'
  ...
# Subtest: go does not start an agent when the process has no terminal
ok 506 - go does not start an agent when the process has no terminal
  ---
  duration_ms: 55.8581
  type: 'test'
  ...
# Subtest: init: router under 333 lines, adapters, docs/ai, subagents in each tool format, skills; idempotent; keeps user text
ok 507 - init: router under 333 lines, adapters, docs/ai, subagents in each tool format, skills; idempotent; keeps user text
  ---
  duration_ms: 1508.2656
  type: 'test'
  ...
# Subtest: mcp: lists all four tools; parks and restores in Claude Code, uses Codex enabled and Antigravity disabled
ok 508 - mcp: lists all four tools; parks and restores in Claude Code, uses Codex enabled and Antigravity disabled
  ---
  duration_ms: 52.8684
  type: 'test'
  ...
# Subtest: audit: memory with @imports, and cache, switches, compactions and subagent models from a session log
ok 509 - audit: memory with @imports, and cache, switches, compactions and subagent models from a session log
  ---
  duration_ms: 68.9487
  type: 'test'
  ...
# Subtest: hooks: systemMessage only, thresholds once each, every 20 prompts, silent on bad input
ok 510 - hooks: systemMessage only, thresholds once each, every 20 prompts, silent on bad input
  ---
  duration_ms: 62.9863
  type: 'test'
  ...
# Subtest: prompt-hooks component: adds the two reminder hooks, keeps the user hook, removes only its own
ok 511 - prompt-hooks component: adds the two reminder hooks, keeps the user hook, removes only its own
  ---
  duration_ms: 52.8269
  type: 'test'
  ...
# Subtest: guide, clear gate and context advice
ok 512 - guide, clear gate and context advice
  ---
  duration_ms: 3.1933
  type: 'test'
  ...
# Subtest: go: the tier model and effort per tool, fixed for the session
ok 513 - go: the tier model and effort per tool, fixed for the session
  ---
  duration_ms: 265.3106
  type: 'test'
  ...
# Subtest: plugins and infra: registry with evidence; infra shows tools and the repository
ok 514 - plugins and infra: registry with evidence; infra shows tools and the repository
  ---
  duration_ms: 755.2996
  type: 'test'
  ...
# Subtest: aliases and the etiquette in the terminal: work, etiquette, continue, checkpoint, guide security
ok 515 - aliases and the etiquette in the terminal: work, etiquette, continue, checkpoint, guide security
  ---
  duration_ms: 2825.0197
  type: 'test'
  ...
# Subtest: diff and graph
ok 516 - diff and graph
  ---
  duration_ms: 1677.5891
  type: 'test'
  ...
# Subtest: prompt kinds add the pattern line
ok 517 - prompt kinds add the pattern line
  ---
  duration_ms: 1.6451
  type: 'test'
  ...
# Subtest: base-tools: opt-in, detects missing tools, plans winget, Homebrew or manual installs
ok 518 - base-tools: opt-in, detects missing tools, plans winget, Homebrew or manual installs
  ---
  duration_ms: 543.0836
  type: 'test'
  ...
# Subtest: infra lists every plugin and third-party tool with its state, plus project MCP servers and hooks
ok 519 - infra lists every plugin and third-party tool with its state, plus project MCP servers and hooks
  ---
  duration_ms: 116.8825
  type: 'test'
  ...
# Subtest: max profile: every optimiser in one command; opt-in components are off by default
ok 520 - max profile: every optimiser in one command; opt-in components are off by default
  ---
  duration_ms: 0.9955
  type: 'test'
  ...
# Subtest: headroom: uv tool, then an MCP server in Claude Code, Cursor, Antigravity and Codex; uninstall removes only its own
ok 521 - headroom: uv tool, then an MCP server in Claude Code, Cursor, Antigravity and Codex; uninstall removes only its own
  ---
  duration_ms: 82.9286
  type: 'test'
  ...
# Subtest: context7 and graphify: registered for every tool in play; infra reflects them
ok 522 - context7 and graphify: registered for every tool in play; infra reflects them
  ---
  duration_ms: 137.3818
  type: 'test'
  ...
# Subtest: install --dry-run --profile max lists every optimiser for all four tools and writes nothing
ok 523 - install --dry-run --profile max lists every optimiser for all four tools and writes nothing
  ---
  duration_ms: 12152.6746
  type: 'test'
  ...
# Subtest: every command has help, and askai help all prints all of them
ok 524 - every command has help, and askai help all prints all of them
  ---
  duration_ms: 27009.8768
  type: 'test'
  ...
# Subtest: public flags stay within the budget and advanced help keeps the full command form
ok 525 - public flags stay within the budget and advanced help keeps the full command form
  ---
  duration_ms: 3.3009
  type: 'test'
  ...
# Subtest: every plugin AskAI can install has a usage guide: commands, check, savings, off switch
ok 526 - every plugin AskAI can install has a usage guide: commands, check, savings, off switch
  ---
  duration_ms: 699.5428
  type: 'test'
  ...
# Subtest: askai savings runs the reports that exist and says how to add the others
ok 527 - askai savings runs the reports that exist and says how to add the others
  ---
  duration_ms: 16484.1859
  type: 'test'
  ...
# Subtest: infra points every installed plugin at its usage guide
ok 528 - infra points every installed plugin at its usage guide
  ---
  duration_ms: 47.2051
  type: 'test'
  ...
# Subtest: weekly MCP calls and Codex models count event timestamps, with mtime fallback only for undated lines
ok 529 - weekly MCP calls and Codex models count event timestamps, with mtime fallback only for undated lines
  ---
  duration_ms: 37.8612
  type: 'test'
  ...
# Subtest: Codex token increases belong to event dates, not session file mtime
ok 530 - Codex token increases belong to event dates, not session file mtime
  ---
  duration_ms: 4.8822
  type: 'test'
  ...
# Subtest: infra finds Claude outside PATH, lists askai-cli.md and combines plugin with MCP state
ok 531 - infra finds Claude outside PATH, lists askai-cli.md and combines plugin with MCP state
  ---
  duration_ms: 42.7177
  type: 'test'
  ...
# Subtest: plugins ready tells which tools wait and which one-time step is left
ok 532 - plugins ready tells which tools wait and which one-time step is left
  ---
  duration_ms: 40.8273
  type: 'test'
  ...
# Subtest: infra marks an MCP server working only after a transcript call
ok 533 - infra marks an MCP server working only after a transcript call
  ---
  duration_ms: 39.2572
  type: 'test'
  ...
# Subtest: todo names npm global bin folder when installed tools are absent from PATH
ok 534 - todo names npm global bin folder when installed tools are absent from PATH
  ---
  duration_ms: 46.3453
  type: 'test'
  ...
# Subtest: README, INSTALL.md and docs/INSTALL.md lead with the one command and the agent prompt
ok 535 - README, INSTALL.md and docs/INSTALL.md lead with the one command and the agent prompt
  ---
  duration_ms: 3.7806
  type: 'test'
  ...
# Subtest: every relative link in README.md and INSTALL.md points to a file in the package
ok 536 - every relative link in README.md and INSTALL.md points to a file in the package
  ---
  duration_ms: 3.5776
  type: 'test'
  ...
# Subtest: install.ps1 resolves -Project to a full path; git attributes keep line endings stable
ok 537 - install.ps1 resolves -Project to a full path; git attributes keep line endings stable
  ---
  duration_ms: 7.5859
  type: 'test'
  ...
# Subtest: install.sh with options first (the one command) runs install, from the project folder, with no input
ok 538 - install.sh with options first (the one command) runs install, from the project folder, with no input # SKIP needs bash
  ---
  duration_ms: 0.2205
  type: 'test'
  ...
# Subtest: get.sh fetches AskAI from the repository and runs the installer with the options given
ok 539 - get.sh fetches AskAI from the repository and runs the installer with the options given # SKIP needs git and bash
  ---
  duration_ms: 0.5628
  type: 'test'
  ...
# Subtest: askai update clones or updates the source and re-runs install with the recorded profile
ok 540 - askai update clones or updates the source and re-runs install with the recorded profile
  ---
  duration_ms: 7514.4058
  type: 'test'
  ...
# Subtest: get.ps1 forwards every option, resolves -Project, never closes the window, always installs the latest, supports forks
ok 541 - get.ps1 forwards every option, resolves -Project, never closes the window, always installs the latest, supports forks
  ---
  duration_ms: 5.768
  type: 'test'
  ...
# Subtest: bootstrap refuses to replace an unrelated source folder
ok 542 - bootstrap refuses to replace an unrelated source folder
  ---
  duration_ms: 723.4129
  type: 'test'
  ...
# Subtest: CI workflow and community files are in place; package.json points at the repository
ok 543 - CI workflow and community files are in place; package.json points at the repository
  ---
  duration_ms: 1.347
  type: 'test'
  ...
# Subtest: validate-install: nothing installed -> one clear FAIL, exit 1
ok 544 - validate-install: nothing installed -> one clear FAIL, exit 1
  ---
  duration_ms: 108.5007
  type: 'test'
  ...
# Subtest: validate-install: a good install passes; a broken one names the file and the fix; it writes nothing
ok 545 - validate-install: a good install passes; a broken one names the file and the fix; it writes nothing
  ---
  duration_ms: 32487.5328
  type: 'test'
  ...
# Subtest: validate-install: a Cursor-only install does not fail Claude Code checks
ok 546 - validate-install: a Cursor-only install does not fail Claude Code checks
  ---
  duration_ms: 2802.5425
  type: 'test'
  ...
# Subtest: validate-install: MCP servers the manifest expects must be in each tool config; an API key in the environment fails
ok 547 - validate-install: MCP servers the manifest expects must be in each tool config; an API key in the environment fails
  ---
  duration_ms: 13949.741
  type: 'test'
  ...
# Subtest: why prints the message and fix, and one line for an unknown id
ok 548 - why prints the message and fix, and one line for an unknown id
  ---
  duration_ms: 0.7267
  type: 'test'
  ...
# Subtest: askai why reads a real finding and rejects an unknown id
ok 549 - askai why reads a real finding and rejects an unknown id
  ---
  duration_ms: 402.1024
  type: 'test'
  ...
1..549
# tests 549
# suites 0
# pass 544
# fail 0
# cancelled 0
# skipped 5
# todo 0
# duration_ms 94167.7954
