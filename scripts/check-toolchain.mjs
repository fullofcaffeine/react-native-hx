import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";

function commandOutput(command, args = []) {
  return execFileSync(command, args, { encoding: "utf8" }).trim();
}

const packageJson = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);
const lixPackage = JSON.parse(
  await readFile(
    new URL("../node_modules/lix/package.json", import.meta.url),
    "utf8",
  ),
);
const reactPackage = JSON.parse(
  await readFile(
    new URL("../node_modules/react/package.json", import.meta.url),
    "utf8",
  ),
);
const reactNativePackage = JSON.parse(
  await readFile(
    new URL("../node_modules/react-native/package.json", import.meta.url),
    "utf8",
  ),
);
const reactTypesPackage = JSON.parse(
  await readFile(
    new URL("../node_modules/@types/react/package.json", import.meta.url),
    "utf8",
  ),
);
const expoPackage = JSON.parse(
  await readFile(
    new URL("../node_modules/expo/package.json", import.meta.url),
    "utf8",
  ),
);
const babelPresetPackage = JSON.parse(
  await readFile(
    new URL("../node_modules/babel-preset-expo/package.json", import.meta.url),
    "utf8",
  ),
);
const genesDescriptor = await readFile(
  new URL("../haxe_libraries/genes-ts.hxml", import.meta.url),
  "utf8",
);

assert.equal(process.version, "v22.22.0");
assert.equal(packageJson.packageManager, "pnpm@10.13.1");
assert.equal(commandOutput("pnpm", ["--version"]), "10.13.1");
assert.equal(commandOutput("haxe", ["--version"]), "4.3.7");
assert.equal(lixPackage.version, "15.12.4");
assert.equal(commandOutput("lix", ["--version"]), "15.12.2");
assert.equal(commandOutput("tsc", ["--version"]), "Version 6.0.3");
assert.equal(reactPackage.version, "19.2.3");
assert.equal(reactTypesPackage.version, "19.2.4");
assert.equal(reactNativePackage.version, "0.86.2");
assert.equal(expoPackage.version, "57.0.12");
assert.equal(babelPresetPackage.version, "57.0.6");
assert.match(genesDescriptor, /c9a406bd4c9308fcb806c5033b40ffb3951d3624/);
assert.match(genesDescriptor, /-D genes-ts=1\.39\.0/);

process.stdout.write(
  "Pinned Node, Haxe, Genes, TypeScript, React Native, and Expo passed.\n",
);
