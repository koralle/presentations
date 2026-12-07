import {
  CenterLayout,
  Code,
  ContentLayout,
  ImageRightLayout,
  Slide,
} from "@koralle/deck";
import type { ReactNode } from "react";

import { css } from "../styled-system/css";

// 仮のスライド。発表内容に差し替える。
// 1要素 = 1ページ。`Slide` を並べるだけで改ページされる。
// スタイルは Panda の `css()`。クラス名なので PDF にも効く（`panda cssgen` の
// 出力を `pdf.tsx` が `renderDeck` に渡している）。
// 色は `SLIDE_THEME.muted`（#5f6470）と同じ値。
const styles = {
  muted: css({ color: "#5f6470", fontSize: "20px", margin: "0" }),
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

  // 自己紹介。アバターと箇条書きを左右に置く。
  intro: css({
    alignItems: "center",
    display: "grid",
    gap: "56px",
    gridTemplateColumns: "280px 1fr",
    height: "100%",
  }),
  profile: css({
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  }),
  // 枠線は `SLIDE_THEME.codeBorder` と同じ値。
  avatar: css({
    border: "1px solid #e3e5ea",
    borderRadius: "50%",
    height: "220px",
    width: "220px",
  }),
  name: css({ fontSize: "32px", fontWeight: "700", margin: "0" }),
  bullets: css({
    display: "flex",
    flexDirection: "column",
    fontSize: "24px",
    gap: "18px",
    listStyle: "none",
    margin: "0",
    padding: "0",
  }),
  bullet: css({
    alignItems: "flex-start",
    display: "flex",
    gap: "0.55em",
    lineHeight: "1.55",
  }),
  // `::marker` の縦位置がブラウザと takumi で揃わないので自前で描く。
  dot: css({
    background: "#111111",
    borderRadius: "50%",
    flexShrink: "0",
    height: "0.35em",
    marginTop: "0.58em",
    width: "0.35em",
  }),

  // 「何が足りないのか？」の 2 段組み。見出しとリストの間隔を広げる。
  sections: css({ display: "flex", flexDirection: "column", gap: "40px" }),
  section: css({ display: "flex", flexDirection: "column", gap: "16px" }),
  sectionHeading: css({ fontSize: "28px", fontWeight: "700", margin: "0" }),
  sectionList: css({
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    lineHeight: "1.7",
    listStyle: "none",
    margin: "0",
    padding: "0",
  }),

  // 「Environment APIってなんだっけ」の本文と図。
  conceptBody: css({ display: "flex", flexDirection: "column", gap: "48px" }),
  conceptImage: css({
    display: "block",
    height: "340px",
    margin: "0 auto",
    width: "auto",
  }),

  // 本文と出典を左右に分けず、左カラムの上下端いっぱいに置く。
  splitBody: css({
    display: "flex",
    flexDirection: "column",
    height: "100%",
    justifyContent: "space-between",
  }),
};

// リストの黒丸。`list-style` のマーカーは takumi が描かないので自前で置く。
const BulletItem = ({ children }: { children: ReactNode }) => (
  <li className={styles.bullet}>
    <span aria-hidden className={styles.dot} />
    <span>{children}</span>
  </li>
);

export const slides = [
  <Slide key="cover" align="start">
    <h1 className={styles.title}>Ginza.js 2026-12-09</h1>
    <p className={styles.lead}>タイトル未定</p>
    <p className={styles.muted}>2026-12-09</p>
  </Slide>,

  <Slide key="self-introduction">
    <ContentLayout heading={<>自己紹介</>}>
      <div className={styles.intro}>
        <div className={styles.profile}>
          <img
            src="/koralle.png"
            alt="koralle のプロフィール画像"
            className={styles.avatar}
          />
          <h3 className={styles.name}>koralle</h3>
        </div>

        <ul className={styles.bullets}>
          <li className={styles.bullet}>
            <span aria-hidden className={styles.dot} />
            <span>
              X:{" "}
              <a href="https://x.com/koralle_tech" target="_blank">
                koralle_tech
              </a>
            </span>
          </li>
          <li className={styles.bullet}>
            <span aria-hidden className={styles.dot} />
            <span>
              GitHub:{" "}
              <a href="https://github.com/koralle" target="_blank">
                koralle
              </a>
            </span>
          </li>
          <li className={styles.bullet}>
            <span aria-hidden className={styles.dot} />
            <span>フロントエンドエンジニア</span>
          </li>
          <li className={styles.bullet}>
            <span aria-hidden className={styles.dot} />
            <span>
              ここ2年半くらいは Frontend Enabling っぽいことをやってる（多分）
            </span>
          </li>
          <li className={styles.bullet}>
            <span aria-hidden className={styles.dot} />
            <span>
              <a href="https://yamada-ui.com" target="_blank">
                Yamada UI
              </a>{" "}
              のメンテナ
            </span>
          </li>
          <li className={styles.bullet}>
            <span aria-hidden className={styles.dot} />
            <span>
              最近よく使うハーネスは{" "}
              <a href="https://pi.dev/" target="_blank">
                Pi Coding Agent
              </a>
            </span>
          </li>
        </ul>
      </div>
    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>注意事項</>}>
      <ul>
        <BulletItem>
          今日は私がReact
          (JSX)でスライドを作れるようにした仕組みについて話します。
        </BulletItem>
        <BulletItem>
          安定版がリリースされてないツールや実験的なAPIを使用しています。
          <br />
          そのため、アイデアをパクってもらう分には全然構いませんが私は責任を取れません。
        </BulletItem>
      </ul>
    </ContentLayout>
  </Slide>,

  <Slide key="pipeline">
    <CenterLayout>Slidev って便利ですよね。</CenterLayout>
  </Slide>,

  <Slide key="pipeline">
    <CenterLayout>でも自分は React (JSX) でスライドを作りたい</CenterLayout>
  </Slide>,

  <Slide key="pipeline">
    <CenterLayout>
      <a href="https://takumi.kane.tw/docs/pdf" target="_blank">
        takumi-pdf
      </a>{" "}
      を使えば、JSXからPDFが生成できる
    </CenterLayout>
  </Slide>,
  <Slide key="what-is-takumi-pdf">
    <ContentLayout heading={<>takumi-pdf</>}>
      <p></p>

      <Code title="slide.tsx" lang="tsx">
        {`
          import { render } from "takumi-pdf";
          import { writeFile } from "node:fs/promises";

          const pdf = await render(
            <main>
              <h1>Invoice 1042</h1>
              <p>Total: $1,290</p>
            </main>,
          );

          await writeFile("invoice.pdf", pdf);
        `}
      </Code>
    </ContentLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      あとは <code>tsx slide.tsx</code> を実行するだけでJSXからPDFが作れる
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>でも自分のケースでは tsx だと一つ課題があった</CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>あることに気付く</CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      tsxがJSXをNode.js上で実行できる形に変換できるなら、
      <br />
      Viteでも同じことができるのでは？
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>でもただViteで変換するだけでは足りない。</CenterLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>何が足りないのか？</>}>
      <div className={styles.sections}>
        <section className={styles.section}>
          <h3 className={styles.sectionHeading}>tsxの場合</h3>
          <ul className={styles.sectionList}>
            <BulletItem>
              JSXをNode.jsが解釈できる形に変換した上でそのまま実行できる。
            </BulletItem>
          </ul>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionHeading}>Viteの場合</h3>
          <ul className={styles.sectionList}>
            <BulletItem>そのままだと「変換する」だけで終わり。</BulletItem>
            <BulletItem>
              変換したJSXをPDFにする処理をNode.js上で実行できる形にできても、実際に実行はできない。
            </BulletItem>
            <BulletItem>
              平たく言えば「コンパイルしたプログラムを実際に実行するステップ」が足りない（
              <code>vite slide.tsx</code>ができない）。
            </BulletItem>
          </ul>
        </section>
      </div>
    </ContentLayout>
  </Slide>,

  <Slide>
    <CenterLayout>Viteのある機能を使ってこの課題を突破します</CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>ModuleRunner API</CenterLayout>
  </Slide>,

  <Slide key="what_is_environment-api_1">
    <ContentLayout heading={<>前提：Environment APIって何</>}>
      <div className={styles.conceptBody}>
        <ul className={styles.sectionList}>
          <BulletItem>
            本番の実行環境（ブラウザ / Node / Edge
            /…）ごとにコードの扱いを分け、それらのコードを手元の開発環境で再現する仕組み
          </BulletItem>
          <BulletItem>
            全く同じファイルでも、実行環境ごとに別々のモジュールとして変換し、管理する
          </BulletItem>
          <BulletItem>アプリケーション開発者は直接触る機会が少ない</BulletItem>
          <BulletItem>「Environment API」というAPIの実体があるわけではなく、仕組みの総称</BulletItem>
        </ul>
        <img
          src="/environment-api.png"
          alt="同じソースファイルを Vite Dev Server が環境ごとに変換し、実行環境へ渡す図"
          className={styles.conceptImage}
        />
      </div>
    </ContentLayout>
  </Slide>,

  // 図は https://ja.vite.dev/guide/api-environment の SVG を PNG にしたもの。
  // takumi は SVG 内の <text> を描かない(実測: 図のラベルが消える)ので PNG を使う。
  <Slide key="what_is_environment-api_2" padding={0}>
    <ImageRightLayout
      heading={<>ModuleRunner API</>}
      src="/vite-environments.png"
      alt="Vite の Environment API の関係図"
    >
      <div className={styles.splitBody}>
        <ul className={styles.sectionList}>
          <BulletItem>先述の仕組みの実行役</BulletItem>
          <BulletItem>
            変換済みコードを Vite サーバーから受け取って、<br />その場で評価・実行する
          </BulletItem>
          <BulletItem>
            ファイルが変わったら、影響を受けるモジュールを無効化して再実行する役割も担う
          </BulletItem>
          <BulletItem>
            実行環境ごとに別々のRunnerが立つ
          </BulletItem>
        </ul>
        <p className={styles.muted}>
          出典:{" "}
          <a href="https://ja.vite.dev/guide/api-environment" target="_blank">
            Vite 公式ドキュメント「Environment API」
          </a>
        </p>
      </div>
    </ImageRightLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>最終的なスライド生成プロセス</>}>
      <ul>
        <BulletItem>React (JSX) でスライドを書く</BulletItem>
      </ul>
    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>コード例</>}></ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>コード例</>}></ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>副産物</>}></ContentLayout>
  </Slide>,

  <Slide>
    <CenterLayout>ありがとうございました</CenterLayout>
  </Slide>,
];
