# フィードバック

## Alert

4 種類を色・アイコン・見出しの 3 つで区別します。

<div class="doc-example">
  <div class="uc-alert uc-alert--info" role="status">
    <span class="uc-alert__icon" aria-hidden="true">i</span>
    <div class="uc-alert__body">
      <h3 class="uc-alert__title" style="margin-top:0">メンテナンスのお知らせ</h3>
      <p>12月1日 02:00 から 30 分ほど、一部の API が利用できません。</p>
    </div>
  </div>
  <div class="uc-alert uc-alert--success" role="status">
    <span class="uc-alert__icon" aria-hidden="true">✓</span>
    <div class="uc-alert__body">
      <h3 class="uc-alert__title" style="margin-top:0">保存しました</h3>
      <p>変更内容はすべての端末に反映されます。</p>
    </div>
  </div>
  <div class="uc-alert uc-alert--warning" role="status">
    <span class="uc-alert__icon" aria-hidden="true">!</span>
    <div class="uc-alert__body">
      <h3 class="uc-alert__title" style="margin-top:0">確認が必要です</h3>
      <p>請求先の住所が未入力です。</p>
    </div>
  </div>
  <div class="uc-alert uc-alert--danger" role="alert">
    <span class="uc-alert__icon" aria-hidden="true">!</span>
    <div class="uc-alert__body">
      <h3 class="uc-alert__title" style="margin-top:0">アップロードに失敗しました</h3>
      <p>ファイルサイズを 10 MB 以下にしてください。</p>
    </div>
  </div>
</div>

```html
<div class="uc-alert uc-alert--danger" role="alert">
  <span class="uc-alert__icon" aria-hidden="true">!</span>
  <div class="uc-alert__body">
    <h3 class="uc-alert__title">アップロードに失敗しました</h3>
    <p>ファイルサイズを 10 MB 以下にしてください。</p>
  </div>
</div>
```

## Toast

<div class="doc-example">
  <div class="uc-toast-stack">
    <div class="uc-toast uc-toast--success" role="status">
      <div class="uc-toast__body">
        <p class="uc-toast__title">保存しました</p>
        変更は自動的に同期されます。
      </div>
      <button class="uc-toast__close" aria-label="閉じる">×</button>
    </div>
    <div class="uc-toast uc-toast--danger" role="alert">
      <div class="uc-toast__body">
        <p class="uc-toast__title">接続が切れました</p>
        ネットワークを確認して再試行してください。
      </div>
      <button class="uc-toast__close" aria-label="閉じる">×</button>
    </div>
  </div>
</div>

## Progress / Spinner / Skeleton

<div class="doc-example">
  <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4);width:100%">
    <div style="width:100%">
      <p class="uc-small uc-muted">アップロード 64%</p>
      <div class="uc-progress" role="progressbar" aria-label="アップロード" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100">
        <div class="uc-progress__bar" style="width: 64%"></div>
      </div>
    </div>
    <div style="width:100%">
      <p class="uc-small uc-muted">成功率 92%</p>
      <div class="uc-progress uc-progress--success" role="progressbar" aria-label="成功率" aria-valuenow="92" aria-valuemin="0" aria-valuemax="100">
        <div class="uc-progress__bar" style="width: 92%"></div>
      </div>
    </div>
    <div class="uc-row">
      <span class="uc-spinner" role="status"><span class="uc-visually-hidden">読み込み中</span></span>
      <span class="uc-spinner uc-spinner--lg" role="status"><span class="uc-visually-hidden">読み込み中</span></span>
      <button class="uc-btn" aria-busy="true" disabled><span class="uc-spinner" aria-hidden="true"></span>保存中</button>
    </div>
    <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-2);width:100%">
      <span class="uc-skeleton" aria-hidden="true"></span>
      <span class="uc-skeleton" style="width:70%" aria-hidden="true"></span>
      <div class="uc-row">
        <span class="uc-skeleton uc-skeleton--circle" aria-hidden="true"></span>
        <span class="uc-skeleton" style="width:40%" aria-hidden="true"></span>
      </div>
    </div>
  </div>
</div>

## Empty state

<div class="doc-example">
  <div class="uc-empty">
    <span class="uc-empty__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 13h4l2 3h4l2-3h4"></path><path d="M5 5h14l2 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5Z"></path></svg>
    </span>
    <h3 class="uc-empty__title">まだデプロイがありません</h3>
    <p class="uc-empty__text">リポジトリを接続すると、main への push で自動的にデプロイされます。</p>
    <div class="uc-empty__actions">
      <button class="uc-btn">リポジトリを接続</button>
    </div>
  </div>
</div>

## Modal / ライブデモ

`dialog` 要素を使い、Escape とフォーカスの閉じ込めはブラウザに任せます。MkDocs は静的なので、操作が必要な例は Vite カタログを埋め込みます。

<div class="doc-example">
  <iframe src="../../vite/#modal" title="Modal のライブデモ（Vite + React）" loading="lazy"></iframe>
</div>

```html
<dialog class="uc-modal" aria-labelledby="delete-title">
  <div class="uc-modal__header">
    <h2 class="uc-modal__title" id="delete-title">変更を破棄しますか？</h2>
  </div>
  <div class="uc-modal__body">保存していない変更は失われます。</div>
  <div class="uc-modal__footer">
    <button class="uc-btn uc-btn--ghost">編集に戻る</button>
    <button class="uc-btn uc-btn--danger">破棄する</button>
  </div>
</dialog>
```
