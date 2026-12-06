import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { renderDeck } from "@koralle/deck/pdf";

import { deck } from "./index";
import { slides } from "./slides";

const out = "dist/ginza-js-2026-12-09.pdf";

// プレビューと同じ Panda の出力を渡す。ここが空だとクラス名だけが付いて
// スライドが素の HTML になる（プレビューと改行位置が食い違う）。
const css = await readFile("dist/panda.css", "utf-8");

const pdf = await renderDeck({ deck, slides, css: [css] });

await mkdir(path.dirname(out), { recursive: true });

await writeFile(out, pdf);

console.log(`wrote ${out} (${slides.length} slides)`);
