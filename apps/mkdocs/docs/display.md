# 表示

## Badge / Chip / Kbd

<div class="doc-example">
  <div class="uc-row">
    <span class="uc-badge">下書き</span>
    <span class="uc-badge uc-badge--accent">新着</span>
    <span class="uc-badge uc-badge--success"><span class="uc-badge__dot" aria-hidden="true"></span>稼働中</span>
    <span class="uc-badge uc-badge--warning">保留</span>
    <span class="uc-badge uc-badge--danger">失敗</span>
    <span class="uc-badge uc-badge--outline">outline</span>
  </div>
  <div class="uc-row">
    <span class="uc-chip">React</span>
    <span class="uc-chip">アクセシビリティ</span>
    <span class="uc-chip">CSS</span>
  </div>
  <p style="margin:0">コマンドパレットは <kbd class="uc-kbd">Ctrl</kbd> + <kbd class="uc-kbd">K</kbd> で開きます。</p>
</div>

```html
<span class="uc-badge uc-badge--success">
  <span class="uc-badge__dot" aria-hidden="true"></span>稼働中
</span>
<span class="uc-chip">React</span>
<kbd class="uc-kbd">Ctrl</kbd>
```

## Avatar

<div class="doc-example">
  <div class="uc-row">
    <span class="uc-avatar uc-avatar--lg" title="Hiro Sugi">HS</span>
    <span class="uc-avatar" title="Mina Sato">MS</span>
    <span class="uc-avatar uc-avatar--sm" title="Ken Ito">KI</span>
  </div>
  <span class="uc-avatar-group">
    <span class="uc-avatar" title="Hiro Sugi">HS</span>
    <span class="uc-avatar" title="Mina Sato">MS</span>
    <span class="uc-avatar" title="Ken Ito">KI</span>
    <span class="uc-avatar" title="Aki Mori">AM</span>
  </span>
</div>

## Card

<div class="doc-example">
  <article class="uc-card uc-card--raised" style="max-width: 26rem">
    <div class="uc-card__header">
      <div>
        <h3 class="uc-card__title">週次リリース 0.8</h3>
        <p class="uc-card__subtitle">2026年11月29日 10:00 公開予定</p>
      </div>
      <span class="uc-badge uc-badge--success">準備完了</span>
    </div>
    <div class="uc-card__body">ナビゲーションとフォーム部品の改善を含みます。</div>
    <div class="uc-card__footer">
      <button class="uc-btn uc-btn--ghost uc-btn--sm">差分を見る</button>
      <button class="uc-btn uc-btn--sm">リリースノート</button>
    </div>
  </article>
</div>

## Stat / Sparkline

数値は 1.75rem で示し、増減は記号と色の両方で表します。

<div class="doc-example">
  <div class="uc-grid" style="--uc-grid-min: 12rem">
    <div class="uc-stat">
      <span class="uc-stat__label">月間利用者</span>
      <span class="uc-stat__value">12,480</span>
      <span class="uc-stat__delta uc-stat__delta--up">↑ 8.2%</span>
      <span class="uc-stat__hint">前月比</span>
    </div>
    <div class="uc-stat">
      <span class="uc-stat__label">稼働率</span>
      <span class="uc-stat__value">99.95%</span>
      <span class="uc-stat__delta uc-stat__delta--down">↓ 0.03%</span>
      <span class="uc-stat__hint">直近 30 日</span>
    </div>
    <div class="uc-stat">
      <span class="uc-stat__label">直近 14 日のセッション</span>
      <svg class="uc-sparkline" viewBox="0 0 100 48" preserveAspectRatio="none" role="img" aria-label="セッション推移">
        <polygon class="uc-sparkline__area" points="0,48 0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13 100,48"></polygon>
        <polyline class="uc-sparkline__line" points="0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13" vector-effect="non-scaling-stroke"></polyline>
      </svg>
    </div>
  </div>
</div>

## Table

<div class="doc-example">
  <div class="uc-table-wrap" style="width:100%">
    <table class="uc-table uc-table--striped">
      <caption>直近のデプロイ</caption>
      <thead>
        <tr>
          <th scope="col">環境</th>
          <th scope="col">状態</th>
          <th scope="col" class="uc-table__num">所要時間</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>production</td>
          <td><span class="uc-badge uc-badge--success">成功</span></td>
          <td class="uc-table__num">2m 14s</td>
        </tr>
        <tr>
          <td>staging</td>
          <td><span class="uc-badge uc-badge--success">成功</span></td>
          <td class="uc-table__num">1m 48s</td>
        </tr>
        <tr>
          <td>preview</td>
          <td><span class="uc-badge uc-badge--warning">実行中</span></td>
          <td class="uc-table__num">—</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

## Timeline

<div class="doc-example">
  <ol class="uc-timeline">
    <li class="uc-timeline__item">
      <span class="uc-timeline__time">11月29日 09:40</span>
      <p class="uc-timeline__title">レビュー依頼を送信</p>
      <p class="uc-timeline__body">2 名のレビュアーに通知しました。</p>
    </li>
    <li class="uc-timeline__item">
      <span class="uc-timeline__time">11月29日 11:05</span>
      <p class="uc-timeline__title">デザイン確認が完了</p>
      <p class="uc-timeline__body">コントラストと文字サイズを確認済み。</p>
    </li>
    <li class="uc-timeline__item">
      <span class="uc-timeline__time">11月29日 14:20</span>
      <p class="uc-timeline__title">main にマージ</p>
      <p class="uc-timeline__body">自動デプロイが開始されます。</p>
    </li>
  </ol>
</div>
