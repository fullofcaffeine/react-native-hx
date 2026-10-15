package reactnativehx;

/** Reviewed React Native accessibility roles used by the first mobile slice. */
@:ts.type("'button' | 'checkbox' | 'header' | 'text'")
enum abstract AccessibilityRole(String) to String {
  final Button = "button";
  final Checkbox = "checkbox";
  final Header = "header";
  final Text = "text";
}

/** Boolean checked state for two-state native controls; mixed state is not exposed. */
typedef AccessibilityState = {
  @:ts.optional
  final ?checked:Bool;
  @:ts.optional
  final ?disabled:Bool;
}
