import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  Badge,
  Button,
  Calendar,
  Card,
  CardBody,
  CardHeader,
  CommandPalette,
  DataTable,
  DescriptionList,
  Drawer,
  Field,
  Input,
  Kbd,
  Modal,
  Rating,
  Switch,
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

export function CalendarExample() {
  const [selected, setSelected] = useState("2026-11-29");
  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-2)" } as CSSProperties}>
      <Calendar initialYear={2026} initialMonth={10} defaultSelected={selected} onSelect={setSelected} />
      <p className="uc-small uc-muted">選択中: {selected}</p>
    </div>
  );
}

export function CommandPaletteExample() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("なし");

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-2)" } as CSSProperties}>
      <div className="uc-row">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          コマンドを開く <Kbd>Ctrl K</Kbd>
        </Button>
        <span className="uc-small uc-muted">最後の実行: {last}</span>
      </div>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(item) => setLast(item.label)}
        items={[
          { id: "deploy", label: "デプロイを開始", hint: "production" },
          { id: "logs", label: "ログを開く", hint: "直近 1 時間" },
          { id: "settings", label: "設定を開く" },
        ]}
      />
    </div>
  );
}

export function DrawerExample() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(true);

  return (
    <>
      <Button onClick={() => setOpen(true)}>通知設定を開く</Button>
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
          <p className="uc-muted">受け取る通知の種類を選びます。</p>
          <Switch label="メール通知" checked={email} onChange={(event) => setEmail(event.target.checked)} />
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

interface DeploymentRow {
  id: string;
  env: string;
  status: "成功" | "実行中" | "失敗";
  minutes: number;
  updated: string;
}

const deploymentRows: DeploymentRow[] = [
  { id: "1", env: "production", status: "成功", minutes: 134, updated: "11-29 14:20" },
  { id: "2", env: "staging", status: "成功", minutes: 108, updated: "11-29 12:05" },
  { id: "3", env: "preview", status: "実行中", minutes: 0, updated: "11-29 15:40" },
  { id: "4", env: "nightly", status: "失敗", minutes: 52, updated: "11-29 03:10" },
];

export function DataTableExample() {
  return (
    <DataTable<DeploymentRow>
      rowKey={(row) => row.id}
      initialSort={{ key: "updated", direction: "desc" }}
      columns={[
        { key: "env", header: "環境", sortable: true },
        {
          key: "status",
          header: "状態",
          sortable: true,
          render: (row) => (
            <Badge tone={row.status === "成功" ? "success" : row.status === "実行中" ? "warning" : "danger"}>{row.status}</Badge>
          ),
        },
        { key: "minutes", header: "所要時間", align: "end", sortable: true, render: (row) => (row.minutes ? `${row.minutes}s` : "—") },
        { key: "updated", header: "更新", sortable: true },
      ]}
      rows={deploymentRows}
    />
  );
}
