import { useState } from "react";
import type { CSSProperties } from "react";
import { Button, Icon, IconButton } from "@ui/react";
import type { Demo } from "./types";

function ButtonDemo() {
  const [loading, setLoading] = useState(false);

  function simulate() {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1400);
  }

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-3)" } as CSSProperties}>
      <div className="uc-row">
        <Button>保存する</Button>
        <Button variant="secondary">下書き</Button>
        <Button variant="ghost">キャンセル</Button>
        <Button variant="danger">削除</Button>
      </div>
      <div className="uc-row">
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button icon={<Icon name="plus" size={16} />}>新規作成</Button>
      </div>
      <div className="uc-row">
        <Button variant="secondary" loading={loading} onClick={simulate}>
          {loading ? "送信中" : "非同期処理を試す"}
        </Button>
        <Button disabled>無効</Button>
      </div>
      <Button block variant="secondary">
        幅いっぱいのボタン
      </Button>
    </div>
  );
}

function IconButtonDemo() {
  return (
    <div className="uc-row">
      <IconButton label="検索" icon={<Icon name="search" size={18} />} />
      <IconButton label="通知" icon={<Icon name="bell" size={18} />} />
      <IconButton label="設定" icon={<Icon name="settings" size={18} />} />
      <IconButton label="削除" ghost icon={<Icon name="trash" size={18} />} />
      <IconButton label="追加" size="sm" icon={<Icon name="plus" size={16} />} />
      <IconButton label="無効な操作" disabled icon={<Icon name="copy" size={18} />} />
    </div>
  );
}

export const actionDemos: Demo[] = [
  {
    id: "button",
    title: "Button",
    description: "主操作・副操作・危険操作、サイズ、ローディング、アイコン付き。",
    group: "actions",
    Component: ButtonDemo,
    code: `import { Button, Icon } from "@ui/react";

<Button>保存する</Button>
<Button variant="secondary">下書き</Button>
<Button variant="ghost">キャンセル</Button>
<Button variant="danger">削除</Button>

<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button icon={<Icon name="plus" size={16} />}>新規作成</Button>
<Button loading>送信中</Button>
<Button disabled>無効</Button>`,
    html: `<button class="uc-btn">保存する</button>
<button class="uc-btn uc-btn--secondary">下書き</button>
<button class="uc-btn uc-btn--ghost">キャンセル</button>
<button class="uc-btn uc-btn--danger">削除</button>

<button class="uc-btn uc-btn--sm">Small</button>
<button class="uc-btn uc-btn--lg">Large</button>
<button class="uc-btn" disabled aria-busy="true">
  <span class="uc-spinner" aria-hidden="true"></span>送信中
</button>`,
  },
  {
    id: "icon-button",
    title: "IconButton",
    description: "アイコンだけの操作。読み上げ用の label を必須にしている。",
    group: "actions",
    Component: IconButtonDemo,
    code: `import { IconButton, Icon } from "@ui/react";

<IconButton label="検索" icon={<Icon name="search" size={18} />} />
<IconButton label="通知" icon={<Icon name="bell" size={18} />} />
<IconButton label="削除" ghost icon={<Icon name="trash" size={18} />} />`,
    html: `<button class="uc-icon-btn" aria-label="検索">…</button>
<button class="uc-icon-btn" aria-label="通知">…</button>
<button class="uc-icon-btn uc-icon-btn--ghost" aria-label="削除">…</button>`,
  },
];
