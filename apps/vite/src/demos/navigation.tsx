import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  Accordion,
  Avatar,
  Breadcrumb,
  Button,
  CommandPalette,
  Dropdown,
  Icon,
  IconButton,
  Kbd,
  Navbar,
  Pagination,
  Rating,
  Segmented,
  Stepper,
  Tabs,
  Tooltip,
} from "@ui/react";
import type { Demo } from "./types";

function TabsDemo() {
  return (
    <Tabs
      defaultValue="overview"
      items={[
        {
          id: "overview",
          label: "概要",
          content: <p className="uc-muted">プロジェクトの目的、現在の状態、次のマイルストーンを表示します。</p>,
        },
        {
          id: "activity",
          label: "アクティビティ",
          content: <p className="uc-muted">直近 30 日のデプロイ、レビュー、Issue の動きをまとめています。</p>,
        },
        {
          id: "settings",
          label: "設定",
          content: <p className="uc-muted">環境変数、ドメイン、アクセス権限を変更できます。</p>,
        },
        {
          id: "archived",
          label: "アーカイブ",
          content: null,
          disabled: true,
        },
      ]}
    />
  );
}

function AccordionDemo() {
  return (
    <Accordion
      defaultOpen={["what"]}
      items={[
        {
          id: "what",
          title: "このカタログは何ですか？",
          content: (
            <p>
              同じ CSS とデザイントークンを、React・Astro・MkDocs・Svelte・Vue・Solid・Lit・Preact・Alpine・Vanilla などの 22 の構成で使うためのサンプル集です。
            </p>
          ),
        },
        {
          id: "css",
          title: "CSS だけでも使えますか？",
          content: <p>はい。uc- で始まるクラス名を HTML に付けるだけで動作します。JavaScript は必須ではありません。</p>,
        },
        {
          id: "theme",
          title: "ダークモードには対応していますか？",
          content: <p>OS の設定に追従し、data-theme="light" または "dark" を指定すると手動で切り替えられます。</p>,
        },
      ]}
    />
  );
}

function BreadcrumbPaginationDemo() {
  const [page, setPage] = useState(4);

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-5)" } as CSSProperties}>
      <Breadcrumb
        items={[
          { label: "ホーム", href: "#" },
          { label: "プロジェクト", href: "#" },
          { label: "ui-components" },
        ]}
      />
      <Pagination current={page} total={12} onChange={setPage} />
      <p className="uc-small uc-muted">現在のページ: {page}</p>
    </div>
  );
}

function NavbarDemo() {
  return (
    <Navbar
      brand="Acme Console"
      links={[
        { label: "概要", href: "#", current: true },
        { label: "デプロイ", href: "#" },
        { label: "設定", href: "#" },
      ]}
      actions={
        <>
          <Tooltip content="未読の通知はありません">
            <IconButton label="通知" ghost icon={<Icon name="bell" size={18} />} />
          </Tooltip>
          <Avatar name="Hiro Sugi" size="sm" />
        </>
      }
    />
  );
}

function StepperSegmentedDemo() {
  const [step, setStep] = useState(1);
  const [density, setDensity] = useState("comfortable");
  const steps = ["プラン", "支払い", "確認"];

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-5)" } as CSSProperties}>
      <Stepper steps={steps} current={step} />
      <div className="uc-row">
        <Button variant="secondary" size="sm" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
          戻る
        </Button>
        <Button size="sm" onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))} disabled={step === steps.length - 1}>
          次へ
        </Button>
        <span className="uc-small uc-muted">{steps[step]} を入力中</span>
      </div>
      <div className="uc-row">
        <Segmented
          label="表示密度"
          value={density}
          onChange={setDensity}
          options={[
            { value: "compact", label: "コンパクト" },
            { value: "comfortable", label: "標準" },
            { value: "relaxed", label: "ゆったり" },
          ]}
        />
        <span className="uc-small uc-muted">選択: {density}</span>
      </div>
    </div>
  );
}

function OverlaysDemo() {
  const [rating, setRating] = useState(3);
  const [view, setView] = useState("一覧");

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-5)" } as CSSProperties}>
      <div className="uc-row">
        <Dropdown
          label="操作"
          items={[
            { id: "edit", label: "編集", onSelect: () => setView("編集") },
            { id: "duplicate", label: "複製", onSelect: () => setView("複製") },
            { id: "archive", label: "アーカイブ", onSelect: () => setView("アーカイブ"), separatorBefore: true },
          ]}
        />
        <Tooltip content="この操作は取り消せません">
          <Button variant="secondary">削除</Button>
        </Tooltip>
        <span className="uc-small uc-muted">最後の操作: {view}</span>
      </div>
      <div className="uc-row">
        <Rating value={rating} onChange={setRating} label="満足度" />
        <span className="uc-small uc-muted">3 以上で「満足」と表示</span>
      </div>
    </div>
  );
}

function CommandDemo() {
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
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-3)" } as CSSProperties}>
      <div className="uc-row">
        <Button variant="secondary" icon={<Icon name="command" size={16} />} onClick={() => setOpen(true)}>
          コマンドを開く <Kbd>Ctrl K</Kbd>
        </Button>
        <span className="uc-small uc-muted">最後の実行: {last}</span>
      </div>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(item) => setLast(item.label)}
        items={[
          { id: "deploy", label: "デプロイを開始", hint: "production", group: "運用" },
          { id: "logs", label: "ログを開く", hint: "直近 1 時間", group: "運用" },
          { id: "invite", label: "メンバーを招待", hint: "メール", group: "チーム" },
          { id: "settings", label: "設定を開く", group: "設定", keywords: "preferences" },
          { id: "theme", label: "テーマを切り替える", group: "設定" },
        ]}
      />
    </div>
  );
}

export const navigationDemos: Demo[] = [
  {
    id: "tabs",
    title: "Tabs",
    description: "矢印キー・Home・End で移動できるタブ。無効なタブは選択できない。",
    group: "navigation",
    Component: TabsDemo,
    code: `import { Tabs } from "@ui/react";

<Tabs
  defaultValue="overview"
  items={[
    { id: "overview", label: "概要", content: <p>概要です。</p> },
    { id: "activity", label: "アクティビティ", content: <p>直近の動きです。</p> },
    { id: "settings", label: "設定", content: <p>設定です。</p> },
  ]}
/>`,
    html: `<div class="uc-tabs">
  <div class="uc-tablist" role="tablist" aria-label="プロジェクト">
    <button class="uc-tab" role="tab" aria-selected="true" aria-controls="panel-overview" id="tab-overview">概要</button>
    <button class="uc-tab" role="tab" aria-selected="false" tabindex="-1" aria-controls="panel-activity" id="tab-activity">アクティビティ</button>
  </div>
  <div class="uc-tabpanel" role="tabpanel" id="panel-overview" aria-labelledby="tab-overview">概要です。</div>
</div>`,
  },
  {
    id: "accordion",
    title: "Accordion",
    description: "details/summary を使うので、JavaScript なしでも開閉できる。",
    group: "navigation",
    Component: AccordionDemo,
    code: `import { Accordion } from "@ui/react";

<Accordion
  defaultOpen={["what"]}
  items={[
    { id: "what", title: "このカタログは何ですか？", content: <p>22 の構成のサンプル集です。</p> },
    { id: "css", title: "CSS だけでも使えますか？", content: <p>はい。クラスを付けるだけです。</p> },
  ]}
/>`,
    html: `<div class="uc-accordion">
  <details class="uc-accordion__item" open>
    <summary>このカタログは何ですか？</summary>
    <div class="uc-accordion__content">22 の構成のサンプル集です。</div>
  </details>
</div>`,
  },
  {
    id: "breadcrumb-pagination",
    title: "Breadcrumb / Pagination",
    description: "現在地とページ移動。どちらも nav と aria-current を持つ。",
    group: "navigation",
    Component: BreadcrumbPaginationDemo,
    code: `import { Breadcrumb, Pagination } from "@ui/react";

<Breadcrumb items={[
  { label: "ホーム", href: "#" },
  { label: "プロジェクト", href: "#" },
  { label: "ui-components" },
]} />

<Pagination current={page} total={12} onChange={setPage} />`,
    html: `<nav class="uc-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="#">ホーム</a></li>
    <li><span aria-current="page">ui-components</span></li>
  </ol>
</nav>

<nav aria-label="ページ送り">
  <ul class="uc-pagination">
    <li><button class="uc-pagination__link" aria-current="page">4</button></li>
    <li><button class="uc-pagination__link">5</button></li>
  </ul>
</nav>`,
  },
  {
    id: "navbar",
    title: "Navbar",
    description: "ブランド・リンク・操作を 1 行に。現在のページは aria-current で示す。",
    group: "navigation",
    Component: NavbarDemo,
    code: `import { Avatar, Icon, IconButton, Navbar, Tooltip } from "@ui/react";

<Navbar
  brand="Acme Console"
  links={[
    { label: "概要", href: "#", current: true },
    { label: "デプロイ", href: "#" },
    { label: "設定", href: "#" },
  ]}
  actions={
    <>
      <Tooltip content="未読の通知はありません">
        <IconButton label="通知" ghost icon={<Icon name="bell" size={18} />} />
      </Tooltip>
      <Avatar name="Hiro Sugi" size="sm" />
    </>
  }
/>`,
    html: `<header class="uc-navbar">
  <a class="uc-navbar__brand" href="#">Acme Console</a>
  <nav aria-label="メイン">
    <ul class="uc-navbar__nav">
      <li><a class="uc-navbar__link" href="#" aria-current="page">概要</a></li>
      <li><a class="uc-navbar__link" href="#">デプロイ</a></li>
    </ul>
  </nav>
</header>`,
  },
  {
    id: "stepper",
    title: "Stepper / Segmented",
    description: "手順の現在地と、排他的な表示切り替え。",
    group: "navigation",
    Component: StepperSegmentedDemo,
    code: `import { Segmented, Stepper } from "@ui/react";

<Stepper steps={["プラン", "支払い", "確認"]} current={step} />

<Segmented
  label="表示密度"
  value={density}
  onChange={setDensity}
  options={[
    { value: "compact", label: "コンパクト" },
    { value: "comfortable", label: "標準" },
  ]}
/>`,
    html: `<ol class="uc-stepper">
  <li class="uc-stepper__step uc-stepper__step--done"><span class="uc-stepper__marker">✓</span>プラン</li>
  <li class="uc-stepper__step" aria-current="step"><span class="uc-stepper__marker">2</span>支払い</li>
  <li class="uc-stepper__step"><span class="uc-stepper__marker">3</span>確認</li>
</ol>

<div class="uc-segmented" role="group" aria-label="表示密度">
  <button class="uc-segmented__option" aria-pressed="true">標準</button>
  <button class="uc-segmented__option" aria-pressed="false">コンパクト</button>
</div>`,
  },
  {
    id: "overlays",
    title: "Dropdown / Tooltip / Rating",
    description: "補助的な操作と説明。Tooltip はホバーとフォーカスの両方で表示する。",
    group: "navigation",
    Component: OverlaysDemo,
    code: `import { Dropdown, Rating, Tooltip } from "@ui/react";

<Dropdown
  label="操作"
  items={[
    { id: "edit", label: "編集", onSelect: edit },
    { id: "archive", label: "アーカイブ", onSelect: archive, separatorBefore: true },
  ]}
/>

<Tooltip content="この操作は取り消せません">
  <Button variant="secondary">削除</Button>
</Tooltip>

<Rating value={rating} onChange={setRating} label="満足度" />`,
    html: `<div class="uc-tooltip" data-tooltip="この操作は取り消せません" tabindex="0">
  <button class="uc-btn uc-btn--secondary">削除</button>
</div>

<div class="uc-rating" role="group" aria-label="満足度: 3 / 5">
  <button class="uc-rating__star" aria-pressed="true" aria-label="3 / 5">★</button>
</div>`,
  },
  {
    id: "command-palette",
    title: "Command palette",
    description: "Ctrl + K で開く検索付きコマンド一覧。矢印キー・Enter・Escape に対応する。",
    group: "navigation",
    Component: CommandDemo,
    code: `import { Button, CommandPalette, Kbd } from "@ui/react";

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>
  コマンドを開く <Kbd>Ctrl K</Kbd>
</Button>

<CommandPalette
  open={open}
  onClose={() => setOpen(false)}
  onSelect={(item) => run(item)}
  items={[
    { id: "deploy", label: "デプロイを開始", hint: "production" },
    { id: "logs", label: "ログを開く", hint: "直近 1 時間" },
  ]}
/>`,
    html: `<dialog class="uc-command" aria-labelledby="command-title">
  <h2 class="uc-visually-hidden" id="command-title">コマンドパレット</h2>
  <div class="uc-command__search">
    <input class="uc-command__input" role="combobox" aria-label="コマンドを検索" aria-expanded="true" aria-controls="command-list" />
  </div>
  <ul class="uc-command__list" id="command-list" role="listbox">
    <li><button class="uc-command__item" role="option" aria-selected="true">デプロイを開始<span class="uc-command__hint">production</span></button></li>
  </ul>
</dialog>`,
  },
];
