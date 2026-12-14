import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  presets: ["@pandacss/preset-base", "@pandacss/preset-panda"],
  // リセットは入れない。スライドの地・余白・書体は `@koralle/deck` の `Slide` が持つ。
  preflight: false,
  include: ["./src/**/*.tsx"],
  outdir: "styled-system",
});
