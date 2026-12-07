import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { renderDeck } from "@koralle/deck/pdf";

import { deck } from "./index";
import { slides } from "./slides";

const out = "dist/ginza-js-2026-12-09.pdf";

// プレビューと同じ Panda の出力を渡す。ここが空だとクラス名だけが付いて
// スライドが素の HTML になる（プレビューと改行位置が食い違う）。
const css = await readFile("dist/panda.css", "utf-8");

// takumi は画像を fetch しないので、`preview/` の画像のバイト列を渡す。
// `src` はスライド側の img と同じ（Vite の root は preview/）。
const pdf = await renderDeck({
  deck,
  slides,
  css: [css],
  images: [
    {
      src: "/koralle.png",
      data: async () => await readFile("preview/koralle.png"),
    },
    {
      src: "/environment-api.png",
      data: async () => await readFile("preview/environment-api.png"),
    },
    {
      src: "/vite-environments.png",
      data: async () => await readFile("preview/vite-environments.png"),
    },
    {
      src: "/takumi.png",
      data: async () => await readFile("preview/takumi.png"),
    },
  ],
});

await mkdir(path.dirname(out), { recursive: true });

await writeFile(out, pdf);

console.log(`wrote ${out} (${slides.length} slides)`);
