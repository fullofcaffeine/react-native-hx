package reactnativehx;

import reactnativehx.Style.TextStyle;

/** Native capitalization modes. This controls input assistance, not validation. */
@:ts.type("'none' | 'sentences' | 'words' | 'characters'")
enum abstract TextCapitalization(String) to String {
  final None = "none";
  final Sentences = "sentences";
  final Words = "words";
  final Characters = "characters";
}

/** Native focus events stay opaque until a consumer needs a particular field. */
@:ts.type("import('react-native').FocusEvent")
extern class TextFocusEvent {}

/** Native blur callback; no DOM event or application state is introduced. */
@:ts.type("import('react-native').BlurEvent")
extern class TextBlurEvent {}

/** Native offsets use JavaScript UTF-16 units. Both endpoints are present in events. */
typedef TextSelection = {
  final start:Int;
  final end:Int;
}

/** A controlled caret can omit end; React Native then uses start for both endpoints. */
@:genes.compilerInternal
@:genes.semanticOnly
typedef TextSelectionRange = {
  final start:Int;
  @:ts.optional
  final ?end:Int;
}

/** Narrow read surface of the exact native selection event. */
@:ts.type("import('react-native').TextInputSelectionChangeEvent")
extern class TextSelectionEvent {
  final nativeEvent:{final selection:TextSelection;};
}

/** Controlled text entry subset. The native component owns input events and editing. */
@:genes.compilerInternal
@:genes.semanticOnly
typedef TextInputProps = {
  /** Receives the mounted native input, or null when React detaches the ref. */
  @:ts.optional
  final ?ref:Null<TextInput>->Void;
  @:ts.optional
  final ?value:String;
  @:ts.optional
  final ?onChangeText:String->Void;
  @:ts.optional
  final ?autoFocus:Bool;
  @:ts.optional
  final ?onFocus:TextFocusEvent->Void;
  @:ts.optional
  final ?onBlur:TextBlurEvent->Void;
  @:ts.optional
  final ?onSelectionChange:TextSelectionEvent->Void;
  @:ts.optional
  final ?selection:TextSelectionRange;
  @:ts.optional
  final ?multiline:Bool;
  @:ts.optional
  final ?editable:Bool;
  /** Obscures native input display; it does not secure application storage. */
  @:ts.optional
  final ?secureTextEntry:Bool;
  @:ts.optional
  final ?autoCorrect:Bool;
  @:ts.optional
  final ?autoCapitalize:TextCapitalization;
  @:ts.optional
  final ?placeholder:String;
  @:ts.optional
  final ?accessibilityLabel:String;
  @:ts.optional
  final ?style:TextStyle;
  @:ts.optional
  final ?testID:String;
}

/** Direct native import; consumers own validation, persistence, and keyboard layout. */
@:jsRequire("react-native", "TextInput")
@:genes.jsxComponentProps("reactnativehx.TextInput.TextInputProps")
extern class TextInput {
  /** Requests native focus; platform keyboard behavior remains native-owned. */
  function focus():Void;
  /** Removes focus from this native input. */
  function blur():Void;
}
