import type { CSSProperties } from "react";
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Footer, Icon, PageHeader } from "@ui/react";
import type { Demo } from "./types";

function PageHeaderDemo() {
  return (
    <PageHeader
      eyebrow="プロジェクト"
      title="UI Components"
      description="React・Astro・MkDocs・Svelte で同じ見た目を使うための部品カタログ。デザイントークンは CSS 変数で管理しています。"
      actions={
        <>
          <Button variant="secondary" icon={<Icon name="external" size={16} />}>
            リポジトリ
          </Button>
          <Button icon={<Icon name="plus" size={16} />}>部品を追加</Button>
        </>
      }
    />
  );
}

function CardGridDemo() {
  const items = [
    { title: "Buttons", text: "主操作と副操作を明確に分ける。", badge: "Actions" },
    { title: "Forms", text: "入力・選択・検証の状態を揃える。", badge: "Forms" },
    { title: "Tables", text: "比較しやすい列と数値の揃え。", badge: "Data" },
  ];

  return (
    <div className="uc-grid" style={{ "--uc-grid-min": "14rem" } as CSSProperties}>
      {items.map((item) => (
        <Card key={item.title} interactive>
          <CardHeader title={item.title} subtitle={item.text} actions={<Badge outline>{item.badge}</Badge>} />
          <CardFooter>
            <Button variant="ghost" size="sm" icon={<Icon name="arrowRight" size={16} />}>
              例を見る
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

function FooterDemo() {
  return (
    <Footer>
      <div className="uc-row" style={{ justifyContent: "space-between" }}>
        <span>© 2026 ui-components</span>
        <span className="uc-row" style={{ "--uc-row-gap": "var(--uc-space-4)" } as CSSProperties}>
          <a href="#">Astro</a>
          <a href="#">MkDocs</a>
          <a href="#">Svelte</a>
          <a href="#">GitHub</a>
        </span>
      </div>
    </Footer>
  );
}

export const layoutDemos: Demo[] = [
  {
    id: "page-header",
    title: "Page header",
    description: "ページの目的、説明、主操作をまとめる。見出しは 1 ページに 1 つ。",
    group: "layout",
    Component: PageHeaderDemo,
    code: `import { Button, Icon, PageHeader } from "@ui/react";

<PageHeader
  eyebrow="プロジェクト"
  title="UI Components"
  description="React・Astro・MkDocs・Svelte で同じ見た目を使うための部品カタログ。"
  actions={
    <>
      <Button variant="secondary">リポジトリ</Button>
      <Button icon={<Icon name="plus" size={16} />}>部品を追加</Button>
    </>
  }
/>`,
    html: `<header class="uc-page-header">
  <div>
    <p class="uc-eyebrow">プロジェクト</p>
    <h1>UI Components</h1>
    <p>同じ見た目を使うための部品カタログ。</p>
  </div>
  <div class="uc-row">
    <button class="uc-btn uc-btn--secondary">リポジトリ</button>
    <button class="uc-btn">部品を追加</button>
  </div>
</header>`,
  },
  {
    id: "card-grid",
    title: "Card grid",
    description: "auto-fit のグリッド。幅が狭くなると自動で 1 列になる。",
    group: "layout",
    Component: CardGridDemo,
    code: `import { Badge, Button, Card, CardFooter, CardHeader } from "@ui/react";

<div class="uc-grid" style={{ "--uc-grid-min": "14rem" }}>
  <Card interactive>
    <CardHeader title="Buttons" subtitle="主操作を明確に。" actions={<Badge outline>Actions</Badge>} />
    <CardFooter>
      <Button variant="ghost" size="sm">例を見る</Button>
    </CardFooter>
  </Card>
</div>`,
    html: `<div class="uc-grid" style="--uc-grid-min: 14rem">
  <article class="uc-card uc-card--interactive">
    <div class="uc-card__header">
      <div>
        <h3 class="uc-card__title">Buttons</h3>
        <p class="uc-card__subtitle">主操作を明確に。</p>
      </div>
      <span class="uc-badge uc-badge--outline">Actions</span>
    </div>
  </article>
</div>`,
  },
  {
    id: "footer",
    title: "Footer",
    description: "ページ末尾の補助リンクと著作権表記。",
    group: "layout",
    Component: FooterDemo,
    code: `import { Footer } from "@ui/react";

<Footer>
  <div class="uc-row" style={{ justifyContent: "space-between" }}>
    <span>© 2026 ui-components</span>
    <span class="uc-row">
      <a href="#">Astro</a>
      <a href="#">MkDocs</a>
      <a href="#">Svelte</a>
    </span>
  </div>
</Footer>`,
    html: `<footer class="uc-footer">
  <div class="uc-container">
    <div class="uc-row" style="justify-content: space-between">
      <span>© 2026 ui-components</span>
      <span class="uc-row"><a href="#">Astro</a><a href="#">MkDocs</a></span>
    </div>
  </div>
</footer>`,
  },
];
