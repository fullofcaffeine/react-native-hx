# react-native-hx

react-native-hx gives [Haxe](https://haxe.org) applications a small, typed
[React Native](https://reactnative.dev) component surface. You write components
in Haxe. [Genes](https://github.com/fullofcaffeine/genes-ts) compiles them to
TSX with direct imports from `react-native`. The library adds no wrapper
runtime.

## Status

The library is before version 1.0. The surface is small on purpose, and a
minor release can change a Haxe type. Each release is tested with React Native
0.86.2, Haxe 4.3.7, and Genes 1.39.0. The tests prove strict types and an Expo
Android bundle. They do not prove behavior on a device. The library is not
published on Haxelib or npm. Install it from an exact Git revision, as shown
below.

The library contains these contracts:

- `View`, `Text`, and `Pressable`;
- controlled `TextInput` and `ScrollView`;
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

## Install

Your project needs Haxe, [Lix](https://github.com/lix-pm/lix.client), Genes, and
the `react` and `react-native` npm packages. Add an exact commit of this
repository through Lix. Use the commit of a release tag, for example `v0.6.0`:

```sh
lix install github:fullofcaffeine/react-native-hx#<release-commit>
```

Then add the library to a Haxe build:

```hxml
-lib react-native-hx
```

The sections below show how to use the components. The file
`test/reactnativehx/test/BuildMain.hx` is a complete example.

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

See `docs/provenance.md` for the origin of the source. See
`docs/versioning.md` for compatibility and release rules.

## License

react-native-hx is available under the MIT license. See `LICENSE`.

## Text capture controls

Version 0.2.0 adds a small text-entry surface for mobile capture. `TextInput`
accepts a string value and a `String -> Void` change callback. It also supports
multiline and editable flags, placeholder text, an accessibility label, a test
identifier, and the existing text-style subset.

`ScrollView` accepts children, viewport and content styles, an accessibility
label, and a test identifier. `KeyboardTapPersistence` selects `Always`,
`Never`, or `Handled`. Deprecated Boolean aliases are outside this subset.
The consumer must provide a bounded viewport and choose its keyboard layout.

For example, authored Haxe can use these direct native components:

```haxe
import reactnativehx.TextInput in NativeTextInput;
import reactnativehx.ScrollView in NativeScrollView;
import reactnativehx.ScrollView.KeyboardTapPersistence;

// `text` and `setText` belong to the consuming component.
final taps:KeyboardTapPersistence = KeyboardTapPersistence.Handled;
return <NativeScrollView keyboardShouldPersistTaps={taps}>
  <NativeTextInput value={text} onChangeText={setText} multiline={true}
    accessibilityLabel="Note text" />
</NativeScrollView>;
```

React Native owns native input and scroll behavior. The consumer owns state,
validation, saving, recovery, and keyboard accessibility. The host export test
proves bundling only. It does not prove typing, scrolling, or keyboard behavior
on a device. Text input refs, selection, submission events,
virtualized lists, and automatic keyboard layout remain outside this addition.

The pinned Genes compiler can widen an inline enum literal when it extracts
nested JSX props into a temporary object. The example uses a typed local value
to preserve the closed union. This compiler limitation remains separate from
the binding contract; no generated output or native types are weakened.

## Password input options

Version 0.3.0 adds optional `secureTextEntry` and `autoCorrect` Boolean props.
`TextCapitalization` selects `None`, `Sentences`, `Words`, or `Characters` for
`autoCapitalize`. Omitted props retain React Native defaults.

```haxe
import reactnativehx.TextInput.TextCapitalization;

final capitalization:TextCapitalization = TextCapitalization.None;
return <NativeTextInput secureTextEntry={true} autoCorrect={false}
  autoCapitalize={capitalization} accessibilityLabel="Password" />;
```

Use a single-line field: React Native does not support secure entry with
multiline input. Masking changes the native display only. The consumer still
owns validation, session lifetime, secret handling, and protected storage.
The fixture sends no password to logs or persistent storage. Native device
behavior requires a separate consumer test; Expo export proves bundling only.
