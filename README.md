# ui-components

同じデザイントークンと CSS を使って、UI 部品を **22 の作り方**と **23 のデザインスタイル**で試すカタログです。React カタログには 30 の作例を収録しています。React アプリにも、静的な HTML ページにも、Markdown のドキュメントにも同じ見た目を持ち込めます。

- デモ: <https://hjosugi.github.io/ui-components/>
- React カタログ: <https://hjosugi.github.io/ui-components/vite/>
- Astro + MDX: <https://hjosugi.github.io/ui-components/astro/>
- MkDocs: <https://hjosugi.github.io/ui-components/mkdocs/>
- Svelte 5: <https://hjosugi.github.io/ui-components/svelte/>
- Vue 3: <https://hjosugi.github.io/ui-components/vue/>
- SolidJS: <https://hjosugi.github.io/ui-components/solid/>
- Lit: <https://hjosugi.github.io/ui-components/lit/>
- Preact: <https://hjosugi.github.io/ui-components/preact/>
- Alpine.js: <https://hjosugi.github.io/ui-components/alpine/>
- Vanilla HTML / CSS / TS: <https://hjosugi.github.io/ui-components/vanilla/>
- Design Styles（23 スタイル）: <https://hjosugi.github.io/ui-components/designs/>
- Bootstrap 5: <https://hjosugi.github.io/ui-components/bootstrap/>
- Tailwind CSS: <https://hjosugi.github.io/ui-components/tailwind/>
- Bulma: <https://hjosugi.github.io/ui-components/bulma/>
- Pico.css: <https://hjosugi.github.io/ui-components/pico/>
- DaisyUI: <https://hjosugi.github.io/ui-components/daisyui/>
- Open Props: <https://hjosugi.github.io/ui-components/openprops/>
- Water.css: <https://hjosugi.github.io/ui-components/water/>
- Shoelace: <https://hjosugi.github.io/ui-components/shoelace/>
- UnoCSS: <https://hjosugi.github.io/ui-components/unocss/>
- MVP.css: <https://hjosugi.github.io/ui-components/mvp/>
- Tufte CSS: <https://hjosugi.github.io/ui-components/tufte/>
- ドキュメント（Astro）: <https://hjosugi.github.io/ui-components/astro/docs/>
- API リファレンス: <https://hjosugi.github.io/ui-components/astro/docs/api/>

## パターン

| パターン | ディレクトリ | 特徴 |
| --- | --- | --- |
| Vite + React | `apps/vite` | 状態を持つ部品カタログ。React / HTML のコード例を切り替えられる |
| Astro + React + MDX | `apps/astro` | 静的 HTML が既定。必要な箇所だけ `client:visible` の React 島 |
| MkDocs Material | `apps/mkdocs` | Markdown だけで運用。操作が必要な例は Vite カタログを iframe で埋め込み |
| Svelte 5 | `apps/svelte` | Runes（`$state` / `$derived` / `$props` / `$effect`）で同じ部品を再実装 |
| Vue 3 | `apps/vue` | Composition API（`ref` / `computed` / `watch`）と単一ファイルコンポーネント |
| SolidJS | `apps/solid` | `createSignal` / `createMemo` の細かいリアクティビティと JSX |
| Lit | `apps/lit` | Web Components（Custom Elements + `html` テンプレート）として使える部品 |
| Preact | `apps/preact` | 小さなランタイムで動く React 互換の hooks |
| Alpine.js | `apps/alpine` | HTML 属性（`x-data` / `x-show` / `x-model`）だけで書く UI |
| Vanilla HTML / CSS / TS | `apps/vanilla` | フレームワークなし。`uc-` クラスと最小限の DOM 操作 |
| Design Styles | `apps/designs` | Flat / Material / Fluent / Neumorphism / Glass / Brutalism / Swiss / Editorial / Retro / Terminal / Clay / Neo-brutalism / Bento / Monochrome / Blueprint / Aurora / Pastel / Newspaper / Cyberpunk / Botanical / Vaporwave / Dark Academia / Swiss Punk の 23 スタイル |
| Bootstrap 5 | `apps/bootstrap` | 定番の CSS フレームワーク。グリッドとコンポーネント |
| Tailwind CSS | `apps/tailwind` | ユーティリティファースト。`.dark` でテーマ切替 |
| Bulma | `apps/bulma` | Flexbox ベースの CSS フレームワーク |
| Pico.css | `apps/pico` | クラスレスでセマンティックな HTML に自動適用 |
| DaisyUI | `apps/daisyui` | Tailwind 上のコンポーネント集。複数テーマ |
| Open Props | `apps/openprops` | CSS 変数のデザイントークンで組む |
| Water.css | `apps/water` | クラスレス。公式のライト / ダークテーマ |
| Shoelace | `apps/shoelace` | Web Components のコンポーネント集 |
| UnoCSS | `apps/unocss` | オンデマンドのユーティリティ CSS |
| MVP.css | `apps/mvp` | ミニマルなクラスレス CSS |
| Tufte CSS | `apps/tufte` | 読み物向けのタイポグラフィと余白 |

## 部品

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
apps/
  alpine/     Alpine.js
  astro/      Astro + React + MDX
  bootstrap/  Bootstrap 5
  bulma/      Bulma
  daisyui/    DaisyUI
  designs/    23 のデザインスタイル見本
  lit/        Lit（Web Components）
  mkdocs/     MkDocs Material
  mvp/        MVP.css
  openprops/  Open Props
  pico/       Pico.css
  preact/     Preact
  shoelace/   Shoelace
  solid/      SolidJS
  svelte/     Svelte 5
  tailwind/   Tailwind CSS
  tufte/      Tufte CSS
  unocss/     UnoCSS
  vanilla/    素の HTML / CSS / TypeScript
  vite/       Vite + React
  vue/        Vue 3
  water/      Water.css
packages/
  react/      React 実装（TypeScript）
  styles/     デザイントークン、uc- クラス、カタログ共通レイアウト（CSS）
landing/      22 パターンを案内するトップページ
scripts/      ビルド成果物の結合とローカルプレビュー
```

## 開発

Node.js 22 以上と pnpm 12 を使います。

```sh
pnpm install
pnpm dev          # Vite + React カタログ
pnpm dev:astro    # Astro
pnpm dev:mkdocs   # MkDocs（下の Python 準備が必要）
pnpm dev:svelte   # Svelte 5
pnpm dev:vue      # Vue 3
pnpm dev:solid    # SolidJS
pnpm dev:lit      # Lit
pnpm dev:preact   # Preact
pnpm dev:alpine   # Alpine.js
pnpm dev:vanilla  # 素の HTML / CSS / TS
pnpm dev:designs  # デザインスタイル見本
pnpm dev:bootstrap # Bootstrap 5
pnpm dev:tailwind # Tailwind CSS
pnpm dev:bulma    # Bulma
pnpm dev:pico     # Pico.css
pnpm dev:daisyui  # DaisyUI
pnpm dev:openprops # Open Props
pnpm dev:water    # Water.css
pnpm dev:shoelace # Shoelace
pnpm dev:unocss   # UnoCSS
pnpm dev:mvp      # MVP.css
pnpm dev:tufte    # Tufte CSS
```

MkDocs は Python 側の依存を別に入れます。

```sh
python3 -m venv apps/mkdocs/.venv
apps/mkdocs/.venv/bin/pip install -r apps/mkdocs/requirements.txt
apps/mkdocs/.venv/bin/mkdocs serve -f apps/mkdocs/mkdocs.yml
```

各パターンは `pnpm dev:svelte`、`pnpm dev:bootstrap` などのスクリプトで起動します。

## ビルド

```sh
pnpm build        # 22 パターン + トップページを public/ に結合
pnpm preview      # http://localhost:4173/ui-components/
```

`pnpm build` は各アプリをビルドしたあと、`scripts/assemble.mjs` で次の配置にまとめます。

```text
public/
  index.html      landing
  vite/           React カタログ
  astro/          Astro ドキュメント
  svelte/         Svelte カタログ
  vue/            Vue カタログ
  solid/          SolidJS カタログ
  lit/            Lit カタログ
  preact/         Preact カタログ
  alpine/         Alpine.js カタログ
  vanilla/        素の HTML / CSS / TS カタログ
  designs/        デザインスタイル見本
  bootstrap/      Bootstrap 5 カタログ
  tailwind/       Tailwind CSS カタログ
  bulma/          Bulma カタログ
  pico/           Pico.css カタログ
  daisyui/        DaisyUI カタログ
  openprops/      Open Props カタログ
  water/          Water.css カタログ
  shoelace/       Shoelace カタログ
  unocss/         UnoCSS カタログ
  mvp/            MVP.css カタログ
  tufte/          Tufte CSS カタログ
  mkdocs/         MkDocs ドキュメント
```

型チェックとテスト:

```sh
pnpm typecheck
pnpm test   # React 部品の挙動 + axe による WCAG A/AA 検査
```

`pnpm build` の最後に `scripts/check-site.mjs` が、HTML の内部リンク（`#` アンカーを含む）と CSS の `url()` / `@import` を検査します。クライアント描画の SPA はアンカー検査から除きます。

## デザイン方針

- 文字サイズは大見出し 1.75rem、節見出し 1.25rem、本文 1rem、補足 0.875rem の 4 段だけ。本文の行高は 1.6。
- 色は `packages/styles/src/tokens.css` の CSS 変数で管理し、ライト・ダークの両方で 4.5:1 以上のコントラストを確保する。
- 強調色は主操作と選択状態に限定する。装飾のためのグラデーション、光彩、強い影は使わない。
- 状態は色だけでなく、見出し・アイコン・形でも示す。
- 操作が必要な部品は `button`、`input`、`details`、`dialog` などのネイティブ要素を土台にする。
- 通常幅・320 CSS px 幅・文字 200% 拡大で、欠け・重なり・操作しづらさを確認する。

## デプロイ

`main` への push で GitHub Actions が 22 パターンをビルドし、GitHub Pages に公開します（`.github/workflows/pages.yml`）。

リポジトリの **Settings → Pages → Build and deployment** で Source を **GitHub Actions** に設定してください。

## ライセンス

MIT
