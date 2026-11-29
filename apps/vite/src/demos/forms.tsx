import { useState } from "react";
import type { CSSProperties } from "react";
import { Checkbox, Field, FileDrop, Input, Radio, Select, Slider, Switch, Textarea } from "@ui/react";
import type { Demo } from "./types";

function InputsDemo() {
  return (
    <div className="uc-grid" style={{ "--uc-grid-min": "16rem" } as CSSProperties}>
      <Field label="メールアドレス" htmlFor="demo-email" hint="招待メールをこのアドレスに送ります。" required>
        <Input id="demo-email" type="email" placeholder="you@example.com" autoComplete="email" />
      </Field>
      <Field label="プラン" htmlFor="demo-plan">
        <Select id="demo-plan" defaultValue="team">
          <option value="free">Free</option>
          <option value="team">Team</option>
          <option value="enterprise">Enterprise</option>
        </Select>
      </Field>
      <Field label="ドメイン" htmlFor="demo-domain" hint="変更できない設定です。">
        <div className="uc-input-group">
          <span className="uc-input-group__addon">https://</span>
          <Input id="demo-domain" defaultValue="example.com" disabled />
        </div>
      </Field>
      <Field label="検索" htmlFor="demo-search">
        <Input id="demo-search" type="search" placeholder="部品名で絞り込む" />
      </Field>
      <Field label="メモ" htmlFor="demo-note" hint="Markdown は使えません。">
        <Textarea id="demo-note" rows={3} defaultValue="レビューは金曜までにお願いします。" />
      </Field>
      <Field label="パスワード" htmlFor="demo-invalid" error="8 文字以上で入力してください。">
        <Input id="demo-invalid" type="password" defaultValue="abc" invalid />
      </Field>
    </div>
  );
}

function ChoicesDemo() {
  const [notify, setNotify] = useState(true);
  const [volume, setVolume] = useState(60);

  return (
    <div className="uc-grid" style={{ "--uc-grid-min": "16rem" } as CSSProperties}>
      <div className="uc-choice-group" role="group" aria-label="通知の種類">
        <Checkbox label="メール通知" hint="重要な更新だけを受け取る" defaultChecked />
        <Checkbox label="プッシュ通知" />
        <Checkbox label="週次レポート" disabled />
      </div>
      <div className="uc-choice-group" role="radiogroup" aria-label="公開範囲">
        <Radio name="visibility" label="全員に公開" defaultChecked />
        <Radio name="visibility" label="チームだけ" />
        <Radio name="visibility" label="自分のみ" />
      </div>
      <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-4)" } as CSSProperties}>
        <Switch label="通知を受け取る" checked={notify} onChange={(event) => setNotify(event.target.checked)} />
        <div>
          <label className="uc-label" htmlFor="demo-volume">
            音量
          </label>
          <Slider
            id="demo-volume"
            label="音量"
            min={0}
            max={100}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            formatValue={(value) => `${value}%`}
          />
        </div>
      </div>
    </div>
  );
}

function FileDropDemo() {
  const [names, setNames] = useState<string[]>([]);

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-3)" } as CSSProperties}>
      <FileDrop
        multiple
        accept="image/*,.pdf"
        onFiles={(files) => setNames(files.map((file) => file.name))}
      />
      <p className="uc-small uc-muted">
        {names.length > 0 ? `${names.length} 件選択中: ${names.join(", ")}` : "まだファイルは選択されていません。"}
      </p>
    </div>
  );
}

export const formDemos: Demo[] = [
  {
    id: "inputs",
    title: "Input / Select / Textarea",
    description: "ラベル・補足・エラーをまとめた Field と、無効状態・入力グループ。",
    group: "forms",
    Component: InputsDemo,
    code: `import { Field, Input, Select, Textarea } from "@ui/react";

<Field label="メールアドレス" htmlFor="email" hint="招待メールを送ります。" required>
  <Input id="email" type="email" placeholder="you@example.com" />
</Field>

<Field label="プラン" htmlFor="plan">
  <Select id="plan" defaultValue="team">
    <option value="free">Free</option>
    <option value="team">Team</option>
  </Select>
</Field>

<Field label="メモ" htmlFor="note">
  <Textarea id="note" rows={3} />
</Field>

<Field label="パスワード" htmlFor="password" error="8 文字以上で入力してください。">
  <Input id="password" type="password" invalid />
</Field>`,
    html: `<label class="uc-field" for="email">
  <span class="uc-label">メールアドレス</span>
  <input class="uc-input" id="email" type="email" placeholder="you@example.com" />
  <span class="uc-help">招待メールを送ります。</span>
</label>

<select class="uc-select" aria-label="プラン">
  <option>Free</option>
  <option selected>Team</option>
</select>

<input class="uc-input" aria-invalid="true" aria-describedby="password-error" />
<span class="uc-error" id="password-error">8 文字以上で入力してください。</span>`,
  },
  {
    id: "choices",
    title: "Checkbox / Radio / Switch / Slider",
    description: "ネイティブ要素を活かした選択部品。キーボード操作と読み上げはそのまま。",
    group: "forms",
    Component: ChoicesDemo,
    code: `import { Checkbox, Radio, Slider, Switch } from "@ui/react";

<Checkbox label="メール通知" hint="重要な更新だけを受け取る" defaultChecked />
<Checkbox label="プッシュ通知" />

<Radio name="visibility" label="全員に公開" defaultChecked />
<Radio name="visibility" label="チームだけ" />

<Switch label="通知を受け取る" checked={notify} onChange={...} />

<Slider
  label="音量"
  min={0}
  max={100}
  value={volume}
  onChange={(event) => setVolume(Number(event.target.value))}
/>`,
    html: `<label class="uc-choice">
  <input type="checkbox" checked />
  <span class="uc-choice__text">
    <span>メール通知</span>
    <span class="uc-choice__hint">重要な更新だけを受け取る</span>
  </span>
</label>

<label class="uc-switch">
  <input type="checkbox" role="switch" checked />
  <span class="uc-switch__track" aria-hidden="true"></span>
  <span>通知を受け取る</span>
</label>

<label class="uc-label" for="volume">音量</label>
<div class="uc-slider">
  <input id="volume" type="range" min="0" max="100" value="60" />
  <span class="uc-slider__value" aria-hidden="true">60%</span>
</div>`,
  },
  {
    id: "file-drop",
    title: "FileDrop",
    description: "クリックでもドラッグ & ドロップでも選択できる。選択したファイルは一覧で外せる。",
    group: "forms",
    Component: FileDropDemo,
    code: `import { FileDrop } from "@ui/react";

const [names, setNames] = useState<string[]>([]);

<FileDrop
  multiple
  accept="image/*,.pdf"
  onFiles={(files) => setNames(files.map((file) => file.name))}
/>`,
    html: `<label class="uc-dropzone">
  <span class="uc-dropzone__icon" aria-hidden="true">↑</span>
  <span class="uc-dropzone__title">ファイルを選択</span>
  <span class="uc-dropzone__hint">クリックまたはドラッグ & ドロップ</span>
  <input type="file" class="uc-visually-hidden" multiple accept="image/*,.pdf" />
</label>

<ul class="uc-file-list">
  <li class="uc-file">
    <span class="uc-file__name">screenshot.png</span>
    <span class="uc-file__size">240 KB</span>
    <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" aria-label="screenshot.png を削除">×</button>
  </li>
</ul>`,
  },
];
