package;

import reactnativehx.TextInput.TextInputProps;

class Bad {
  static function main():Void {
    final props:TextInputProps = { onChangeText: function(value:Int):Void {} };
  }
}
