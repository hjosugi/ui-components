const rawBase = import.meta.env.BASE_URL;
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;
const appSegment = "astro/";
const root = base.endsWith(appSegment) ? base.slice(0, -appSegment.length) : base;

export const baseUrl = base;
export const siteRoot = root;
export const docsBase = `${base}docs/`;

export const patterns = [
  { label: "React", href: `${root}vite/` },
  { label: "Astro", href: `${root}astro/`, current: true },
  { label: "MkDocs", href: `${root}mkdocs/` },
  { label: "Svelte", href: `${root}svelte/` },
  { label: "Vue", href: `${root}vue/` },
  { label: "Solid", href: `${root}solid/` },
  { label: "Lit", href: `${root}lit/` },
  { label: "Preact", href: `${root}preact/` },
  { label: "Alpine", href: `${root}alpine/` },
  { label: "Vanilla", href: `${root}vanilla/` },
  { label: "Designs", href: `${root}designs/` },
  { label: "Bootstrap", href: `${root}bootstrap/` },
  { label: "Tailwind", href: `${root}tailwind/` },
  { label: "Bulma", href: `${root}bulma/` },
  { label: "Pico", href: `${root}pico/` },
  { label: "DaisyUI", href: `${root}daisyui/` },
  { label: "Open Props", href: `${root}openprops/` },
  { label: "Water.css", href: `${root}water/` },
  { label: "Shoelace", href: `${root}shoelace/` },
  { label: "UnoCSS", href: `${root}unocss/` },
  { label: "MVP.css", href: `${root}mvp/` },
  { label: "Tufte CSS", href: `${root}tufte/` },
];

export const docsGroups = [
  {
    title: "はじめに",
    items: [
      { label: "概要", href: docsBase },
      { label: "使い方", href: `${docsBase}usage/` },
      { label: "デザイントークン", href: `${docsBase}tokens/` },
    ],
  },
  {
    title: "部品",
    items: [
      { label: "アクション", href: `${docsBase}actions/` },
      { label: "フォーム", href: `${docsBase}forms/` },
      { label: "表示", href: `${docsBase}display/` },
      { label: "フィードバック", href: `${docsBase}feedback/` },
      { label: "ナビゲーション", href: `${docsBase}navigation/` },
      { label: "レイアウト", href: `${docsBase}layout/` },
      { label: "応用パターン", href: `${docsBase}advanced/` },
    ],
  },
  {
    title: "リファレンス",
    items: [
      { label: "API", href: `${docsBase}api/` },
      { label: "レシピ", href: `${docsBase}recipes/` },
    ],
  },
];
