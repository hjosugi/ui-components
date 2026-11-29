# アクション

## Button

主操作は 1 画面に 1 つ。副操作は `secondary`、取り消せない操作は `danger` にします。

<div class="doc-example">
  <p class="uc-small uc-muted" style="margin:0">種類</p>
  <div class="uc-row">
    <button class="uc-btn">保存する</button>
    <button class="uc-btn uc-btn--secondary">下書き</button>
    <button class="uc-btn uc-btn--ghost">キャンセル</button>
    <button class="uc-btn uc-btn--danger">削除</button>
  </div>
  <p class="uc-small uc-muted" style="margin:0">サイズ・ローディング・無効</p>
  <div class="uc-row">
    <button class="uc-btn uc-btn--sm">Small</button>
    <button class="uc-btn uc-btn--lg">Large</button>
    <button class="uc-btn" disabled aria-busy="true">
      <span class="uc-spinner" aria-hidden="true"></span>送信中
    </button>
    <button class="uc-btn" disabled>無効</button>
  </div>
</div>

```html
<button class="uc-btn">保存する</button>
<button class="uc-btn uc-btn--secondary">下書き</button>
<button class="uc-btn uc-btn--ghost">キャンセル</button>
<button class="uc-btn uc-btn--danger">削除</button>
<button class="uc-btn uc-btn--sm">Small</button>
```

```tsx
<Button>保存する</Button>
<Button variant="secondary">下書き</Button>
<Button variant="ghost">キャンセル</Button>
<Button variant="danger">削除</Button>
```

## IconButton

見た目がアイコンだけでも、名前は必ず付けます。

<div class="doc-example">
  <div class="uc-row">
    <button class="uc-icon-btn" aria-label="検索">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>
    </button>
    <button class="uc-icon-btn" aria-label="通知">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg>
    </button>
    <button class="uc-icon-btn uc-icon-btn--ghost" aria-label="削除">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg>
    </button>
  </div>
</div>

```tsx
import { Icon, IconButton } from "@ui/react";

<IconButton label="検索" icon={<Icon name="search" size={18} />} />
<IconButton label="削除" ghost icon={<Icon name="trash" size={18} />} />
```

## キーボード表記

<div class="doc-example">
  <p style="margin:0">コマンドパレットは <kbd class="uc-kbd">Ctrl</kbd> + <kbd class="uc-kbd">K</kbd> で開きます。</p>
</div>

## 注意

- ボタンの文言は操作を名指しします。「OK」「実行」より「削除する」「保存する」。
- ローディング中は `aria-busy` が付き、二重送信を防ぐため `disabled` になります。
- リンクには `<a class="uc-btn">` を使い、ボタンと混同しないようにします。
