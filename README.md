# react-native-hx

react-native-hx gives Haxe applications a small, typed React Native component
surface. It emits direct imports from `react-native` and adds no wrapper
runtime.

The first release contains these contracts:

- `View`, `Text`, and `Pressable`;
- the press callback event;
- reviewed accessibility roles;
- closed view-style and text-style records; and
- generic `StyleSheet.create` identity.

Haxe rejects unsupported values before generation. React Native declarations
then validate the generated TSX with strict TypeScript settings.

## Boundary

The library owns component types and exact native imports. Each application
owns navigation, screens, copy, storage, permissions, Expo policy, and app
configuration.

This library does not unify React Native with React DOM or Electron. It does
not contain an open style bag, product policy, or a JavaScript wrapper.

## Install from an accepted revision

Use an authenticated SSH identity and add an exact Git revision through Lix:

```sh
lix install git:git@github.com:/fullofcaffeine/react-native-hx#<accepted-commit>
```

Then add the library to a Haxe build:

```hxml
-lib react-native-hx
```

The repository is private. The current license does not grant redistribution.

## Development

Use Node 22.22.0 and pnpm 10.13.1. Then run:

```sh
pnpm install --frozen-lockfile
pnpm check
```

The gate compiles authored Haxe with Genes. It applies strict TypeScript
checking and examines the generated output. Negative Haxe fixtures prove that
closed roles, styles, and callbacks do not widen.

Generated files stay under `build/`. They are removable and are not source.

## Task coordination

Run the reviewed Beads route before a task operation:

```sh
scripts/beads/bd.sh check
scripts/beads/bd.sh prime
```

See `docs/provenance.md` for the exact GameCarry source. See
`docs/versioning.md` for compatibility and release rules.
