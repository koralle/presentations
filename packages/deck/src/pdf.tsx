// 自動ランタイムの固定については `src/index.tsx` の先頭コメント参照。
// @jsxRuntime automatic
import { readFile } from "node:fs/promises";
import path from "node:path";

import type { FontSubset } from "@takumi-rs/helpers";
import type { ReactNode } from "react";
import { render } from "takumi-pdf";
import type { ImagesInput, PdfMetadata, RenderOptions } from "takumi-pdf";

import {
  CODE_FONT_FAMILY,
  DEFAULT_FONT_FACES,
  DEFAULT_FONT_FAMILY,
  SLIDE_SIZE,
  SLIDE_THEME,
} from "./index";
import type { DeckMeta } from "./index";

/**
 * PDF を作る側の入口。`@koralle/deck` 本体はブラウザからも読めるようにして
 * あるので、ネイティブモジュール(takumi-pdf)に依存する処理はこのファイルに隔離する。
 */

export interface RenderDeckOptions {
  deck: DeckMeta;
  slides: readonly ReactNode[];
  /** ページサイズ。既定は {@link SLIDE_SIZE}。 */
  size?: { width: number; height: number };
  /** フォント。既定は `packages/deck/fonts` にある {@link DEFAULT_FONT_FACES}。 */
  fonts?: FontSubset[];
  /** ページの外側の余白(px)。スライドは全面に塗るので既定は 0。 */
  margin?: number;
  /** 既定の言語。 */
  lang?: string;
  /** スライド内 `img` の `src` に対応する画像のバイト列。takumi は fetch しないので呼び出し側で読む。 */
  images?: ImagesInput;
  /**
   * 追加の CSS。プレビューと同じ CSS を渡すと改行位置が一致する。
   * Panda を使うデッキは `panda cssgen` の出力をここに渡す。
   */
  css?: readonly string[];
}

const FONT_DIR = path.join(import.meta.dirname, "..", "fonts");

/** 1 つのフェイスで全コードポイントを賄う（`@font-face` の unicode-range 分割はしない）。 */
const FULL_RANGE: [number, number][] = [[0, 0x10_ff_ff]];

/**
 * takumi の UA スタイルシートは `code` / `pre` に等幅を当てず、リンクにも下線を引かない。
 * 明示的に当てる。プレビュー側は同じ指定が `fonts.css` にある。
 *
 * `@layer base` に入れるのは、レイヤー無しの指定がレイヤー付きの指定に必ず勝つため。
 * Panda のユーティリティは `@layer utilities` にあり、ここを外すと `p` の 20px が
 * スライドの `css({ fontSize })` を上書きして PDF だけ大きくなる。この指定自体は
 * takumi の UA(18px)より後に来るので 20px はそのまま効く。
 */
const BASE_CSS = `
@layer base {
  pre, code, kbd, samp { font-family: ${CODE_FONT_FAMILY}; }
  p { font-size: 20px; }
  a {
    color: ${SLIDE_THEME.link};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
`;

/**
 * 既定のフォントをリポジトリ同梱のファイルから読む。ビルドにネットワークは要らない。
 * プレビュー（`fonts.css`）と同じバイト列なので、改行位置が両者で食い違わない。
 */
const defaultFonts = (): FontSubset[] =>
  DEFAULT_FONT_FACES.map(({ family, file, weight }) => ({
    name: family,
    key: `${file}:${weight}`,
    weight,
    style: "normal",
    unicodeRange: FULL_RANGE,
    data: async () => {
      const bytes = await readFile(path.join(FONT_DIR, file));

      return Uint8Array.from(bytes).buffer;
    },
  }));

/**
 * スライドを PDF のバイト列にする。
 *
 * フォントは既定でこのリポジトリのファイル（`packages/deck/fonts`）を使う。
 * Google Fonts など別のフォントにしたいときは `fonts` に渡す。
 */
export const renderDeck = async ({
  deck,
  slides,
  size = SLIDE_SIZE,
  fonts,
  images,
  margin = 0,
  lang = "ja",
  css,
}: RenderDeckOptions): Promise<Uint8Array> => {
  const resolvedFonts = fonts ?? defaultFonts();
  const metadata: PdfMetadata = { creator: "takumi-pdf" };

  if (deck.title !== undefined && deck.title !== "") {
    metadata.title = deck.title;
  }

  if (deck.author !== undefined) {
    metadata.authors = [deck.author];
  }

  if (deck.date !== undefined) {
    metadata.creationDate = deck.date;
  }

  const options: RenderOptions = {
    size,
    margin,
    fonts: resolvedFonts,
    css: [BASE_CSS, ...(css ?? [])],
    lang,
    metadata,
  };

  if (images !== undefined) {
    options.images = images;
  }

  return await render(
    <main style={{ display: "block", fontFamily: DEFAULT_FONT_FAMILY }}>
      {slides}
    </main>,
    options
  );
};
