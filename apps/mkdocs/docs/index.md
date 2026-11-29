# UI Components

同じデザイントークンと CSS を使って、4 つの構成で同じ部品を表示するサンプル集です。このページは MkDocs Material パターンで、Markdown だけで運用ドキュメントを組み立てます。

| パターン | 得意なこと | 場所 |
| --- | --- | --- |
| Vite + React | 状態を持つ部品カタログ、コード例の切り替え | [../vite/](../vite/) |
| Astro + React + MDX | 静的配信、文書と実物の同居 | [../astro/](../astro/) |
| MkDocs Material | Markdown だけで書く運用ドキュメント | このページ |
| Svelte 5 | コンパイラと Runes で書く同じ見た目 | [../svelte/](../svelte/) |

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
packages/styles   CSS 変数と uc- クラス
packages/react    React 実装
apps/vite         Vite + React カタログ
apps/astro        Astro + MDX ドキュメント
apps/mkdocs       MkDocs Material ドキュメント
apps/svelte       Svelte 5 カタログ
```

## 方針

- 文字サイズは大見出し 1.75rem、節見出し 1.25rem、本文 1rem、補足 0.875rem の 4 段だけ。
- 色は CSS 変数で定義し、ライト・ダークの両方で 4.5:1 以上のコントラストを保つ。
- 状態は色だけでなく、見出し・アイコン・形でも示す。
- 操作が必要な部品はネイティブ要素（button、input、details、dialog）を土台にする。

!!! note "スタイルの共有"
    `apps/mkdocs/scripts/copy-assets.mjs` が `packages/styles/src` を `docs/assets/styles` にコピーします。MkDocs 側で CSS を持たず、元のトークンをそのまま使います。
