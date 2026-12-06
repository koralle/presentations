import { Slide } from "@koralle/deck";

import { css } from "../styled-system/css";

// 仮のスライド。発表内容に差し替える。
// 1要素 = 1ページ。`Slide` を並べるだけで改ページされる。
// スタイルは Panda の `css()`。クラス名なので PDF にも効く（`panda cssgen` の
// 出力を `pdf.tsx` が `renderDeck` に渡している）。
// 色は `SLIDE_THEME.muted`（#5f6470）と同じ値。
const styles = {
  date: css({ color: "#5f6470", fontSize: "20px", margin: "0" }),
  heading: css({ fontSize: "44px", margin: "0" }),
  lead: css({ color: "#5f6470", fontSize: "28px", margin: "0" }),
  list: css({
    fontSize: "28px",
    lineHeight: "1.6",
    margin: "0",
    paddingLeft: "40px",
  }),
  body: css({ fontSize: "28px", margin: "0" }),
  title: css({ fontSize: "64px", margin: "0" }),
};

export const slides = [
  <Slide key="cover" align="start">
    <h1 className={styles.title}>Ginza.js 2026-12-09</h1>
    <p className={styles.lead}>タイトル未定</p>
    <p className={styles.date}>2026-12-09</p>
  </Slide>,

  <Slide key="pipeline">
    <h2 className={styles.heading}>仕組み</h2>
    <ul className={styles.list}>
      <li>スライドは JSX(`Slide`)で書く</li>
      <li>takumi-pdf がレイアウトして PDF を作る</li>
      <li>ヘッドレスブラウザを起動しない</li>
      <li>文字は選択できる(ベクタ + サブセット埋め込み)</li>
    </ul>
  </Slide>,

  <Slide key="next">
    <h2 className={styles.heading}>ここから</h2>
    <p className={styles.body}>
      pnpm --filter ginza-js-2026-12-09 pdf で dist/ に PDF が出る
    </p>
  </Slide>,
];
