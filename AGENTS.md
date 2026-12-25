# react-native-hx agent instructions

react-native-hx is an open-source Haxe library for a small React Native
surface.
This repository owns the library. Consumer repositories own product behavior.

Outside contributors do not need the Beads steps in this file. These steps are
for the maintainers and their agents.

## Bootstrap

Read this file before repository work. No closer instruction file exists.

Use `react-native-hx-agent` as the stable agent ID. Use the repository Beads
wrapper for every task or coordination operation:

```sh
scripts/beads/bd.sh check
scripts/beads/bd.sh prime
```

If a clean checkout has no local database, run these commands:

```sh
scripts/beads/bd.sh check
scripts/beads/bd.sh bootstrap --actor react-native-hx-agent
scripts/beads/bd.sh check
```

For each Beads write, pass `--actor react-native-hx-agent`. Use a role-based
Git author email. Never use a bare `bd` command in this repository.

## Ownership

- react-native-hx owns the exact `View`, `Text`, `Pressable`, `TextInput`,
  `ScrollView`, event, accessibility-role, style, and `StyleSheet` contracts in
  `src/`.
- Genes owns Haxe-to-TypeScript generation, HXX, and JavaScript interop.
- React Native owns native runtime behavior and TypeScript declarations.
- Consumers own navigation, screens, copy, storage, permissions, app
  configuration, Expo policy, and user experience.
- Beads owns task state and shared-library coordination history.
- Git owns source history. Releases identify accepted immutable revisions.

Do not add React DOM, Electron, product identifiers, an open style bag, or a
wrapper runtime. Add an API only after a real consumer proves the need.

## Haxe and interop

Keep ordinary Haxe strongly typed. Do not use `Dynamic`, `Any`, `untyped`,
`Reflect`, or unchecked casts. Keep each property optional only when React
Native permits omission.

Prefer exact externs for React Native exports. Do not add handwritten
TypeScript wrappers around an API that Haxe and Genes can represent.

Treat authored Haxe as the source of truth. Never repair generated TSX.
Inspect generated output for exact imports, readable types, and unsafe casts.

## Changes and releases

Use an isolated worktree and a pull request for reusable changes. Read the live
task and the non-actionable shared-library history before public API work.

Run the complete local gate on the exact unchanged commit:

```sh
pnpm install --frozen-lockfile
pnpm check
```

`pnpm install` turns on the Git hooks in `.githooks/`. They run a secret scan and
a file policy. Do not bypass a finding. See `docs/GIT_HOOKS.md`.

Hosted CI runs the same gate and the secret scan. Local exact-head evidence is
also required. Record the command, versions, commit, and result in Beads and the
pull request.

Use semantic versioning from `docs/versioning.md`. Consumers must pin an exact
accepted commit. Never ask a consumer to pin an unmerged branch.

Every agent-created pull request needs an `Agent provenance` section. State
the agent role, task, current owner, and takeover boundary. Do not publish a
person's full name in repository or pull-request content.

Write documentation, commit bodies, and reviews in clear, simple English.
Explain the practical result before internal names. Preserve limitations and
exact evidence.
