import { useState } from "react";
import type { CSSProperties } from "react";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Calendar,
  DataTable,
  DescriptionList,
  Icon,
  Kbd,
  Sparkline,
  Stat,
  Table,
  Timeline,
} from "@ui/react";
import type { Demo } from "./types";

function BadgeDemo() {
  const [tags, setTags] = useState(["React", "アクセシビリティ", "CSS"]);

  return (
    <div className="uc-stack">
      <div className="uc-row">
        <Badge>下書き</Badge>
        <Badge tone="accent">新着</Badge>
        <Badge tone="success" dot>
          稼働中
        </Badge>
        <Badge tone="warning">保留</Badge>
        <Badge tone="danger">失敗</Badge>
        <Badge tone="info">情報</Badge>
        <Badge outline>outline</Badge>
      </div>
      <div className="uc-row">
        {tags.map((tag) => (
          <Chip key={tag} onRemove={() => setTags((current) => current.filter((item) => item !== tag))} removeLabel={`${tag} を削除`}>
            {tag}
          </Chip>
        ))}
        {tags.length === 0 ? <span className="uc-muted uc-small">すべて削除しました。</span> : null}
      </div>
      <p className="uc-small uc-muted">
        コマンドパレットは <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> で開きます。
      </p>
    </div>
  );
}

function AvatarDemo() {
  return (
    <div className="uc-stack">
      <div className="uc-row">
        <Avatar name="Hiro Sugi" size="lg" />
        <Avatar name="Mina Sato" />
        <Avatar name="Ken Ito" size="sm" />
      </div>
      <AvatarGroup>
        <Avatar name="Hiro Sugi" />
        <Avatar name="Mina Sato" />
        <Avatar name="Ken Ito" />
        <Avatar name="Aki Mori" />
        <Avatar name="+" />
      </AvatarGroup>
    </div>
  );
}

function CardDemo() {
  return (
    <Card raised style={{ maxWidth: "26rem" }}>
      <CardHeader
        title="週次リリース 0.8"
        subtitle="2026年11月29日 10:00 公開予定"
        actions={<Badge tone="success" dot>準備完了</Badge>}
      />
      <CardBody>
        <p className="uc-muted">
          ナビゲーションとフォーム部品の改善を含みます。破壊的変更はありません。
        </p>
      </CardBody>
      <CardFooter>
        <Button variant="ghost" size="sm">
          差分を見る
        </Button>
        <Button size="sm" icon={<Icon name="arrowRight" size={16} />}>
          リリースノート
        </Button>
      </CardFooter>
    </Card>
  );
}

function StatDemo() {
  return (
    <div className="uc-grid" style={{ "--uc-grid-min": "12rem" } as CSSProperties}>
      <Stat label="月間利用者" value="12,480" delta="8.2%" direction="up" hint="前月比" />
      <Stat label="稼働率" value="99.95%" delta="0.03%" direction="down" hint="直近 30 日" />
      <Stat label="平均応答" value="182 ms" hint="p95" />
      <div className="uc-stat">
        <span className="uc-stat__label">直近 14 日のセッション</span>
        <Sparkline values={[18, 22, 20, 26, 31, 28, 34, 30, 38, 42, 39, 46, 44, 51]} label="直近 14 日のセッション推移" />
      </div>
    </div>
  );
}

function TableDemo() {
  return (
    <Table caption="直近のデプロイ" striped>
      <thead>
        <tr>
          <th scope="col">環境</th>
          <th scope="col">コミット</th>
          <th scope="col">状態</th>
          <th scope="col" className="uc-table__num">
            所要時間
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>production</td>
          <td>
            <code>e970d86</code>
          </td>
          <td>
            <Badge tone="success">成功</Badge>
          </td>
          <td className="uc-table__num">2m 14s</td>
        </tr>
        <tr>
          <td>staging</td>
          <td>
            <code>357cfdf</code>
          </td>
          <td>
            <Badge tone="success">成功</Badge>
          </td>
          <td className="uc-table__num">1m 48s</td>
        </tr>
        <tr>
          <td>preview</td>
          <td>
            <code>7e8aa35</code>
          </td>
          <td>
            <Badge tone="warning">実行中</Badge>
          </td>
          <td className="uc-table__num">—</td>
        </tr>
        <tr>
          <td>nightly</td>
          <td>
            <code>4305a75</code>
          </td>
          <td>
            <Badge tone="danger">失敗</Badge>
          </td>
          <td className="uc-table__num">0m 52s</td>
        </tr>
      </tbody>
    </Table>
  );
}

function TimelineDemo() {
  return (
    <Timeline
      items={[
        { time: "11月29日 09:40", title: "レビュー依頼を送信", body: "2 名のレビュアーに通知しました。" },
        { time: "11月29日 11:05", title: "デザイン確認が完了", body: "コントラストと文字サイズを確認済み。" },
        { time: "11月29日 14:20", title: "main にマージ", body: "自動デプロイが開始されます。" },
      ]}
    />
  );
}

interface Deployment {
  id: string;
  env: string;
  commit: string;
  status: "成功" | "実行中" | "失敗";
  minutes: number;
  updated: string;
}

const deployments: Deployment[] = [
  { id: "1", env: "production", commit: "e970d86", status: "成功", minutes: 134, updated: "11-29 14:20" },
  { id: "2", env: "staging", commit: "357cfdf", status: "成功", minutes: 108, updated: "11-29 12:05" },
  { id: "3", env: "preview", commit: "7e8aa35", status: "実行中", minutes: 0, updated: "11-29 15:40" },
  { id: "4", env: "nightly", commit: "4305a75", status: "失敗", minutes: 52, updated: "11-29 03:10" },
  { id: "5", env: "docs", commit: "58a79a9", status: "成功", minutes: 41, updated: "11-29 09:00" },
];

function CalendarDemo() {
  const [selected, setSelected] = useState("2026-11-29");

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-3)" } as CSSProperties}>
      <Calendar initialYear={2026} initialMonth={10} defaultSelected={selected} onSelect={setSelected} />
      <p className="uc-small uc-muted">選択中: {selected}</p>
    </div>
  );
}

function DescriptionDemo() {
  return (
    <DescriptionList
      items={[
        { term: "リリース", description: "0.8.0（2026年11月29日）" },
        { term: "対象", description: "ナビゲーションとフォーム部品" },
        { term: "破壊的変更", description: "なし" },
        { term: "ロールバック", description: "タグ 0.7.3 に戻すだけです。" },
      ]}
    />
  );
}

function DataTableDemo() {
  return (
    <DataTable<Deployment>
      caption="直近のデプロイ（見出しを押すと並び替え）"
      rowKey={(row) => row.id}
      initialSort={{ key: "updated", direction: "desc" }}
      columns={[
        { key: "env", header: "環境", sortable: true },
        { key: "commit", header: "コミット", render: (row) => <code>{row.commit}</code> },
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
      rows={deployments}
    />
  );
}

export const displayDemos: Demo[] = [
  {
    id: "badge",
    title: "Badge / Chip / Kbd",
    description: "状態を示すバッジ、削除できるチップ、ショートカット表記。",
    group: "display",
    Component: BadgeDemo,
    code: `import { Badge, Chip, Kbd } from "@ui/react";

<Badge>下書き</Badge>
<Badge tone="success" dot>稼働中</Badge>
<Badge tone="danger">失敗</Badge>

<Chip onRemove={() => remove(tag)}>{tag}</Chip>

<p>
  コマンドパレットは <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> で開きます。
</p>`,
    html: `<span class="uc-badge">下書き</span>
<span class="uc-badge uc-badge--success">
  <span class="uc-badge__dot" aria-hidden="true"></span>稼働中
</span>
<span class="uc-badge uc-badge--danger">失敗</span>

<span class="uc-chip">
  React
  <button class="uc-chip__remove" aria-label="React を削除">×</button>
</span>

<p><kbd class="uc-kbd">Ctrl</kbd> + <kbd class="uc-kbd">K</kbd></p>`,
  },
  {
    id: "avatar",
    title: "Avatar",
    description: "画像がない場合はイニシャルを表示。重ねてグループも作れる。",
    group: "display",
    Component: AvatarDemo,
    code: `import { Avatar, AvatarGroup } from "@ui/react";

<Avatar name="Hiro Sugi" size="lg" />
<Avatar name="Mina Sato" />

<AvatarGroup>
  <Avatar name="Hiro Sugi" />
  <Avatar name="Mina Sato" />
  <Avatar name="Ken Ito" />
</AvatarGroup>`,
    html: `<span class="uc-avatar uc-avatar--lg" title="Hiro Sugi">HS</span>
<span class="uc-avatar" title="Mina Sato">MS</span>

<span class="uc-avatar-group">
  <span class="uc-avatar" title="Hiro Sugi">HS</span>
  <span class="uc-avatar" title="Mina Sato">MS</span>
  <span class="uc-avatar" title="Ken Ito">KI</span>
</span>`,
  },
  {
    id: "card",
    title: "Card",
    description: "見出し・本文・操作をまとめた面。影は控えめに、境界線で区切る。",
    group: "display",
    Component: CardDemo,
    code: `import { Badge, Button, Card, CardBody, CardFooter, CardHeader } from "@ui/react";

<Card raised>
  <CardHeader
    title="週次リリース 0.8"
    subtitle="2026年11月29日 10:00 公開予定"
    actions={<Badge tone="success" dot>準備完了</Badge>}
  />
  <CardBody>
    <p>ナビゲーションとフォーム部品の改善を含みます。</p>
  </CardBody>
  <CardFooter>
    <Button variant="ghost" size="sm">差分を見る</Button>
    <Button size="sm">リリースノート</Button>
  </CardFooter>
</Card>`,
    html: `<article class="uc-card uc-card--raised">
  <div class="uc-card__header">
    <div>
      <h3 class="uc-card__title">週次リリース 0.8</h3>
      <p class="uc-card__subtitle">11月29日 10:00 公開予定</p>
    </div>
    <span class="uc-badge uc-badge--success">準備完了</span>
  </div>
  <div class="uc-card__body">ナビゲーションとフォーム部品の改善を含みます。</div>
  <div class="uc-card__footer">
    <button class="uc-btn uc-btn--ghost uc-btn--sm">差分を見る</button>
    <button class="uc-btn uc-btn--sm">リリースノート</button>
  </div>
</article>`,
  },
  {
    id: "stat",
    title: "Stat / Sparkline",
    description: "数値と増減、傾向線。グラフは色と形の両方で意味を持たせる。",
    group: "display",
    Component: StatDemo,
    code: `import { Sparkline, Stat } from "@ui/react";

<Stat label="月間利用者" value="12,480" delta="8.2%" direction="up" hint="前月比" />
<Stat label="稼働率" value="99.95%" delta="0.03%" direction="down" hint="直近 30 日" />

<div class="uc-stat">
  <span class="uc-stat__label">直近 14 日のセッション</span>
  <Sparkline values={[18, 22, 20, 26, 31, 28, 34]} label="セッション推移" />
</div>`,
    html: `<div class="uc-stat">
  <span class="uc-stat__label">月間利用者</span>
  <span class="uc-stat__value">12,480</span>
  <span class="uc-stat__delta uc-stat__delta--up">↑ 8.2%</span>
  <span class="uc-stat__hint">前月比</span>
</div>`,
  },
  {
    id: "table",
    title: "Table",
    description: "境界線とヘッダー背景で読みやすくする。数値列は右揃え・等幅数字。",
    group: "display",
    Component: TableDemo,
    code: `import { Badge, Table } from "@ui/react";

<Table caption="直近のデプロイ" striped>
  <thead>
    <tr>
      <th scope="col">環境</th>
      <th scope="col">コミット</th>
      <th scope="col">状態</th>
      <th scope="col" className="uc-table__num">所要時間</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>production</td>
      <td><code>e970d86</code></td>
      <td><Badge tone="success">成功</Badge></td>
      <td class="uc-table__num">2m 14s</td>
    </tr>
  </tbody>
</Table>`,
    html: `<div class="uc-table-wrap">
  <table class="uc-table uc-table--striped">
    <caption>直近のデプロイ</caption>
    <thead>
      <tr><th scope="col">環境</th><th scope="col">状態</th></tr>
    </thead>
    <tbody>
      <tr><td>production</td><td><span class="uc-badge uc-badge--success">成功</span></td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    id: "timeline",
    title: "Timeline",
    description: "時系列の出来事を縦に並べる。日時は補足として小さく。",
    group: "display",
    Component: TimelineDemo,
    code: `import { Timeline } from "@ui/react";

<Timeline
  items={[
    { time: "11月29日 09:40", title: "レビュー依頼を送信", body: "2 名に通知しました。" },
    { time: "11月29日 14:20", title: "main にマージ", body: "自動デプロイが始まります。" },
  ]}
/>`,
    html: `<ol class="uc-timeline">
  <li class="uc-timeline__item">
    <span class="uc-timeline__time">11月29日 09:40</span>
    <p class="uc-timeline__title">レビュー依頼を送信</p>
    <p class="uc-timeline__body">2 名に通知しました。</p>
  </li>
</ol>`,
  },
  {
    id: "calendar",
    title: "Calendar",
    description: "月の移動と日付選択。今日は aria-current、選択日は aria-pressed で示す。",
    group: "display",
    Component: CalendarDemo,
    code: `import { Calendar } from "@ui/react";

const [selected, setSelected] = useState("2026-11-29");

<Calendar
  initialYear={2026}
  initialMonth={10}
  defaultSelected={selected}
  onSelect={setSelected}
/>`,
    html: `<div class="uc-calendar" aria-label="カレンダー">
  <div class="uc-calendar__head">
    <button class="uc-icon-btn uc-icon-btn--sm" aria-label="前の月">‹</button>
    <h3 class="uc-calendar__title">2026年 11月</h3>
    <button class="uc-icon-btn uc-icon-btn--sm" aria-label="次の月">›</button>
  </div>
  <div class="uc-calendar__grid">
    <span class="uc-calendar__dow" aria-hidden="true">日</span>
    <span class="uc-calendar__dow" aria-hidden="true">月</span>
    <!-- … 火〜土 … -->
    <button class="uc-calendar__day" aria-current="date" aria-label="2026年11月29日">29</button>
  </div>
</div>`,
  },
  {
    id: "description-list",
    title: "Description list",
    description: "用語と値を対で並べる。狭い幅では 1 列に折り返す。",
    group: "display",
    Component: DescriptionDemo,
    code: `import { DescriptionList } from "@ui/react";

<DescriptionList
  items={[
    { term: "リリース", description: "0.8.0（2026年11月29日）" },
    { term: "破壊的変更", description: "なし" },
  ]}
/>`,
    html: `<dl class="uc-desc">
  <dt>リリース</dt>
  <dd>0.8.0（2026年11月29日）</dd>
  <dt>破壊的変更</dt>
  <dd>なし</dd>
</dl>`,
  },
  {
    id: "data-table",
    title: "DataTable",
    description: "列見出しで並び替え。aria-sort と数値の右揃えを備える。",
    group: "display",
    Component: DataTableDemo,
    code: `import { Badge, DataTable } from "@ui/react";

<DataTable
  rowKey={(row) => row.id}
  initialSort={{ key: "updated", direction: "desc" }}
  columns={[
    { key: "env", header: "環境", sortable: true },
    { key: "status", header: "状態", sortable: true, render: (row) => <Badge tone="success">{row.status}</Badge> },
    { key: "minutes", header: "所要時間", align: "end", sortable: true },
  ]}
  rows={rows}
/>`,
    html: `<div class="uc-table-wrap">
  <table class="uc-table">
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending">
          <button class="uc-table__sort" data-sorted="true">環境<span class="uc-table__sort-icon" aria-hidden="true">↑</span></button>
        </th>
      </tr>
    </thead>
    <tbody><tr><td>production</td></tr></tbody>
  </table>
</div>`,
  },
];
