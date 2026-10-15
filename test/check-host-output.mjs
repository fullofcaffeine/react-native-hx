import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../build/host/", import.meta.url));

async function files(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const current = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...(await files(current)));
    else result.push(current);
  }
  return result;
}

const outputs = await files(root);
const bundles = outputs.filter((file) => file.endsWith(".js"));
assert.ok(
  bundles.length > 0,
  "Expo did not produce an Android JavaScript bundle",
);

const text = (
  await Promise.all(bundles.map((file) => readFile(file, "utf8")))
).join("\n");
assert.match(text, /proof-screen/);
assert.match(text, /capture-input/);
assert.match(text, /password-input/);
assert.match(text, /capture-scroll/);
assert.match(text, /inspect-action/);
assert.match(text, /checked-option/);
assert.match(text, /Example checked option/);
assert.match(text, /Inspect the selected archive/);

process.stdout.write(
  "Expo bundled the Haxe-authored React Native component tree for Android.\n",
);
