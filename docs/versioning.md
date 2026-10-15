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

Tag the accepted merge as `v<version>`. Consumers must pin the merge commit,
not a feature branch or a mutable branch name.

Do not remove the GameCarry incubator until GameCarry and Caffeine both pin the
accepted replacement.

## 0.2.0 candidate

This additive minor release introduces `TextInput` and `ScrollView` contracts.
It retains the 0.1.0 React Native and Genes compatibility pins. The new controls
need review and an accepted merge before consumer adoption. Existing extracted
source remains unchanged.

## 0.3.0 candidate

This additive minor release exposes native password masking, correction, and
closed capitalization options on the existing TextInput component. The pinned
Genes, React Native, React, Expo, and TypeScript versions remain unchanged.
Consumer adoption requires an accepted merge and separate device evidence.

## 0.4.0 candidate

This additive minor release exposes the native checkbox role and optional
Boolean checked and disabled accessibility states on Pressable. Mixed state
is intentionally not exposed by this two-state subset. Existing toolchain and
native dependency pins stay unchanged. The native properties describe a control;
consumers still own its state, actions, persistence and device verification.
Consumer adoption waits for review and an accepted merge.

## 0.5.0 candidate

This additive minor release exposes native text focus, blur, selection-change,
controlled selection and autoFocus properties. Focus events remain opaque.
Selection events expose UTF-16 start and end offsets; a controlled caret can
omit end. Existing dependency pins stay unchanged. Consumers own selection,
composition, keyboard layout, commands and persistence. Adoption requires review
and an accepted merge; the host bundle does not prove device interaction.

## 0.6.0 candidate

This additive minor release exposes a nullable callback ref on TextInput and
its native focus and blur methods. React owns attachment and detachment;
consumers must handle null and keep refs outside durable content. Existing
dependency pins stay unchanged. The library adds no wrapper or focus policy.
Consumer adoption requires review and an accepted merge. Native keyboard and
focus behavior still need device evidence in each consumer.
