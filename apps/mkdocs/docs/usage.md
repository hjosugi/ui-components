# 使い方

## CSS を読み込む

モノレポの `packages/styles` をそのまま参照します。

```css
@import "@ui/styles/index.css";
```

HTML から直接使う場合は、`pnpm build` が `public/assets/styles/index.css` に出力する CSS を 1 枚読み込みます。公開サイトでは次のパスになります。

```html
<link rel="stylesheet" href="/ui-components/assets/styles/index.css" />
```

CSS は `tokens.css` → `base.css` → `components.css` の順に読み込まれます。`uc-` クラスだけを使う場合は、この 1 枚で完結します。

## HTML で使う

JavaScript を使わず、`uc-` クラスだけで同じ見た目になります。

```html
<button class="uc-btn">保存</button>
<button class="uc-btn uc-btn--secondary">下書き</button>

<div class="uc-card">
  <div class="uc-card__body">本文</div>
</div>
```

## React で使う

```tsx
import { Badge, Button, Card, CardBody } from "@ui/react";

export function SaveButton() {
  return (
    <Card>
      <CardBody>
        <div className="uc-row">
          <Badge tone="accent">新規</Badge>
          <Button>保存</Button>
        </div>
      </CardBody>
    </Card>
  );
}
```

## テーマ

OS の設定に追従します。手動で固定するときは `data-theme` を指定します。

```html
<html data-theme="dark">
```

MkDocs 側では `docs/assets/theme.js` が Material の配色切り替えを `data-theme` に同期しています。

## アクセシビリティ

- 見た目だけのアイコンボタンには `aria-label` を付ける。
- 選択状態は `aria-selected`、`aria-pressed`、`aria-current` で示す。
- モーダルは `dialog` 要素を使い、`showModal()` で開く。
- アコーディオンは `details` / `summary` を使い、JavaScript なしでも開閉できる。
- アニメーションは `prefers-reduced-motion` で止まる。

!!! tip "確認すること"
    通常の文字は背景と 4.5:1 以上、大きな文字は 3:1 以上のコントラストを確保します。320 CSS px 幅と文字の 200% 拡大でも、欠け・重なりがないか確認します。
