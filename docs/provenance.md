# Source provenance

react-native-hx began as a product-neutral incubator in GameCarry. The
repository owner authorized this private extraction through Bead `gc-ea7.2`.

## Accepted source

- Repository: `https://github.com/fullofcaffeine/gamecarry`
- Revision: `38613833ac261e417a6001ef67370431cecd1b8d`
- Path: `packages/react-native-hx`
- Git tree: `a9b4ac972195f3d4db43a9f5cd0af097329c6b2c`
- Reproducible Git archive SHA-256: `bb60d5c1c73849c6afac2e3a24f52b27abcdaa7f2226a30a6e983f884781ca47`
- Package: `@gamecarry/react-native-hx` version `0.0.0`, private
- Source license: no public redistribution grant
- Current license: the owner later selected the MIT license. See `LICENSE`.

The initial extraction kept five source modules byte-identical. `Style.hx` changes one
documentation sentence to remove a GameCarry product name. Its types and
generated output do not change.

| Source file                                       | SHA-256                                                            |
| ------------------------------------------------- | ------------------------------------------------------------------ |
| `src/reactnativehx/Accessibility.hx`              | `a5270614feaa155817a670008d70c4cffab220c99630179e4b74ca4b1172bae5` |
| `src/reactnativehx/Pressable.hx`                  | `8d9b6d971f4509af4372562e94f00a356fc2aea242450a78f33134c9e3c81af5` |
| `src/reactnativehx/Style.hx` (GameCarry source)   | `cb35760990cee83146ca425df43b870d8ea44d31c75567daed5af153cb17a8bc` |
| `src/reactnativehx/Style.hx` (neutral extraction) | `7ccdf132cf07d7dd7b2a856249b0730e71bf5e7b227e6b53c1697a6cd9b47551` |
| `src/reactnativehx/StyleSheet.hx`                 | `86f1c709c9e2f7d53a7bd4dda6ae1928ab0e92c2721ca2267f3196e86b03663b` |
| `src/reactnativehx/Text.hx`                       | `792c87be68803967592e68f4b0985526562ab5c38ce5c168289997e2582cfab9` |
| `src/reactnativehx/View.hx`                       | `4ff69def77e6e9d568368f2aaceb8b723a1878511e97690554a5134841f42206` |

From GameCarry, this command reproduces the archive digest:

```sh
git archive --format=tar 38613833ac261e417a6001ef67370431cecd1b8d packages/react-native-hx
```

GameCarry introduced the source in commit
`eab465f954e807fb4e0548f3cd44729cb2ff9bac`.

## Pinned extraction toolchain

| Tool or native package | Version or revision                        |
| ---------------------- | ------------------------------------------ |
| Node                   | `22.22.0`                                  |
| pnpm                   | `10.13.1`                                  |
| Haxe                   | `4.3.7`                                    |
| Lix npm package        | `15.12.4`                                  |
| Lix CLI identity       | `15.12.2`                                  |
| Genes package          | `genes-ts` `1.39.0`                        |
| Genes revision         | `c9a406bd4c9308fcb806c5033b40ffb3951d3624` |
| helder.set             | `0.3.1`                                    |
| TypeScript             | `6.0.3`                                    |
| React                  | `19.2.3`                                   |
| React types            | `19.2.4`                                   |
| React Native           | `0.86.2`                                   |
| Expo host tracer       | `57.0.12`                                  |
| Expo Babel preset      | `57.0.6`                                   |

The repository bootstrap and host fixture are extraction changes. They are not
part of the accepted GameCarry subtree. Product policy remains in consumers.

## Text capture addition

Task `rnhx-ybs` adds authored bindings in this library. Caffeine task
`caffeine-g8z.10` supplies the concrete consumer need: editable text inside a
scrollable mobile capture screen. No Caffeine source or product policy is copied.

The property types come from the pinned React Native 0.86.2 declarations:
`Libraries/Components/TextInput/TextInput.d.ts` and
`Libraries/Components/ScrollView/ScrollView.d.ts`. Strict generated TypeScript
checks the selected subset against those declarations. Native defaults and
behavior remain with React Native. At that release, the original extraction hashes still applied
to the original six modules; the two new modules were separately authored.

## Checkbox accessibility addition

Task `rnhx-ufj` extends the original Accessibility and Pressable modules.
The original extraction hashes above remain historical evidence. The current
source-boundary test checks the evolved hashes below and retains the unchanged
hashes for the other extracted modules.

The selected properties come from React Native 0.86.2
`Libraries/Components/View/ViewAccessibility.d.ts`. The native checked field
also supports mixed state; this binding exposes only the Boolean subset needed
for two-state controls. Optional absence remains distinct from false.
Caffeine task `caffeine-g8z.10.4` owns the consumer need and product behavior.

| Evolved source     | SHA-256                                                            |
| ------------------ | ------------------------------------------------------------------ |
| `Accessibility.hx` | `73aae73b9e1dd6821a5b59f4ad2a3888d9e36327dd1979ff9096258dbdb933f9` |
| `Pressable.hx`     | `82e50d1745106b6f8fc07d1fb7b61acd25859486d9cb7aaa8ac28202c75b0a83` |

## Text focus and selection addition

Task `rnhx-azm` adds properties to the separately authored TextInput binding.
Caffeine task `caffeine-g8z.10.4` needs an active-block toolbar and focus after
insertion. React Native 0.86.2 owns the declarations in
`Libraries/Components/TextInput/TextInput.d.ts` and
`Libraries/Types/CoreEventTypes.d.ts`. The binding names the exported native
event types directly. It contains no DOM adapter or product policy.
