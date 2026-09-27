package reactnativehx;

import genes.react.Node;
import reactnativehx.Style.ViewStyle;

/** Reviewed string options; deprecated native Boolean aliases are intentionally omitted. */
@:ts.type("'always' | 'never' | 'handled'")
enum abstract KeyboardTapPersistence(String) to String {
  final Always = "always";
  final Never = "never";
  final Handled = "handled";
}

/** Scroll container subset. The caller must give the viewport a bounded height. */
@:genes.compilerInternal
@:genes.semanticOnly
typedef ScrollViewProps = {
  @:ts.optional
  final ?children:Node;
  @:ts.optional
  final ?style:ViewStyle;
  @:ts.optional
  final ?contentContainerStyle:ViewStyle;
  @:ts.optional
  final ?keyboardShouldPersistTaps:KeyboardTapPersistence;
  @:ts.optional
  final ?accessibilityLabel:String;
  @:ts.optional
  final ?testID:String;
}

/** Direct native import; layout and keyboard policy remain consumer decisions. */
@:jsRequire("react-native", "ScrollView")
@:genes.jsxComponentProps("reactnativehx.ScrollView.ScrollViewProps")
extern class ScrollView {}
