package;

import reactnativehx.TextInput.TextInputProps;

class Bad {
  static function main():Void {
    final props:TextInputProps = {onFocus: function(value:String):Void {}};
  }
}
