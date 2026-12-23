# P01 — Repository and reference discovery

## Scope and artifacts

Node CLI installed for multiple agent tools and operating systems; desktop-bin contains helper wrappers, not the primary runtime.

- Git HEAD: `35ef3fc0ac81d2b2d90f79b95f9a1c035d7e5e8d` (2026-12-17T23:26:49+05:30); project category: `software`; languages: en.
- Working-tree paths outside DLW tracking: `tatus/README.md`.
- Environment: win32 x64; Node v24.19.0; git version 2.55.0.windows.3.
- Read-only procedures (exit 0): `git log -1 --format=%H%n%cI`, `git ls-files -z`, `git status --porcelain=v1 -z --untracked-files=normal`; inspected named files below. Evidence is source/metadata, not runtime acceptance.

- Observed source and entry points: `askai.js`, `lib/project-registry.js`, `lib`, `scripts`, `hooks`, `desktop-bin`, `test`, `INSTALL.md`, `README.md`.
- Relevant line anchors: `package.json:6`, `package.json:9`, `package.json:12`, `package.json:13`, `README.md:205`, `README.md:395`, `README.md:502`.
- Build and framework manifests: `package.json`.
- Declared local commands: `npm run test`, `npm run test:commands`
- Test and CI entry points: `.github/workflows/test.yml`, `test/chat.test.js`, `test/checksums.test.js`, `test/claude-config.test.js`, `test/cli-prepare.test.js`, `test/cli.test.js`, `test/client-evidence.test.js`, `test/command-matrix.test.js`, `test/commands.test.js`, `test/components.test.js`.
- Runbooks and artifact metadata: `INSTALL.md`, `README.md`, `docs/PROJECT_STRUCTURE.md`; actual publication and package contents were not inspected.
- Generated output, dependencies and tool caches are outside source review; deployment credentials and user data were not read or copied.
- References: the project profile declares none.

## Findings and proof

- P01/A31–A32, A36–A38: entry points and declared tools were identified above; no build or setup required.
- P01/A33–A35, A42, A45: category and profile agree with the observed source; new DLW planning fields are intentionally not inferred or approved. Next: P12: inventory installer and CLI checks and exercise command tests in isolated fixture directories.
- P01/A39–A41: the discovery identifies entry points, not an exhaustive route, persistence or authorization review. Those checklist items stay open.
- P01/A43–A44: operational instructions located above; no deployed artifact, browser behavior, release workflow or runtime test has been verified.
- P01/G02–G08: source discovery is not proof of ownership, visual behavior, localization, data migration, application services, or release layout. Applicable unreviewed criteria stay open.
- P01/A10–A12, A14–A16, A24–A30: observations are bound to Git HEAD and source locations; there were no runtime test claims, third-party references, approvals or behavior changes. Only the procedural portions actually carried out were marked.

## Human action (pending)

- Confirm the supported agent/OS matrix and which installers may be exercised in a disposable environment; do not run them against live user settings for baseline discovery.

## Not verified

- Build, runtime, accessibility, content/licensing, and production behavior. No public content, sign-in, contact flow, payment, deployment or signing action was executed.
