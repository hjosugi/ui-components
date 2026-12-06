# UI Components

同じデザイントークンと CSS を使って、22 の構成と 23 のデザインスタイルで同じ部品を表示するサンプル集です。このページは MkDocs Material パターンで、Markdown だけで運用ドキュメントを組み立てます。

| パターン | 得意なこと | 場所 |
| --- | --- | --- |
| Vite + React | 状態を持つ部品カタログ、コード例の切り替え | [../vite/](../vite/) |
| Astro + React + MDX | 静的配信、文書と実物の同居 | [../astro/](../astro/) |
| MkDocs Material | Markdown だけで書く運用ドキュメント | このページ |
| Svelte 5 | コンパイラと Runes で書く同じ見た目 | [../svelte/](../svelte/) |
| Vue 3 | Composition API の単一ファイルコンポーネント | [../vue/](../vue/) |
| SolidJS | シグナルによる細かいリアクティビティ | [../solid/](../solid/) |
| Lit | Web Components として使える部品 | [../lit/](../lit/) |
| Preact | 小さなランタイムで動く React 互換の hooks | [../preact/](../preact/) |
| Alpine.js | HTML 属性だけで書く小さな UI | [../alpine/](../alpine/) |
| Vanilla | フレームワークなしの HTML / CSS / TS | [../vanilla/](../vanilla/) |
| Design Styles | 23 のデザイン言語で同じ部品を見比べる | [../designs/](../designs/) |
| Bootstrap 5 | 定番の CSS フレームワーク | [../bootstrap/](../bootstrap/) |
| Tailwind CSS | ユーティリティファースト | [../tailwind/](../tailwind/) |
| Bulma | Flexbox ベースの CSS フレームワーク | [../bulma/](../bulma/) |
| Pico.css | クラスレスでセマンティック | [../pico/](../pico/) |
| DaisyUI | Tailwind 上のコンポーネント集 | [../daisyui/](../daisyui/) |
| Open Props | CSS 変数のデザイントークン | [../openprops/](../openprops/) |
| Water.css | クラスレスな軽量 CSS | [../water/](../water/) |
| Shoelace | Web Components のコンポーネント集 | [../shoelace/](../shoelace/) |
| UnoCSS | オンデマンドのユーティリティ CSS | [../unocss/](../unocss/) |
| MVP.css | ミニマルなクラスレス CSS | [../mvp/](../mvp/) |
| Tufte CSS | 読み物向けのタイポグラフィ | [../tufte/](../tufte/) |

## 部品一覧

| 分類 | 部品 |
| --- | --- |
| アクション | Button, IconButton |
| フォーム | Field, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, FileDrop |
| 表示 | Badge, Chip, Kbd, Avatar, Card, Stat, Sparkline, Table, DataTable, Timeline, Calendar, DescriptionList |
| フィードバック | Alert, Toast, Progress, Spinner, Skeleton, Modal, Drawer, EmptyState |
| ナビゲーション | Tabs, Accordion, Breadcrumb, Pagination, Navbar, Stepper, Segmented, Rating, Dropdown, Tooltip, CommandPalette |
| レイアウト | Container, PageHeader, Section, Footer |

## 構成

```text
packages/styles   CSS 変数と uc- クラス、カタログの共通レイアウト
packages/react    React 実装
apps/vite         Vite + React カタログ
apps/astro        Astro + MDX ドキュメント
apps/mkdocs       MkDocs Material ドキュメント
apps/svelte       Svelte 5 カタログ
apps/vue          Vue 3 カタログ
apps/solid        SolidJS カタログ
apps/lit          Lit（Web Components）カタログ
apps/preact       Preact カタログ
apps/alpine       Alpine.js カタログ
apps/vanilla      素の HTML / CSS / TS カタログ
apps/designs      デザインスタイル見本
apps/bootstrap    Bootstrap 5 カタログ
apps/tailwind     Tailwind CSS カタログ
apps/bulma        Bulma カタログ
apps/pico         Pico.css カタログ
apps/daisyui      DaisyUI カタログ
apps/openprops    Open Props カタログ
apps/water        Water.css カタログ
apps/shoelace     Shoelace カタログ
apps/unocss       UnoCSS カタログ
apps/mvp          MVP.css カタログ
apps/tufte        Tufte CSS カタログ
```

## 方針

- 文字サイズは大見出し 1.75rem、節見出し 1.25rem、本文 1rem、補足 0.875rem の 4 段だけ。
- 色は CSS 変数で定義し、ライト・ダークの両方で 4.5:1 以上のコントラストを保つ。
- 状態は色だけでなく、見出し・アイコン・形でも示す。
- 操作が必要な部品はネイティブ要素（button、input、details、dialog）を土台にする。

!!! note "スタイルの共有"
    `apps/mkdocs/scripts/copy-assets.mjs` が `packages/styles/src` を `docs/assets/styles` にコピーします。MkDocs 側で CSS を持たず、元のトークンをそのまま使います。
