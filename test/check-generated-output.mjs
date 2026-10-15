import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const proof = await readFile(
  new URL("../src-gen/reactnativehx/test/BuildMain.tsx", import.meta.url),
  "utf8",
);

const nativeImport = proof.match(/import \{([^}]+)\} from "react-native"/);
assert.ok(
  nativeImport,
  "The fixture must import the official native components",
);
assert.deepEqual(
  nativeImport[1]
    .split(",")
    .map((name) => name.trim())
    .sort(),
  ["Pressable", "ScrollView", "StyleSheet", "Text", "TextInput", "View"],
);
assert.match(proof, /export function ProofScreen\(\): JSX\.Element/);
assert.match(
  proof,
  /const inspect: \(\(_event: import\('react-native'\)\.GestureResponderEvent\) => void\) = function/,
);
assert.match(proof, /<ScrollView/);
assert.match(proof, /<TextInput/);
assert.match(
  proof,
  /const keyboardTaps: 'always' \| 'never' \| 'handled' = "handled"/,
);
assert.match(proof, /keyboardShouldPersistTaps=/);
assert.match(
  proof,
  /<TextInput selection=\{\{"start": 0\}\} secureTextEntry(?:=\{true\})?\s/,
);
assert.match(proof, /autoCorrect=\{false\}/);
assert.match(proof, /autoCapitalize=\{capitalization\}/);
assert.match(
  proof,
  /const capitalization: 'none' \| 'sentences' \| 'words' \| 'characters' = "none"/,
);
assert.match(proof, /value: string/);
assert.match(proof, /accessibilityRole="header"/);
assert.match(proof, /accessibilityRole="button"/);
assert.match(proof, /accessibilityRole="checkbox"/);
assert.match(
  proof,
  /accessibilityState=\{\{"checked": true, "disabled": false\}\}/,
);
assert.doesNotMatch(proof, /\bany\b|\bDynamic\b|unsafeCast|gamecarry/i);

process.stdout.write("React Native Haxe imports and props are exact.\n");

assert.match(proof, /autoFocus/);
assert.match(proof, /import\('react-native'\)\.FocusEvent/);
assert.match(proof, /import\('react-native'\)\.BlurEvent/);
assert.match(proof, /import\('react-native'\)\.TextInputSelectionChangeEvent/);
assert.match(
  proof,
  /event\.nativeEvent\.selection\.end - event\.nativeEvent\.selection\.start/,
);
assert.match(proof, /selection=\{\{"start": 1, "end": 3\}\}/);

assert.match(proof, /let input: TextInput \| null = null/);
assert.match(proof, /value: TextInput \| null/);
assert.match(proof, /<TextInput ref=\{bindInput\}/);
assert.match(proof, /input\.focus\(\)/);
assert.match(proof, /input\.blur\(\)/);
