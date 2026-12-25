# Text and scroll controls

These notes add detail to the component table in the [README](../README.md).

## Text entry and scrolling

`TextInput` accepts a string value and a `String -> Void` change callback. It
also supports multiline and editable flags, placeholder text, an accessibility
label, a test identifier, and the existing text-style subset.

`ScrollView` accepts children, viewport and content styles, an accessibility
label, and a test identifier. `KeyboardTapPersistence` selects `Always`,
`Never`, or `Handled`. Deprecated Boolean aliases are outside this subset.
The consumer must provide a bounded viewport and choose its keyboard layout.

This part of a component uses both controls:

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
on a device. `TextInput` also supports a callback ref, the `focus` and `blur`
methods, and focus, blur, and selection events. Submission events, virtualized
lists, and automatic keyboard layout are not supported.

The pinned Genes compiler can widen an inline enum literal when it extracts
nested JSX props into a temporary object. The example uses a typed local value
to preserve the closed union. This compiler limitation remains separate from
the binding contract; no generated output or native types are weakened.

## Password input options

`secureTextEntry` and `autoCorrect` are optional Boolean props.
`TextCapitalization` selects `None`, `Sentences`, `Words`, or `Characters` for
`autoCapitalize`. Omitted props retain React Native defaults.

```haxe
import reactnativehx.TextInput in NativeTextInput;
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
