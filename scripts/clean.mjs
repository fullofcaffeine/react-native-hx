import { rm } from "node:fs/promises";

await Promise.all(
  ["../build/", "../src-gen/"].map((directory) =>
    rm(new URL(directory, import.meta.url), {
      force: true,
      recursive: true,
    }),
  ),
);
