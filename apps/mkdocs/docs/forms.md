# フォーム

入力部品は `Field` でラベル・補足・エラーをまとめます。ラベルは必ず入力に結び付けます。

## テキスト入力

<div class="doc-example">
  <div class="uc-grid" style="--uc-grid-min: 17rem">
    <div class="uc-field">
      <label class="uc-label" for="doc-email">メールアドレス <span class="uc-label__required" aria-hidden="true">*</span></label>
      <input class="uc-input" id="doc-email" type="email" placeholder="you@example.com" required />
      <span class="uc-help">招待メールをこのアドレスに送ります。</span>
    </div>
    <div class="uc-field">
      <label class="uc-label" for="doc-plan">プラン</label>
      <select class="uc-select" id="doc-plan">
        <option>Free</option>
        <option selected>Team</option>
        <option>Enterprise</option>
      </select>
    </div>
    <div class="uc-field">
      <label class="uc-label" for="doc-note">メモ</label>
      <textarea class="uc-textarea" id="doc-note" rows="3">レビューは金曜までにお願いします。</textarea>
    </div>
    <div class="uc-field">
      <label class="uc-label" for="doc-pass">パスワード</label>
      <input class="uc-input" id="doc-pass" type="password" value="abc" aria-invalid="true" aria-describedby="doc-pass-error" />
      <span class="uc-error" id="doc-pass-error" role="alert">8 文字以上で入力してください。</span>
    </div>
  </div>
</div>

```html
<label class="uc-field" for="email">
  <span class="uc-label">メールアドレス</span>
  <input class="uc-input" id="email" type="email" placeholder="you@example.com" />
  <span class="uc-help">招待メールを送ります。</span>
</label>

<input class="uc-input" aria-invalid="true" aria-describedby="password-error" />
<span class="uc-error" id="password-error" role="alert">8 文字以上で入力してください。</span>
```

## 選択

<div class="doc-example">
  <div class="uc-grid" style="--uc-grid-min: 16rem">
    <div class="uc-choice-group" role="group" aria-label="通知の種類">
      <label class="uc-choice">
        <input type="checkbox" checked />
        <span class="uc-choice__text">
          <span>メール通知</span>
          <span class="uc-choice__hint">重要な更新だけを受け取る</span>
        </span>
      </label>
      <label class="uc-choice">
        <input type="checkbox" />
        <span class="uc-choice__text"><span>プッシュ通知</span></span>
      </label>
      <label class="uc-choice">
        <input type="checkbox" disabled />
        <span class="uc-choice__text"><span>週次レポート</span></span>
      </label>
    </div>
    <div class="uc-choice-group" role="radiogroup" aria-label="公開範囲">
      <label class="uc-choice">
        <input type="radio" name="doc-visibility" checked />
        <span class="uc-choice__text"><span>全員に公開</span></span>
      </label>
      <label class="uc-choice">
        <input type="radio" name="doc-visibility" />
        <span class="uc-choice__text"><span>チームだけ</span></span>
      </label>
      <label class="uc-choice">
        <input type="radio" name="doc-visibility" />
        <span class="uc-choice__text"><span>自分のみ</span></span>
      </label>
    </div>
    <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
      <label class="uc-switch">
        <input type="checkbox" role="switch" checked />
        <span class="uc-switch__track" aria-hidden="true"></span>
        <span>通知を受け取る</span>
      </label>
      <div>
        <label class="uc-label" for="doc-volume">音量</label>
        <div class="uc-slider">
          <input id="doc-volume" type="range" min="0" max="100" value="60" />
          <span class="uc-slider__value" aria-hidden="true">60%</span>
        </div>
      </div>
    </div>
  </div>
</div>

## ライブデモ

入力に反応する例は React カタログで確認できます。MkDocs 側は静的な見本だけを載せ、状態を持つ部品は実装側のページへリンクします。

- [フォームのライブデモ（Vite + React）](../../vite/#inputs)
- [フォームのライブデモ（Svelte 5）](../../svelte/#forms)

## 注意

- エラーは色だけでなく、テキストと `aria-invalid` で示します。
- 必須項目は `required` を付け、ラベルにも印を出します。
- 補足とエラーは `aria-describedby` で結び付けます。
