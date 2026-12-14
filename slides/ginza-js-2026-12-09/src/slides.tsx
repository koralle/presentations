import {
  CenterLayout,
  Code,
  ContentLayout,
  DeckFooter,
  ImageRightLayout,
  Slide,
} from "@koralle/deck";
import type { SlideProps } from "@koralle/deck";
import type { ReactNode } from "react";

import { css } from "../styled-system/css";
import { deck } from "./index";

// 仮のスライド。発表内容に差し替える。
// 1要素 = 1ページ。`Slide` を並べるだけで改ページされる。
// スタイルは Panda の `css()`。クラス名なので PDF にも効く（`panda cssgen` の
// 出力を `pdf.tsx` が `renderDeck` に渡している）。
// 色は `SLIDE_THEME.muted`（#5f6470）と同じ値。
const styles = {
  // 補足・出典・日付。地の文（24px）より一段小さい。
  muted: css({ color: "#5f6470", fontSize: "20px", margin: "0" }),
  title: css({
    fontSize: "48px",
    fontWeight: "700",
    lineHeight: "1.4",
    margin: "0",
  }),

  // 表紙。react-tokyo の表紙と同じ組み方（色付きの催し名・バー・48px の題・日付と名前）。
  cover: css({
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  }),
  // 色は `SLIDE_THEME.link`（#0969da）と同じ値。
  coverEvent: css({
    color: "#0969da",
    fontSize: "22px",
    fontWeight: "700",
    margin: "0",
  }),
  coverBar: css({
    background: "#0969da",
    borderRadius: "2px",
    height: "4px",
    width: "64px",
  }),
  coverMeta: css({
    alignItems: "center",
    color: "#5f6470",
    display: "flex",
    fontSize: "22px",
    gap: "16px",
    margin: "0",
  }),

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
    lineHeight: "1.7",
    listStyle: "none",
    margin: "0",
    padding: "0",
  }),
  // 行間はリスト側が持つ（`bullet` に書くと `sectionList` の指定を打ち消す）。
  bullet: css({
    alignItems: "flex-start",
    display: "flex",
    gap: "0.55em",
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
  // ブロック間(40px)は h3 と箇条書きの間(16px)より広く取る。h2 と最初の h3 の間だけは
  // `ContentLayout` の 24px なので、そこに足して上下の間隔の大小を付け直す。
  sections: css({
    display: "flex",
    flexDirection: "column",
    gap: "40px",
    marginTop: "12px",
  }),
  section: css({ display: "flex", flexDirection: "column", gap: "16px" }),
  // 見出しは 2 段だけ。h2(32px) の下に来る小見出しは地の文と同じ 24px の太字にする
  // （28px だと h2 と近すぎて、どちらが上の階層か読めなくなる）。
  sectionHeading: css({ fontSize: "24px", fontWeight: "700", margin: "0" }),
  // 箇条書きは地の文と同じ 24px。行間と項目間だけ広げて読みやすくする。
  sectionList: css({
    display: "flex",
    flexDirection: "column",
    fontSize: "24px",
    gap: "16px",
    lineHeight: "1.7",
    listStyle: "none",
    margin: "0",
    padding: "0",
  }),

  // 「Environment APIってなんだっけ」の本文と図。
  conceptBody: css({ display: "flex", flexDirection: "column", gap: "20px" }),

  // 図は 3:1。地の文を 24px にした分だけ縮めないと 1 枚に収まらない。
  conceptImage: css({
    display: "block",
    height: "265px",
    margin: "0 auto",
    width: "auto",
  }),
  // Takumi の図も 3:1。高さから幅(1020px)が決まり、本文の下の余白を埋める。
  // 内容領域は残り高さいっぱい(624 - 見出し 32 - 行間 24 = 568px)なので、
  // 箇条書き(約 155px)を上に置いても下が空く。縦中央に寄せる。
  takumiBody: css({
    display: "flex",
    flexDirection: "column",
    gap: "32px",
    height: "100%",
    justifyContent: "center",
  }),
  takumiImage: css({
    display: "block",
    height: "340px",
    margin: "0 auto",
    width: "auto",
  }),

  // 本文と出典を左右に分けず、左カラムの上下端いっぱいに置く。
  // このページだけフッターが下端に重なるので、その分だけ下を空ける。
  splitBody: css({
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    height: "100%",
    justifyContent: "space-between",
    paddingBottom: "32px",
  }),

  // 「最終的なスライド生成プロセス」。番号・工程名・右の補足を横一列に揃え、
  // 工程の間は番号の中心を通る縦線でつなぐ。
  // 5 段で 355px。内容領域(562px)に対して上下の余白が 103px ずつになるよう縦中央に寄せる。
  steps: css({
    display: "flex",
    flexDirection: "column",
    height: "100%",
    justifyContent: "center",
  }),
  // 行と線の間に `gap` を入れると線が宙に浮いて途切れて見えるので、間隔は線の高さが持つ。
  step: css({ display: "flex", flexDirection: "column" }),
  // 補足の頭を工程名の頭に揃えるため、3 列のグリッドで行を作る。
  // 列間は 28px で統一（番号と工程名、工程名と補足の間隔を揃える）。
  stepRow: css({
    alignItems: "center",
    columnGap: "28px",
    display: "grid",
    gridTemplateColumns: "40px 360px 1fr",
  }),
  // 番号は工程名より小さく。背景はコード片と同じ `#f6f7f9`。
  // 塗りだけだと白地に溶けて丸の大きさが揃って見えないので、細い枠で縁を決める
  // （枠の 1px を高さに含めるため `boxSizing: border-box`。5 つとも 40px になる）。
  stepNumber: css({
    background: "#f6f7f9",
    border: "1px solid #e3e5ea",
    borderRadius: "999px",
    boxSizing: "border-box",
    color: "#5f6470",
    display: "inline-block",
    fontSize: "18px",
    fontWeight: "700",
    height: "40px",
    lineHeight: "38px",
    textAlign: "center",
    width: "40px",
  }),
  // 最後の工程だけ青（`SLIDE_THEME.link`）で締める。枠も同じ太さで揃える。
  stepNumberLast: css({
    background: "#0969da",
    border: "1px solid #0969da",
    borderRadius: "999px",
    boxSizing: "border-box",
    color: "#ffffff",
    display: "inline-block",
    fontSize: "18px",
    fontWeight: "700",
    height: "40px",
    lineHeight: "38px",
    textAlign: "center",
    width: "40px",
  }),
  stepLabel: css({ fontSize: "26px", fontWeight: "700", margin: "0" }),
  stepLabelLast: css({
    color: "#0969da",
    fontSize: "26px",
    fontWeight: "700",
    margin: "0",
  }),
  stepNote: css({ color: "#5f6470", fontSize: "22px", margin: "0" }),
  // 丸(40px)の中心に合わせて 19px 下げる。高さはそのまま行間になる。
  stepLine: css({
    background: "#e3e5ea",
    height: "40px",
    marginLeft: "19px",
    width: "1px",
  }),
};

// 「最終的なスライド生成プロセス」の工程。
const STEPS = [
  {
    label: "JSX でスライドを書く",
    note: (
      <>
        スライドは <code>Slide</code> を並べるだけ
      </>
    ),
  },
  {
    label: "Vite が変換する",
    note: "プレビューと同じ変換器を使う",
  },
  {
    label: "ModuleRunner が実行する",
    note: "変換だけでなく、実行まで担う",
  },
  {
    label: "Takumi がレイアウトする",
    note: "ヘッドレスブラウザは要らない",
  },
  {
    label: "PDF ができる",
    note: "1枚 = 1ページでそのまま配れる",
  },
] as const;

// リストの黒丸。`list-style` のマーカーは takumi が描かないので自前で置く。
const BulletItem = ({ children }: { children: ReactNode }) => (
  <li className={styles.bullet}>
    <span aria-hidden className={styles.dot} />
    <span>{children}</span>
  </li>
);

/**
 * フッター付きの 1 ページ。`Slide` の下端に重ねるだけなので、本文の組み方は変わらない。
 * 表紙だけは `Slide` を直に使ってフッターを出さない。
 */
const Page = ({ children, ...props }: SlideProps) => (
  <Slide footer={<DeckFooter date={deck.date} event={deck.event} />} {...props}>
    {children}
  </Slide>
);

export const slides = [
  <Slide key="cover">
    <CenterLayout>
      <div className={styles.cover}>
        <p className={styles.coverEvent}>Ginza.js #13</p>
        <div className={styles.coverBar} />
        <h1 className={styles.title}>React（JSX）でスライドを作る呪法</h1>
        <p className={styles.coverMeta}>
          <span>2026-12-09</span>
          <span aria-hidden>·</span>
          <span>koralle</span>
        </p>
      </div>
    </CenterLayout>
  </Slide>,

  <Page key="self-introduction">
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
  </Page>,

  <Page>
    <ContentLayout heading={<>注意事項</>}>
      <ul className={styles.sectionList}>
        <BulletItem>
          今日は私がReact(JSX)でPDF形式のスライドを作れるようにした仕組みについて話します。
        </BulletItem>
        <BulletItem>このスライドも今日紹介する方法で作っています。</BulletItem>
        <BulletItem>
          原理上はReactじゃなくてもいいです。SolidやPreactなどJSXが使えればOK
        </BulletItem>
        <BulletItem>
          今日紹介する方法ではPPTX形式のスライドを作れません。
        </BulletItem>
        <BulletItem>
          安定版がリリースされてないツールや実験的なAPIを一部使用しています。
          <br />
          そのため、アイデアをパクってもらう分には全然構いませんが私は責任を取れません。
        </BulletItem>
      </ul>
    </ContentLayout>
  </Page>,

  <Page key="pipeline">
    <CenterLayout>Slidev って便利ですよね。</CenterLayout>
  </Page>,

  <Page key="pipeline">
    <CenterLayout>
      でも自分は React (JSX) でスライドを作りたい。
      <br />
      DocswellやSpeakerDeckなどにアップロードするからPDF形式でいい。
    </CenterLayout>
  </Page>,

  <Page key="pipeline">
    <CenterLayout>
      <a href="https://takumi.kane.tw/docs/pdf" target="_blank">
        takumi-pdf
      </a>{" "}
      を使えば、JSXからPDFが生成できる
    </CenterLayout>
  </Page>,

  <Page key="pipeline">
    <ContentLayout heading={<>Takumi</>}>
      <div className={styles.takumiBody}>
        <ul className={styles.sectionList}>
          <BulletItem>
            <a href="https://takumi.kane.tw/" target="_blank">
              Takumi
            </a>
            は、JSX/HTML/CSSから画像やPDFを作るためのRust製エンジン
          </BulletItem>
          <BulletItem>
            takumi-pdfはこのTakumiを使ってPDFに変換するためのライブラリ（まだ0.x系）
          </BulletItem>
          <BulletItem>
            <strong>
              takumi-pdfはWASMで動く。そのためヘッドレスブラウザ要らずで速い（嬉しい！）
            </strong>
          </BulletItem>
        </ul>
        <img
          src="/takumi.png"
          alt="JSX・HTML・CSS を Takumi (Rust engine) が受け取り、takumi-js (Image)・takumi-pdf (PDF)・takumi-paint (Paint tree) を出力する図"
          className={styles.takumiImage}
        />
      </div>
    </ContentLayout>
  </Page>,

  <Page key="what-is-takumi-pdf">
    <ContentLayout heading={<>takumi-pdfでペライチのスライドを作るコード例</>}>
      <Code title="slide.tsx" lang="tsx" fontSize={19}>
        {`
          import { render } from "takumi-pdf";
          import { googleFonts } from "@takumi-rs/helpers";
          import { writeFile } from "node:fs/promises";

          const pdf = await render(
            <main>
              <h1>React でスライドを作ろう</h1>
            </main>,
            {
              size: { width: 1280, height: 720 },
              fonts: await googleFonts([{ name: "LINE Seed JP", weight: [400, 700] }]),
            },
          );

          await writeFile("slide.pdf", pdf);
        `}
      </Code>
    </ContentLayout>
  </Page>,

  <Page>
    <CenterLayout>
      あとは <code>tsx slide.tsx</code> を実行するだけでJSXからPDFが作れる
      <br />
      でも自分のケースでは tsx だと一つ課題があった
    </CenterLayout>
  </Page>,

  <Page>
    <ContentLayout heading={<>前提：発表資料をまとめるリポジトリの構成</>}>
      <div className={styles.conceptBody}>
        <ul className={styles.sectionList}>
          <BulletItem>
            資料の一つ一つは @koralle/deck を <code>workspace:*</code>{" "}
            で参照している。
          </BulletItem>
          <BulletItem>
            @koralle/deckのexportsはビルド成果物ではなく、 生の{" "}
            <code>./src/index.tsx</code> を直接指している。
          </BulletItem>
        </ul>

        <Code title="構成" fontSize={24}>
          {`
            presentations/
            ├─ slides/                         # 発表ごとに1パッケージ
            │   ├─ ginza-js-2026-12-09/        # 今回の資料
            │   │    src/*.tsx
            │   └─ react-tokyo-2026-11-20/
            └─ packages/                       # 共有パッケージ
                ├─ deck/     @koralle/deck     # スライドの共通UI
                └─ preview/  @koralle/preview  # スライドのライブプレビュー
          `}
        </Code>
      </div>
    </ContentLayout>
  </Page>,

  <Page>
    <ContentLayout heading={<>なぜtsxだとダメなのか？</>}>
      <div className={styles.conceptBody}>
        <Code title="実行の流れ" fontSize={18}>
          {`
            tsx src/pdf.tsx
              └─ 読む tsconfig は slides 側の1枚だけ
                   jsx: react-jsx / include: src, preview, ...
              └─ import @koralle/deck
                   └─ packages/deck/src/index.tsx  ← include の外
          `}
        </Code>

        <ul className={styles.sectionList}>
          <BulletItem>
            <strong>tsxはtsconfig.jsonを1つしか読まない</strong>
          </BulletItem>
          <BulletItem>
            <code>include</code> の外にある共通UIの <code>.tsx</code> には、
            <code>jsx: react-jsx</code> の設定が届かない。
          </BulletItem>
          <BulletItem>
            そのため classic 変換（<code>React.createElement</code>）に落ちる。
          </BulletItem>
          <BulletItem>
            deck 側は <code>react-jsx</code> 前提で <code>React</code> を import
            していないので、
            <strong>
              <code>React is not defined</code> で落ちる。
            </strong>
          </BulletItem>
        </ul>
      </div>
    </ContentLayout>
  </Page>,

  <Page>
    <CenterLayout>
      プレビューする仕組みを作っていて、そこでViteを使ってる。
      <br />
      だから生の.tsxファイルを思考停止でそのまま公開していた...
    </CenterLayout>
  </Page>,

  <Page>
    <CenterLayout>あることに気付く</CenterLayout>
  </Page>,

  <Page>
    <CenterLayout>
      tsxが<code>.tsx</code>ファイルをNode.js上で実行できる形に変換できるなら、
      <br />
      Viteでも同じことができるのでは？
    </CenterLayout>
  </Page>,

  <Page>
    <CenterLayout>
      結論できる。
      <br />
      でもただViteで変換するだけでは足りない。
    </CenterLayout>
  </Page>,

  <Page>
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
              平たく言えば「コンパイルしたプログラムを実際に実行するステップ」が足りない
              <br />（<code>vite slide.tsx</code>ができない）。
            </BulletItem>
          </ul>
        </section>
      </div>
    </ContentLayout>
  </Page>,

  <Page>
    <CenterLayout>Viteのある機能を使ってこの課題を突破します</CenterLayout>
  </Page>,

  <Page>
    <CenterLayout>
      <strong>ModuleRunner API</strong>
    </CenterLayout>
  </Page>,

  <Page key="what_is_environment-api_1">
    <ContentLayout heading={<>前提：Environment APIって何</>}>
      <div className={styles.conceptBody}>
        <ul className={styles.sectionList}>
          <BulletItem>
            本番の実行環境（ブラウザ / Node / Edge
            /…）ごとにコードの扱いを分け、
            <br />
            それらのコードを手元の開発環境で再現する仕組み
          </BulletItem>
          <BulletItem>
            全く同じファイルを実行環境ごとに別々のモジュールとして変換し管理できる
          </BulletItem>
          <BulletItem>アプリケーション開発者は直接触る機会が少ない</BulletItem>
          <BulletItem>
            <strong>
              「Environment API」というAPIの実体があるわけではなく、仕組みの総称
            </strong>
          </BulletItem>
        </ul>
        <img
          src="/environment-api.png"
          alt="同じソースファイルを Vite Dev Server が環境ごとに変換し、実行環境へ渡す図"
          className={styles.conceptImage}
        />
      </div>
    </ContentLayout>
  </Page>,

  // 図は https://ja.vite.dev/guide/api-environment の SVG を PNG にしたもの。
  // takumi は SVG 内の <text> を描かない(実測: 図のラベルが消える)ので PNG を使う。
  // 図が右半分を占めるページだけフッターを左の白地に収める。全幅にするとページ番号が
  // 暗い図（白い枠のラベル）に重なって読めなくなる。
  <Slide
    key="what_is_environment-api_2"
    padding={0}
    footer={
      <div style={{ width: "50%" }}>
        <DeckFooter date={deck.date} event={deck.event} />
      </div>
    }
  >
    <ImageRightLayout
      heading={<>ModuleRunner API</>}
      src="/vite-environments.png"
      alt="Vite の Environment API の関係図"
    >
      <div className={styles.splitBody}>
        <ul className={styles.sectionList}>
          <BulletItem>先述の仕組みの実行役</BulletItem>
          <BulletItem>
            変換済みコードを Vite サーバーから受け取り、その場で評価・実行する
          </BulletItem>
          <BulletItem>
            ファイルが変わったら影響を受けるモジュールを無効化して再実行する役割（
            <strong>HMR</strong>）も担う
          </BulletItem>
          <BulletItem>実行環境ごとに別々のRunnerが立つ</BulletItem>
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

  <Page>
    <ContentLayout heading={<>コード例：ModuleRunner を最短で動かす</>}>
      <code>node run.mjs</code>を実行すれば動きます。
      {/* 2 つの Code はそれぞれ上下に 16px の余白を持つので、ここでは間隔を足さない。 */}
      <div>
        <Code title="run.mjs" lang="javascript" fontSize={19}>
          {`
            import { createServer } from "vite";

            const server = await createServer({
              configFile: false,
              server: { middlewareMode: true },
            });

            await server.environments.ssr.runner.import("/entry.ts");
            await server.close();
          `}
        </Code>

        <Code title="entry.ts" lang="typescript" fontSize={19}>
          {`
            const msg: string = "ModuleRunner で実行された";
            console.log(msg);
          `}
        </Code>
      </div>
    </ContentLayout>
  </Page>,

  <Page>
    <ContentLayout heading={<>最終的なスライド生成プロセス</>}>
      Viteサーバーを立ち上げて先述のModuleRunnerに「takumi-pdfを使ってJSXからPDFを生成する処理」
      <br />
      を実行させると、JSXからスライドが生成できるようになります。
      <div className={styles.steps}>
        {STEPS.map((step, index) => (
          <div key={step.label} className={styles.step}>
            <div className={styles.stepRow}>
              <span
                className={
                  index === STEPS.length - 1
                    ? styles.stepNumberLast
                    : styles.stepNumber
                }
              >
                {index + 1}
              </span>
              <p
                className={
                  index === STEPS.length - 1
                    ? styles.stepLabelLast
                    : styles.stepLabel
                }
              >
                {step.label}
              </p>
              <p className={styles.stepNote}>{step.note}</p>
            </div>
            {index === STEPS.length - 1 ? null : (
              <span aria-hidden className={styles.stepLine} />
            )}
          </div>
        ))}
      </div>
    </ContentLayout>
  </Page>,
  <Page>
    <CenterLayout>ありがとうございました</CenterLayout>
  </Page>,
];
