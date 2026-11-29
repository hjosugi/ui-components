# 応用パターン

単体の部品を組み合わせた、少し大きめのパターンです。MkDocs は静的なので、操作が必要なものは Vite カタログを埋め込みます。

## Command palette

`Ctrl + K`（macOS は `Cmd + K`）で開きます。検索、矢印キー、Enter、Escape に対応します。

<div class="doc-example">
  <iframe src="../../vite/#command-palette" title="Command palette のライブデモ（Vite + React）" loading="lazy"></iframe>
</div>

```tsx
<CommandPalette
  open={open}
  onClose={() => setOpen(false)}
  onSelect={(item) => run(item)}
  items={[
    { id: "deploy", label: "デプロイを開始", hint: "production" },
    { id: "logs", label: "ログを開く", hint: "直近 1 時間" },
  ]}
/>
```

## Drawer

右から開く設定パネルです。`dialog` なので、Escape とフォーカスの閉じ込めはブラウザに任せられます。

<div class="doc-example">
  <iframe src="../../vite/#drawer" title="Drawer のライブデモ（Vite + React）" loading="lazy"></iframe>
</div>

```html
<dialog class="uc-drawer" aria-labelledby="drawer-title">
  <div class="uc-drawer__header">
    <h2 class="uc-drawer__title" id="drawer-title">通知設定</h2>
    <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" aria-label="閉じる">×</button>
  </div>
  <div class="uc-drawer__body">…</div>
  <div class="uc-drawer__footer">
    <button class="uc-btn uc-btn--ghost">キャンセル</button>
    <button class="uc-btn">保存</button>
  </div>
</dialog>
```

## DataTable

列見出しを押すと並び替えます。`aria-sort` と数値列の右揃えを備えています。

<div class="doc-example">
  <iframe src="../../vite/#data-table" title="DataTable のライブデモ（Vite + React）" loading="lazy"></iframe>
</div>

```html
<div class="uc-table-wrap">
  <table class="uc-table">
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending">
          <button class="uc-table__sort" data-sorted="true">
            環境<span class="uc-table__sort-icon" aria-hidden="true">↑</span>
          </button>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr><td>production</td></tr>
    </tbody>
  </table>
</div>
```

## Calendar

月の移動と日付選択ができます。今日は `aria-current="date"`、選択日は `aria-pressed` で示します。

<div class="doc-example">
  <iframe src="../../vite/#calendar" title="Calendar のライブデモ（Vite + React）" loading="lazy"></iframe>
</div>

## FileDrop

JavaScript なしで見た目だけを再現する場合は、`label` と非表示の `input[type=file]` を組み合わせます。

<div class="doc-example">
  <label class="uc-dropzone">
    <span class="uc-dropzone__icon" aria-hidden="true">↑</span>
    <span class="uc-dropzone__title">ファイルを選択</span>
    <span class="uc-dropzone__hint">クリックまたはドラッグ &amp; ドロップ</span>
    <input type="file" class="uc-visually-hidden" multiple accept="image/*,.pdf" />
  </label>
</div>

```html
<label class="uc-dropzone">
  <span class="uc-dropzone__title">ファイルを選択</span>
  <span class="uc-dropzone__hint">クリックまたはドラッグ &amp; ドロップ</span>
  <input type="file" class="uc-visually-hidden" multiple />
</label>
```

## Description list

用語と値を対で並べます。狭い幅では 1 列に折り返します。

<div class="doc-example">
  <dl class="uc-desc">
    <dt>リリース</dt>
    <dd>0.8.0（2026年11月29日）</dd>
    <dt>破壊的変更</dt>
    <dd>なし</dd>
    <dt>ロールバック</dt>
    <dd>タグ 0.7.3 に戻すだけです。</dd>
  </dl>
</div>

## 組み合わせのヒント

- コマンドパレットの項目は、実際の操作名（「デプロイを開始」）にする。装飾のラベルは足さない。
- ドロワーには設定や補足だけを置き、主操作はページ側に残す。
- 表の並び替えは、現在の方向を `aria-sort` と矢印の両方で示す。
- カレンダーは「今日」と「選択中」を別の手がかりで示す。
