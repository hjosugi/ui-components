# ui-components

同じデザイントークンと CSS を使って、UI 部品を **4 つの作り方**で試すカタログです。30 の作例を収録しています。React アプリにも、静的な HTML ページにも、Markdown のドキュメントにも同じ見た目を持ち込めます。

- デモ: <https://hjosugi.github.io/ui-components/>
- React カタログ: <https://hjosugi.github.io/ui-components/vite/>
- Astro + MDX: <https://hjosugi.github.io/ui-components/astro/>
- MkDocs: <https://hjosugi.github.io/ui-components/mkdocs/>
- Svelte 5: <https://hjosugi.github.io/ui-components/svelte/>
- ドキュメント（Astro）: <https://hjosugi.github.io/ui-components/astro/docs/>
- API リファレンス: <https://hjosugi.github.io/ui-components/astro/docs/api/>

## パターン

| パターン | ディレクトリ | 特徴 |
| --- | --- | --- |
| Vite + React | `apps/vite` | 状態を持つ部品カタログ。React / HTML のコード例を切り替えられる |
| Astro + React + MDX | `apps/astro` | 静的 HTML が既定。必要な箇所だけ `client:visible` の React 島 |
| MkDocs Material | `apps/mkdocs` | Markdown だけで運用。操作が必要な例は Vite カタログを iframe で埋め込み |
| Svelte 5 | `apps/svelte` | Runes（`$state` / `$derived` / `$props` / `$effect`）で同じ部品を再実装 |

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
  astro/      Astro + React + MDX
  mkdocs/     MkDocs Material
  svelte/     Svelte 5
  vite/       Vite + React
packages/
  react/      React 実装（TypeScript）
  styles/     デザイントークンと uc- クラス（CSS）
landing/      4 パターンを案内するトップページ
scripts/      ビルド成果物の結合とローカルプレビュー
```

## 開発

Node.js 22 以上と pnpm 12 を使います。

```sh
pnpm install
pnpm dev          # Vite + React カタログ
pnpm dev:astro    # Astro
pnpm dev:mkdocs   # MkDocs（下の Python 準備が必要）
```

MkDocs は Python 側の依存を別に入れます。

```sh
python3 -m venv apps/mkdocs/.venv
apps/mkdocs/.venv/bin/pip install -r apps/mkdocs/requirements.txt
apps/mkdocs/.venv/bin/mkdocs serve -f apps/mkdocs/mkdocs.yml
```

Svelte は `pnpm --filter @ui/svelte dev` で起動します。

## ビルド

```sh
pnpm build        # 4 パターン + トップページを public/ に結合
pnpm preview      # http://localhost:4173/ui-components/
```

`pnpm build` は各アプリをビルドしたあと、`scripts/assemble.mjs` で次の配置にまとめます。

```text
public/
  index.html      landing
  vite/           React カタログ
  astro/          Astro ドキュメント
  svelte/         Svelte カタログ
  mkdocs/         MkDocs ドキュメント
```

型チェックとテスト:

```sh
pnpm typecheck
pnpm test   # React 部品の挙動 + axe による WCAG A/AA 検査
```

`pnpm build` の最後に `scripts/check-site.mjs` が、HTML の内部リンクと CSS の `url()` / `@import` を検査します。

## デザイン方針

- 文字サイズは大見出し 1.75rem、節見出し 1.25rem、本文 1rem、補足 0.875rem の 4 段だけ。本文の行高は 1.6。
- 色は `packages/styles/src/tokens.css` の CSS 変数で管理し、ライト・ダークの両方で 4.5:1 以上のコントラストを確保する。
- 強調色は主操作と選択状態に限定する。装飾のためのグラデーション、光彩、強い影は使わない。
- 状態は色だけでなく、見出し・アイコン・形でも示す。
- 操作が必要な部品は `button`、`input`、`details`、`dialog` などのネイティブ要素を土台にする。
- 通常幅・320 CSS px 幅・文字 200% 拡大で、欠け・重なり・操作しづらさを確認する。

## デプロイ

`main` への push で GitHub Actions が 4 パターンをビルドし、GitHub Pages に公開します（`.github/workflows/pages.yml`）。

リポジトリの **Settings → Pages → Build and deployment** で Source を **GitHub Actions** に設定してください。

## ライセンス

MIT
