# ナビゲーション

## Tabs

矢印キー・Home・End でタブを移動できます。MkDocs は静的なので、操作が必要な例は Vite カタログを埋め込みます。

<div class="doc-example">
  <iframe src="../../vite/#tabs" title="Tabs のライブデモ（Vite + React）" loading="lazy"></iframe>
</div>

```html
<div class="uc-tabs">
  <div class="uc-tablist" role="tablist" aria-label="プロジェクト">
    <button class="uc-tab" role="tab" aria-selected="true" aria-controls="panel-overview" id="tab-overview">概要</button>
    <button class="uc-tab" role="tab" aria-selected="false" tabindex="-1" aria-controls="panel-activity" id="tab-activity">アクティビティ</button>
  </div>
  <div class="uc-tabpanel" role="tabpanel" id="panel-overview" aria-labelledby="tab-overview">概要です。</div>
</div>
```

## Accordion

`details` / `summary` を使うので、JavaScript なしでも開閉できます。

<div class="doc-example">
  <div class="uc-accordion">
    <details class="uc-accordion__item" open>
      <summary>このカタログは何ですか？</summary>
      <div class="uc-accordion__content">同じ CSS を 4 つの構成で使うためのサンプル集です。</div>
    </details>
    <details class="uc-accordion__item">
      <summary>CSS だけでも使えますか？</summary>
      <div class="uc-accordion__content">はい。uc- クラスを付けるだけで動作します。</div>
    </details>
    <details class="uc-accordion__item">
      <summary>ダークモードには対応していますか？</summary>
      <div class="uc-accordion__content">OS の設定に追従し、data-theme で固定できます。</div>
    </details>
  </div>
</div>

## Breadcrumb / Pagination

<div class="doc-example">
  <nav class="uc-breadcrumb" aria-label="Breadcrumb">
    <ol>
      <li><a href="../">ホーム</a></li>
      <li><a href="./">ナビゲーション</a></li>
      <li><span aria-current="page">ui-components</span></li>
    </ol>
  </nav>
  <nav aria-label="ページ送り">
    <ul class="uc-pagination">
      <li><button class="uc-pagination__link" aria-label="前のページ">‹</button></li>
      <li><button class="uc-pagination__link">3</button></li>
      <li><button class="uc-pagination__link" aria-current="page">4</button></li>
      <li><button class="uc-pagination__link">5</button></li>
      <li><button class="uc-pagination__link" aria-label="次のページ">›</button></li>
    </ul>
  </nav>
</div>

## Navbar

<div class="doc-example">
  <header class="uc-navbar" style="width:100%">
    <a class="uc-navbar__brand" href="#">Acme Console</a>
    <nav aria-label="メイン">
      <ul class="uc-navbar__nav">
        <li><a class="uc-navbar__link" href="#" aria-current="page">概要</a></li>
        <li><a class="uc-navbar__link" href="#">デプロイ</a></li>
        <li><a class="uc-navbar__link" href="#">設定</a></li>
      </ul>
    </nav>
    <div class="uc-navbar__actions">
      <button class="uc-icon-btn uc-icon-btn--ghost" aria-label="通知">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg>
      </button>
      <span class="uc-avatar uc-avatar--sm" title="Hiro Sugi">HS</span>
    </div>
  </header>
</div>

## Stepper / Segmented

<div class="doc-example">
  <ol class="uc-stepper" style="width:100%">
    <li class="uc-stepper__step uc-stepper__step--done">
      <span class="uc-stepper__marker" aria-hidden="true">✓</span>プラン
    </li>
    <li class="uc-stepper__step" aria-current="step">
      <span class="uc-stepper__marker" aria-hidden="true">2</span>支払い
    </li>
    <li class="uc-stepper__step">
      <span class="uc-stepper__marker" aria-hidden="true">3</span>確認
    </li>
  </ol>
  <div class="uc-segmented" role="group" aria-label="表示密度">
    <button class="uc-segmented__option" aria-pressed="false">コンパクト</button>
    <button class="uc-segmented__option" aria-pressed="true">標準</button>
    <button class="uc-segmented__option" aria-pressed="false">ゆったり</button>
  </div>
</div>

## Rating / Tooltip

<div class="doc-example">
  <div class="uc-row">
    <div class="uc-rating" role="group" aria-label="満足度: 4 / 5">
      <button class="uc-rating__star" aria-pressed="true" aria-label="1 / 5">★</button>
      <button class="uc-rating__star" aria-pressed="true" aria-label="2 / 5">★</button>
      <button class="uc-rating__star" aria-pressed="true" aria-label="3 / 5">★</button>
      <button class="uc-rating__star" aria-pressed="true" aria-label="4 / 5">★</button>
      <button class="uc-rating__star" aria-pressed="false" aria-label="5 / 5">★</button>
      <span class="uc-rating__value">4/5</span>
    </div>
    <span class="uc-tooltip" data-tooltip="この操作は取り消せません">
      <button class="uc-btn uc-btn--secondary">削除</button>
    </span>
  </div>
</div>

## 注意

- 現在のページは `aria-current="page"`、手順は `aria-current="step"` で示します。
- タブは `role="tablist"`、`role="tab"`、`role="tabpanel"` を組みで使います。
- Tooltip はホバーだけでなく、フォーカスでも表示します。
