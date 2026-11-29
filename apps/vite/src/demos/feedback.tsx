import { useState } from "react";
import type { CSSProperties } from "react";
import {
  Alert,
  Button,
  DescriptionList,
  Drawer,
  EmptyState,
  Icon,
  Modal,
  Progress,
  Skeleton,
  Spinner,
  Switch,
  Toast,
  ToastStack,
} from "@ui/react";
import type { Demo } from "./types";

function AlertDemo() {
  return (
    <div className="uc-stack">
      <Alert tone="info" title="メンテナンスのお知らせ">
        12月1日 02:00 から 30 分ほど、一部の API が利用できません。
      </Alert>
      <Alert tone="success" title="保存しました">
        変更内容はすべての端末に反映されます。
      </Alert>
      <Alert tone="warning" title="確認が必要です">
        請求先の住所が未入力です。公開前に設定してください。
      </Alert>
      <Alert tone="danger" title="アップロードに失敗しました">
        ファイルサイズが上限を超えています。10 MB 以下にしてください。
      </Alert>
    </div>
  );
}

function ToastDemo() {
  const [toasts, setToasts] = useState([
    { id: 1, tone: "success" as const, title: "保存しました", body: "変更は自動的に同期されます。" },
    { id: 2, tone: "danger" as const, title: "接続が切れました", body: "ネットワークを確認して再試行してください。" },
  ]);

  return (
    <div className="uc-stack">
      <ToastStack>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            tone={toast.tone}
            title={toast.title}
            onClose={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}
          >
            {toast.body}
          </Toast>
        ))}
      </ToastStack>
      {toasts.length === 0 ? (
        <Button variant="secondary" onClick={() => setToasts([{ id: Date.now(), tone: "success", title: "保存しました", body: "変更は自動的に同期されます。" }])}>
          通知を再表示
        </Button>
      ) : null}
    </div>
  );
}

function ProgressDemo() {
  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-5)" } as CSSProperties}>
      <div>
        <p className="uc-small uc-muted">アップロード 64%</p>
        <Progress value={64} label="アップロード" />
      </div>
      <div>
        <p className="uc-small uc-muted">成功率 92%</p>
        <Progress value={92} tone="success" label="成功率" />
      </div>
      <div className="uc-row">
        <Spinner label="読み込み中" />
        <Spinner large label="大きい読み込み中" />
        <Button loading>保存中</Button>
      </div>
      <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-2)" } as CSSProperties}>
        <Skeleton />
        <Skeleton width="70%" />
        <div className="uc-row">
          <Skeleton circle />
          <div style={{ flex: 1 }}>
            <Skeleton height="0.75rem" width="40%" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>削除の確認を開く</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="このプロジェクトを削除しますか？"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              削除する
            </Button>
          </>
        }
      >
        <p className="uc-muted">
          削除すると、デプロイ履歴と環境変数もすべて失われます。この操作は取り消せません。
        </p>
      </Modal>
    </>
  );
}

function EmptyDemo() {
  return (
    <EmptyState
      title="まだデプロイがありません"
      text="リポジトリを接続すると、main への push で自動的にデプロイされます。"
      actions={
        <>
          <Button icon={<Icon name="plus" size={16} />}>リポジトリを接続</Button>
          <Button variant="ghost">ドキュメントを読む</Button>
        </>
      }
    />
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(true);
  const [push, setPush] = useState(false);

  return (
    <>
      <Button icon={<Icon name="settings" size={16} />} onClick={() => setOpen(true)}>
        通知設定を開く
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="通知設定"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button onClick={() => setOpen(false)}>保存</Button>
          </>
        }
      >
        <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-4)" } as CSSProperties}>
          <p className="uc-muted">受け取る通知の種類を選びます。設定はこの端末に保存されます。</p>
          <Switch label="メール通知" checked={email} onChange={(event) => setEmail(event.target.checked)} />
          <Switch label="プッシュ通知" checked={push} onChange={(event) => setPush(event.target.checked)} />
          <DescriptionList
            items={[
              { term: "送信元", description: "notifications@example.com" },
              { term: "頻度", description: "重要な更新のみ" },
            ]}
          />
        </div>
      </Drawer>
    </>
  );
}

export const feedbackDemos: Demo[] = [
  {
    id: "alert",
    title: "Alert",
    description: "情報・成功・警告・危険の 4 種類。色だけでなくアイコンと見出しでも区別する。",
    group: "feedback",
    Component: AlertDemo,
    code: `import { Alert } from "@ui/react";

<Alert tone="info" title="メンテナンスのお知らせ">
  12月1日 02:00 から 30 分ほど利用できません。
</Alert>
<Alert tone="success" title="保存しました">変更は同期されます。</Alert>
<Alert tone="warning" title="確認が必要です">請求先が未入力です。</Alert>
<Alert tone="danger" title="失敗しました">サイズ上限を超えています。</Alert>`,
    html: `<div class="uc-alert uc-alert--info" role="status">
  <span class="uc-alert__icon" aria-hidden="true">i</span>
  <div class="uc-alert__body">
    <h3 class="uc-alert__title">メンテナンスのお知らせ</h3>
    <p>12月1日 02:00 から 30 分ほど利用できません。</p>
  </div>
</div>`,
  },
  {
    id: "toast",
    title: "Toast",
    description: "操作の結果を画面隅に短く表示。閉じる操作と読み上げ用の role を持つ。",
    group: "feedback",
    Component: ToastDemo,
    code: `import { Toast, ToastStack } from "@ui/react";

<ToastStack>
  <Toast tone="success" title="保存しました" onClose={dismiss}>
    変更は自動的に同期されます。
  </Toast>
  <Toast tone="danger" title="接続が切れました" onClose={dismiss}>
    ネットワークを確認してください。
  </Toast>
</ToastStack>`,
    html: `<div class="uc-toast-stack" role="status">
  <div class="uc-toast uc-toast--success">
    <div class="uc-toast__body">
      <p class="uc-toast__title">保存しました</p>
      変更は自動的に同期されます。
    </div>
    <button class="uc-toast__close" aria-label="閉じる">×</button>
  </div>
</div>`,
  },
  {
    id: "progress",
    title: "Progress / Spinner / Skeleton",
    description: "進捗・待機・読み込み中のプレースホルダー。",
    group: "feedback",
    Component: ProgressDemo,
    code: `import { Button, Progress, Skeleton, Spinner } from "@ui/react";

<Progress value={64} label="アップロード" />
<Progress value={92} tone="success" label="成功率" />

<Spinner label="読み込み中" />
<Button loading>保存中</Button>

<Skeleton />
<Skeleton width="70%" />
<Skeleton circle />`,
    html: `<div class="uc-progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100">
  <div class="uc-progress__bar" style="width: 64%"></div>
</div>

<span class="uc-spinner" role="status"><span class="uc-visually-hidden">読み込み中</span></span>

<span class="uc-skeleton" aria-hidden="true"></span>`,
  },
  {
    id: "modal",
    title: "Modal",
    description: "ネイティブの dialog を使う。Escape で閉じ、フォーカスはダイアログ内に留まる。",
    group: "feedback",
    Component: ModalDemo,
    code: `import { Button, Modal } from "@ui/react";

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>削除の確認を開く</Button>

<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="このプロジェクトを削除しますか？"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>キャンセル</Button>
      <Button variant="danger" onClick={() => setOpen(false)}>削除する</Button>
    </>
  }
>
  <p>この操作は取り消せません。</p>
</Modal>`,
    html: `<dialog class="uc-modal" aria-labelledby="delete-title">
  <div class="uc-modal__header">
    <h2 class="uc-modal__title" id="delete-title">削除しますか？</h2>
  </div>
  <div class="uc-modal__body">この操作は取り消せません。</div>
  <div class="uc-modal__footer">
    <button class="uc-btn uc-btn--ghost">キャンセル</button>
    <button class="uc-btn uc-btn--danger">削除する</button>
  </div>
</dialog>`,
  },
  {
    id: "empty",
    title: "Empty state",
    description: "データがない理由と次の操作を示す。",
    group: "feedback",
    Component: EmptyDemo,
    code: `import { Button, EmptyState, Icon } from "@ui/react";

<EmptyState
  title="まだデプロイがありません"
  text="リポジトリを接続すると自動でデプロイされます。"
  actions={<Button icon={<Icon name="plus" size={16} />}>リポジトリを接続</Button>}
/>`,
    html: `<div class="uc-empty">
  <span class="uc-empty__icon" aria-hidden="true">…</span>
  <h3 class="uc-empty__title">まだデプロイがありません</h3>
  <p class="uc-empty__text">リポジトリを接続すると自動でデプロイされます。</p>
  <div class="uc-empty__actions">
    <button class="uc-btn">リポジトリを接続</button>
  </div>
</div>`,
  },
  {
    id: "drawer",
    title: "Drawer",
    description: "右から開く設定パネル。dialog なので Escape とフォーカスの閉じ込めはブラウザ標準。",
    group: "feedback",
    Component: DrawerDemo,
    code: `import { Button, Drawer, Switch } from "@ui/react";

<Button onClick={() => setOpen(true)}>通知設定を開く</Button>

<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="通知設定"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>キャンセル</Button>
      <Button onClick={() => setOpen(false)}>保存</Button>
    </>
  }
>
  <Switch label="メール通知" checked={email} onChange={...} />
  <Switch label="プッシュ通知" checked={push} onChange={...} />
</Drawer>`,
    html: `<dialog class="uc-drawer" aria-labelledby="drawer-title">
  <div class="uc-drawer__header">
    <h2 class="uc-drawer__title" id="drawer-title">通知設定</h2>
    <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" aria-label="閉じる">×</button>
  </div>
  <div class="uc-drawer__body">…</div>
  <div class="uc-drawer__footer">
    <button class="uc-btn uc-btn--ghost">キャンセル</button>
    <button class="uc-btn">保存</button>
  </div>
</dialog>`,
  },
];
