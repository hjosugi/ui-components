# レイアウト

## ページ見出し

ページの目的・説明・主操作を 1 か所にまとめます。見出しは 1 ページに 1 つです。

```html
<header class="uc-page-header">
  <div>
    <p class="uc-eyebrow">プロジェクト</p>
    <h1>UI Components</h1>
    <p>同じ見た目を使うための部品カタログ。</p>
  </div>
  <div class="uc-row">
    <button class="uc-btn uc-btn--secondary">リポジトリ</button>
    <button class="uc-btn">部品を追加</button>
  </div>
</header>
```

```tsx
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
/>
```

## グリッド

`uc-grid` は `auto-fit` なので、幅が狭くなると自動で 1 列になります。最小幅は `--uc-grid-min` で指定します。

<div class="doc-example">
  <div class="uc-grid" style="--uc-grid-min: 14rem;width:100%">
    <article class="uc-card uc-card--interactive">
      <div class="uc-card__header">
        <div>
          <h3 class="uc-card__title">Buttons</h3>
          <p class="uc-card__subtitle">主操作と副操作を分ける。</p>
        </div>
        <span class="uc-badge uc-badge--outline">Actions</span>
      </div>
      <div class="uc-card__footer">
        <button class="uc-btn uc-btn--ghost uc-btn--sm">例を見る →</button>
      </div>
    </article>
    <article class="uc-card uc-card--interactive">
      <div class="uc-card__header">
        <div>
          <h3 class="uc-card__title">Forms</h3>
          <p class="uc-card__subtitle">入力と検証の状態を揃える。</p>
        </div>
        <span class="uc-badge uc-badge--outline">Forms</span>
      </div>
      <div class="uc-card__footer">
        <button class="uc-btn uc-btn--ghost uc-btn--sm">例を見る →</button>
      </div>
    </article>
    <article class="uc-card uc-card--interactive">
      <div class="uc-card__header">
        <div>
          <h3 class="uc-card__title">Tables</h3>
          <p class="uc-card__subtitle">比較しやすい列と数値。</p>
        </div>
        <span class="uc-badge uc-badge--outline">Data</span>
      </div>
      <div class="uc-card__body">
        <p class="uc-small uc-muted">数値列は右揃え、等幅数字。</p>
      </div>
    </article>
  </div>
</div>

## フッター

<div class="doc-example">
  <footer class="uc-footer" style="width:100%">
    <div class="uc-row" style="justify-content: space-between">
      <span>© 2026 ui-components</span>
      <span class="uc-row" style="--uc-row-gap: var(--uc-space-4)">
        <a href="../../vite/">React</a>
        <a href="../">MkDocs</a>
        <a href="../../svelte/">Svelte</a>
      </span>
    </div>
  </footer>
</div>

## 余白の決め方

- 関連する項目は近づけ、節の間は広く取ります。
- 本文の幅は 46rem 程度までに抑えます。
- 狭い幅では、文字を縮めるのではなく先に段組みと折り返しを変えます。
