
# API リファレンス

`@ui/react` の主な props です。記載のない props は、そのままネイティブ要素へ渡ります。HTML だけを使う場合は [デザイントークン](../tokens/) と `uc-` クラスを参照してください。

## アクション

### Button

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"primary"` | 役割 |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 高さと余白 |
| `loading` | `boolean` | `false` | スピナー表示、`disabled`、`aria-busy` |
| `block` | `boolean` | `false` | 幅いっぱいに広げる |
| `icon` | `ReactNode` | — | 先頭に置くアイコン |

### IconButton

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` | `string` | 必須 | `aria-label` と `title` |
| `icon` | `ReactNode` | 必須 | 表示するアイコン |
| `size` | `"sm" \| "md"` | `"md"` | 一辺の長さ |
| `ghost` | `boolean` | `false` | 枠と背景を消す |

## フォーム

### Field

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | ラベル |
| `htmlFor` | `string` | — | 対応する入力の `id` |
| `hint` | `ReactNode` | — | 補足。エラーがあるときは出さない |
| `error` | `ReactNode` | — | エラー。`role="alert"` |
| `required` | `boolean` | `false` | ラベルに必須の印を付ける |

### Input / Textarea / Select

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `invalid` | `boolean` | `false` | `aria-invalid` を付ける（Input / Textarea） |

### Checkbox / Radio / Switch

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | 必須 | 表示名 |
| `hint` | `ReactNode` | — | 補足（Checkbox / Radio） |

### Slider

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` | `string` | 必須 | 読み上げ用の名前 |
| `formatValue` | `(value: number) => string` | — | 右側に出す表示 |

### FileDrop

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` | `string` | `"ファイルを選択"` | 見出し |
| `hint` | `string` | ドラッグ & ドロップの説明 | 補足 |
| `accept` | `string` | — | 受け付ける種類 |
| `multiple` | `boolean` | `false` | 複数選択 |
| `onFiles` | `(files: File[]) => void` | — | 選択・削除のたびに呼ばれる |

## 表示

### Badge / Chip / Kbd

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `tone` | `"neutral" \| "accent" \| "success" \| "warning" \| "danger" \| "info"` | `"neutral"` | Badge の色 |
| `outline` | `boolean` | `false` | 枠線だけにする |
| `dot` | `boolean` | `false` | 状態の点を付ける |

### Card

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `raised` | `boolean` | `false` | 影を付ける |
| `interactive` | `boolean` | `false` | ホバーで境界と影を変える |

`CardHeader` は `title`、`subtitle`、`actions` を受け取ります。

### Table

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `caption` | `ReactNode` | — | 表の説明 |
| `striped` | `boolean` | `false` | 偶数行に背景 |
| `compact` | `boolean` | `false` | 余白を詰める |

### DataTable

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `columns` | `DataColumn<T>[]` | 必須 | 列定義 |
| `rows` | `T[]` | 必須 | データ |
| `rowKey` | `(row: T) => string` | 必須 | 行のキー |
| `caption` | `ReactNode` | — | 表の説明 |
| `initialSort` | `{ key: string; direction: "asc" \| "desc" }` | — | 初期の並び順 |

`DataColumn` は `key`、`header`、`sortable`、`align`、`render`、`sortValue` を持ちます。

### Calendar

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `initialYear` | `number` | 今年 | 初期表示の年 |
| `initialMonth` | `number` | 今月（0 始まり） | 初期表示の月 |
| `defaultSelected` | `string` | — | `YYYY-MM-DD` |
| `onSelect` | `(date: string) => void` | — | 日付を選んだとき |

### Stat / Sparkline

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` / `value` | `ReactNode` | 必須 | 見出しと値 |
| `delta` | `ReactNode` | — | 増減 |
| `direction` | `"up" \| "down" \| "flat"` | `"flat"` | 矢印と色 |
| `values` | `number[]` | 必須 | Sparkline の値 |

## フィードバック

### Alert / Toast

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `tone` | `"info" \| "success" \| "warning" \| "danger"` | `"info"` | 種類 |
| `title` | `ReactNode` | — | 見出し |
| `icon` | `ReactNode \| null` | 種類ごとの既定 | `null` で非表示（Alert） |
| `onClose` | `() => void` | — | 閉じる操作 |

### Modal / Drawer

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `open` | `boolean` | 必須 | 開閉 |
| `onClose` | `() => void` | 必須 | 閉じたとき |
| `title` | `ReactNode` | 必須 | ダイアログの名前 |
| `footer` | `ReactNode` | — | 操作 |
| `children` | `ReactNode` | — | 本文 |

### Progress

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `value` | `number` | 必須 | 現在値 |
| `max` | `number` | `100` | 最大値 |
| `tone` | `"accent" \| "success" \| "danger"` | `"accent"` | 色 |
| `label` | `string` | `"Progress"` | 読み上げ用の名前 |

### EmptyState

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `title` | `ReactNode` | 必須 | 何がないか |
| `text` | `ReactNode` | — | 理由と次の一歩 |
| `actions` | `ReactNode` | — | 操作 |

## ナビゲーション

### Tabs

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `items` | `TabItem[]` | 必須 | `id`、`label`、`content`、`disabled` |
| `defaultValue` | `string` | 先頭 | 初期選択 |
| `variant` | `"underline" \| "pills"` | `"underline"` | 見た目 |
| `label` | `string` | `"Tabs"` | タブ一覧の名前 |

### Accordion

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `items` | `AccordionItem[]` | 必須 | `id`、`title`、`content` |
| `defaultOpen` | `string[]` | `[]` | 最初から開く id |

### Pagination

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `current` | `number` | 必須 | 現在のページ |
| `total` | `number` | 必須 | 総ページ数 |
| `onChange` | `(page: number) => void` | 必須 | 移動 |

### Breadcrumb / Navbar

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `items` | `{ label: ReactNode; href?: string }[]` | 必須 | パンくず |
| `brand` | `ReactNode` | 必須 | ブランド |
| `links` | `NavbarLink[]` | `[]` | `label`、`href`、`current` |
| `actions` | `ReactNode` | — | 右側の操作 |

### Stepper / Segmented

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `steps` | `ReactNode[]` | 必須 | 手順 |
| `current` | `number` | 必須 | 現在の手順 |
| `options` | `{ value: string; label: ReactNode }[]` | 必須 | 選択肢 |
| `value` | `string` | 必須 | 選択中 |
| `onChange` | `(value: string) => void` | 必須 | 変更時 |

### Rating

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `value` | `number` | `0` | 現在の評価 |
| `onChange` | `(value: number) => void` | — | 変更時 |
| `max` | `number` | `5` | 最大値 |

### Dropdown / Tooltip

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `label` | `string` | 必須 | 開くボタンの文言 |
| `items` | `MenuItem[]` | 必須 | `id`、`label`、`onSelect`、`checked`、`separatorBefore` |
| `align` | `"start" \| "end"` | `"start"` | メニューの寄せ |
| `content` | `string` | 必須 | Tooltip の文言 |

### CommandPalette

| prop | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `open` | `boolean` | 必須 | 開閉 |
| `onClose` | `() => void` | 必須 | 閉じたとき |
| `items` | `CommandItem[]` | 必須 | `id`、`label`、`hint`、`group`、`keywords` |
| `onSelect` | `(item: CommandItem) => void` | — | 実行 |
| `placeholder` | `string` | `"コマンドを検索"` | 入力欄 |
| `emptyText` | `string` | 一致なしの文言 | 0 件のとき |
