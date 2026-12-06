import { CenterLayout, Code, ContentLayout, Slide, } from "@koralle/deck";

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

      <Code title="invoice.tsx" lang="tsx">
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
      あとは <code>tsx invoice.tsx</code> を実行するだけでJSXからPDFが作れる
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      でも自分のケースでは tsx だと一つ課題があった
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      あることに気付く
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      tsxがJSXをNode.js上で実行できる形に変換できるなら、<br />
      Viteでも同じことができるのでは？
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      でもただViteで変換するだけでは足りない。
    </CenterLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>何が足りないのか？</>}>
      <section>
        <h3>
          tsxの場合
        </h3>
        <ul>
          <li>
            JSXをNode.jsが解釈できる形に変換した上でそのまま実行できる。
          </li>
        </ul>
      </section>

      <section>
        <h3>
          Viteの場合
        </h3>
        <ul>
          <li>
            そのままだと「変換する」だけで終わり。
          </li>
          <li>
            変換したJSXをPDFにする処理をNode.js上で実行できる形にできても、実際に実行はできない。
          </li>
          <li>
            平たく言えば「コンパイルしたプログラムを実際に実行するステップ」が足りない。
          </li>
        </ul>
      </section>
    </ContentLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      この課題をクリアできるViteの機能があります
    </CenterLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      ModuleRunner API (Environment APIの一種)
    </CenterLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>Environment APIってなんだっけ</>}>

    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>ModuleRunner API</>}>

    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>最終的なスライド生成プロセス</>}>

    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>コード例</>}>

    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>コード例</>}>

    </ContentLayout>
  </Slide>,

  <Slide>
    <ContentLayout heading={<>副産物</>}>

    </ContentLayout>
  </Slide>,

  <Slide>
    <CenterLayout>
      ありがとうございました
    </CenterLayout>
  </Slide>,
];
