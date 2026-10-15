package;

import reactnativehx.TextInput.TextInputProps;

class Bad {
  static function main():Void {
    final props:TextInputProps = {onSelectionChange: function(value:String):Void {}};
  }
}
