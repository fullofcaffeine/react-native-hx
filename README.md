<p align="center">
  <img src="assets/logo.svg" alt="react-native-hx logo: a phone with one component inside another" height="150" />
</p>

<h1 align="center">react-native-hx</h1>

<p align="center">
  <strong>Write React Native components in typed Haxe.</strong>
</p>

<p align="center">
  <a href="https://github.com/fullofcaffeine/react-native-hx/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/fullofcaffeine/react-native-hx/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue" /></a>
  <a href=".haxerc"><img alt="Tested with Haxe 4.3.7" src="https://img.shields.io/badge/Haxe-4.3.7-ea8220" /></a>
  <a href="package.json"><img alt="Tested with React Native 0.86.2" src="https://img.shields.io/badge/React%20Native-0.86.2-087ea4" /></a>
</p>

<p align="center">
  <a href="#why-use-it">Why</a> ·
  <a href="#what-is-covered">What is covered</a> ·
  <a href="#install">Install</a> ·
  <a href="#limits">Limits</a> ·
  <a href="#development">Development</a>
</p>

react-native-hx tells the [Haxe](https://haxe.org) compiler the exact types of a
small set of [React Native](https://reactnative.dev) components.
[Genes](https://github.com/fullofcaffeine/genes-ts) then writes ordinary TSX that
imports from `react-native`. The library adds no runtime code of its own.

**You write this Haxe:**

```haxe
import genes.react.Element;
import genes.react.JSX.*;
import reactnativehx.Pressable in NativePressable;
import reactnativehx.Pressable.PressEvent;
import reactnativehx.Text in NativeText;

@:genes.reactComponent
function HelloScreen():Element {
  function pressed(_event:PressEvent):Void {
    trace("pressed");
  }
  return <NativePressable accessibilityLabel="Say hello" onPress={pressed}>
    <NativeText>Hello from Haxe</NativeText>
  </NativePressable>;
}
```

**Genes writes this TSX** (from `HelloScreen.tsx`,
formatted with Prettier, without two helper imports):

```tsx
import { Pressable, Text } from "react-native";

export function HelloScreen(): JSX.Element {
  const pressed: (
    _event: import("react-native").GestureResponderEvent,
  ) => void = function (_event: import("react-native").GestureResponderEvent) {
    console.log("src/HelloScreen.hx:10:", "pressed");
  };
  return (
    <Pressable accessibilityLabel="Say hello" onPress={pressed}>
      <Text>Hello from Haxe</Text>
    </Pressable>
  );
}
```

## Why use it

react-native-hx is for Haxe developers who want a mobile application with React
Native, and who want to share typed Haxe code with it.

- **Mistakes stop the build.** Haxe refuses an unknown accessibility role, font
  weight, or callback type. Strict TypeScript then checks the output against
  React Native's own types.
- **The output is ordinary TSX.** You can import a Haxe component in an existing
  React Native or Expo application.
- **There is no wrapper.** Each component is React Native's own component.

## What is covered

| Haxe type                     | What you can do                                                   |
| ----------------------------- | ----------------------------------------------------------------- |
| `reactnativehx.View`          | Group and lay out content                                         |
| `reactnativehx.Text`          | Show text                                                         |
| `reactnativehx.Pressable`     | Handle a press; show a button or checkbox to assistive technology |
| `reactnativehx.TextInput`     | Enter text or a password; control the focus and selection         |
| `reactnativehx.ScrollView`    | Scroll content; choose what a tap does while the keyboard is open |
| `reactnativehx.StyleSheet`    | Create styles from the closed `ViewStyle` and `TextStyle` records |
| `reactnativehx.Accessibility` | Use the reviewed accessibility roles and states                   |

[docs/components.md](docs/components.md) explains the text and scroll controls.
[BuildMain.hx](test/reactnativehx/test/BuildMain.hx) uses each component.

## Install

You need [Haxe](https://haxe.org) 4.3.7, the
[Lix](https://github.com/lix-pm/lix.client) package manager, and the `react`
and `react-native` npm packages. If your project does not use Lix yet, run these
commands in its root directory:

```sh
npm install --global lix
lix scope create
lix install haxe 4.3.7
```

Then install the release tag:

```sh
lix install github:fullofcaffeine/react-native-hx#v0.6.1
```

Lix writes the exact commit to `haxe_libraries/react-native-hx.hxml`. Commit
that file, so that each build uses the same source. Lix also installs the Genes
revision that this library is tested with. Do not install an earlier tag. The
earlier tags do not contain the MIT license.

Save the example above as `src/HelloScreen.hx`. Create `build.hxml`, and then run
`haxe build.hxml`:

```hxml
-lib react-native-hx
-cp src
HelloScreen
-js src-gen/index.tsx
-D genes.ts
-D genes.ts.jsx_import_source=react
-D genes.ts.no_extension
```

Import the component in your React Native or Expo application:

```tsx
import { HelloScreen } from "./src-gen/HelloScreen";

export default function App() {
  return <HelloScreen />;
}
```

## Limits

- The library is before version 1.0. A minor release can change a Haxe type.
- It covers only the components in the table, and only some of their properties.
  It has no images, virtualized lists, or animation.
- It is tested with React Native 0.86.2, Haxe 4.3.7, and Genes 1.39.0.
- The tests prove strict types and an Expo Android bundle. They do not prove
  behavior on a device.
- It is not published on Haxelib or npm.
- It does not join React Native with React DOM or Electron. Your application owns
  navigation, screens, storage, permissions, and Expo configuration.

## Development

Use Node 22.22.0 and pnpm 10.13.1:

```sh
pnpm install --frozen-lockfile
pnpm check
```

The check compiles the Haxe source, applies strict TypeScript, and examines the
generated output. It proves that Haxe refuses wrong roles, styles, and callbacks.
Then it exports a real Expo Android bundle. It needs no Android SDK or device.

- [CONTRIBUTING.md](CONTRIBUTING.md): how to propose a change.
- [SECURITY.md](SECURITY.md): how to report a vulnerability in private.
- [docs/versioning.md](docs/versioning.md): compatibility and release rules.
- [docs/provenance.md](docs/provenance.md): the origin of the source.

## License

[MIT](LICENSE), from version 0.6.1 on. The tags `v0.1.0` to `v0.6.0` contain a
notice that grants no license.
