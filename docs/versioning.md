# Version and release policy

react-native-hx uses semantic versions. The library stays before version 1.0
until two consumers complete migration and one additive API change passes
review.

## Compatibility

- A patch release corrects documentation, tests, or behavior without changing
  an authored Haxe type.
- A minor release can add a React Native API or change a pre-1.0 Haxe type.
- Every API addition needs a real consumer and focused native evidence.
- Each release states the exact supported React Native and Genes versions.

The first package version is `react-native-hx` `0.1.0`. It supports React
Native 0.86.2 and Genes 1.39.0 at the revisions in `docs/provenance.md`.

## Release admission

A release needs this evidence on one unchanged commit:

1. Haxe compilation passes with the pinned Genes revision.
2. Strict TypeScript checking passes with `skipLibCheck` disabled.
3. Generated-output tests prove exact native imports and prop types.
4. Negative Haxe fixtures reject unreviewed roles, styles, and callbacks.
5. A real React Native or Expo host proves the generated component tree.
6. A clean checkout recovers dependencies and passes `pnpm check`.
7. The pull request records agent ownership and exact local evidence.

Before the merge, set the new version in `package.json`, `haxelib.json`, this
document, and the install command in `README.md`. Then tag the accepted merge as
`v<version>`. Consumers must pin the merge commit or its release tag, not a
feature branch or a mutable branch name.

The library is not published on npm. `package.json` keeps `"private": true` to
prevent an accidental `npm publish`.

## 0.2.0

This additive minor release introduces `TextInput` and `ScrollView` contracts.
It retains the 0.1.0 React Native and Genes compatibility pins. Existing
extracted source remains unchanged.

## 0.3.0

This additive minor release exposes native password masking, correction, and
closed capitalization options on the existing TextInput component. The pinned
Genes, React Native, React, Expo, and TypeScript versions remain unchanged.
Consumers need separate device evidence.

## 0.4.0

This additive minor release exposes the native checkbox role and optional
Boolean checked and disabled accessibility states on Pressable. Mixed state
is intentionally not exposed by this two-state subset. Existing toolchain and
native dependency pins stay unchanged. The native properties describe a control;
consumers still own its state, actions, persistence and device verification.

## 0.5.0

This additive minor release exposes native text focus, blur, selection-change,
controlled selection and autoFocus properties. Focus events remain opaque.
Selection events expose UTF-16 start and end offsets; a controlled caret can
omit end. Existing dependency pins stay unchanged. Consumers own selection,
composition, keyboard layout, commands and persistence. The
host bundle does not prove device interaction.

## 0.6.0

This additive minor release exposes a nullable callback ref on TextInput and
its native focus and blur methods. React owns attachment and detachment;
consumers must handle null and keep refs outside durable content. Existing
dependency pins stay unchanged. The library adds no wrapper or focus policy.
Native keyboard and focus behavior still need device evidence in each consumer.

## 0.6.1

This patch release is the first release under the MIT license. The earlier tags
contain a notice that grants no license, so use version 0.6.1 or later. It does
not change an authored Haxe type or a direct dependency. The lock file selects
newer indirect packages that fix known vulnerabilities.
