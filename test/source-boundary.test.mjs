import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../src/reactnativehx/", import.meta.url));
const expected = [
  "Accessibility.hx",
  "Pressable.hx",
  "Style.hx",
  "StyleSheet.hx",
  "Text.hx",
  "View.hx",
];
const expectedHashes = new Map([
  [
    "Accessibility.hx",
    "a5270614feaa155817a670008d70c4cffab220c99630179e4b74ca4b1172bae5",
  ],
  [
    "Pressable.hx",
    "8d9b6d971f4509af4372562e94f00a356fc2aea242450a78f33134c9e3c81af5",
  ],
  [
    "Style.hx",
    "7ccdf132cf07d7dd7b2a856249b0730e71bf5e7b227e6b53c1697a6cd9b47551",
  ],
  [
    "StyleSheet.hx",
    "86f1c709c9e2f7d53a7bd4dda6ae1928ab0e92c2721ca2267f3196e86b03663b",
  ],
  [
    "Text.hx",
    "792c87be68803967592e68f4b0985526562ab5c38ce5c168289997e2582cfab9",
  ],
  [
    "View.hx",
    "4ff69def77e6e9d568368f2aaceb8b723a1878511e97690554a5134841f42206",
  ],
]);

test("the extracted source remains the reviewed neutral surface", async () => {
  const additions = ["ScrollView.hx", "TextInput.hx"];
  assert.deepEqual(
    (await readdir(root)).sort(),
    [...expected, ...additions].sort(),
  );
  const sourceFiles = await Promise.all(
    expected.map(async (name) => {
      const source = await readFile(path.join(root, name), "utf8");
      assert.equal(
        createHash("sha256").update(source).digest("hex"),
        expectedHashes.get(name),
        `${name} differs from the reviewed extraction`,
      );
      return source;
    }),
  );
  for (const name of additions)
    sourceFiles.push(await readFile(path.join(root, name), "utf8"));
  const source = sourceFiles.join("\n");

  assert.doesNotMatch(
    source,
    /\bDynamic\b|\bAny\b|\buntyped\b|\bReflect\b|\bcast\b|gamecarry|caffeine/i,
  );
  assert.match(source, /@:jsRequire\("react-native", "View"\)/);
  assert.match(source, /@:jsRequire\("react-native", "Text"\)/);
  assert.match(source, /@:jsRequire\("react-native", "Pressable"\)/);
  assert.match(source, /@:jsRequire\("react-native", "StyleSheet"\)/);
});
