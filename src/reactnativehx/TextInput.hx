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

/** Controlled text entry subset. The native component owns input events and editing. */
@:genes.compilerInternal
@:genes.semanticOnly
typedef TextInputProps = {
  @:ts.optional
  final ?value:String;
  @:ts.optional
  final ?onChangeText:String->Void;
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
extern class TextInput {}
