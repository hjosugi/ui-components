import { useState } from "react";
import type { CSSProperties } from "react";
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Field,
  Input,
  Modal,
  Rating,
  Tabs,
} from "@ui/react";

export function TabsExample() {
  return (
    <Tabs
      defaultValue="preview"
      items={[
        { id: "preview", label: "プレビュー", content: <p>ここに React コンポーネントが表示されます。このタブだけがクライアントで動きます。</p> },
        { id: "code", label: "コード", content: <p>他のページは静的 HTML のまま配信されます。</p> },
        { id: "notes", label: "補足", content: <p>client:visible を付けた島だけが JS を読み込みます。</p> },
      ]}
    />
  );
}

export function ModalExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>確認ダイアログを開く</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="変更を破棄しますか？"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              編集に戻る
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              破棄する
            </Button>
          </>
        }
      >
        <p className="uc-muted">保存していない変更は失われます。</p>
      </Modal>
    </>
  );
}

export function RatingExample() {
  const [value, setValue] = useState(4);
  return <Rating value={value} onChange={setValue} label="ドキュメントの分かりやすさ" />;
}

export function FormExample() {
  const [name, setName] = useState("");
  return (
    <div className="uc-grid" style={{ "--uc-grid-min": "18rem" } as CSSProperties}>
      <Field label="表示名" htmlFor="astro-name" hint="プロフィールに表示されます。">
        <Input id="astro-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="例: hiro" />
      </Field>
      <Card>
        <CardHeader title="プレビュー" actions={<Badge tone="accent">live</Badge>} />
        <CardBody>
          <p className="uc-muted">{name || "まだ名前がありません"}</p>
        </CardBody>
      </Card>
    </div>
  );
}
