import { For, Show, createEffect, createMemo, createSignal, onCleanup, onMount } from "solid-js";

type GroupId = "actions" | "forms" | "display" | "feedback" | "navigation" | "layout";
type Theme = "light" | "dark";
type SortKey = "env" | "status" | "minutes" | "updated";
type Deploy = { id: string; env: string; status: "成功" | "実行中" | "失敗"; minutes: number; updated: string };
type CommandItem = { id: string; label: string; hint?: string };

const groups: { id: GroupId; label: string; items: string[] }[] = [
  { id: "actions", label: "アクション", items: ["Button", "IconButton", "Dropdown"] },
  { id: "forms", label: "フォーム", items: ["Input / Field", "Checkbox / Switch", "Slider", "FileDrop"] },
  {
    id: "display",
    label: "表示",
    items: ["Badge / Chip / Kbd", "Avatar", "Card", "Stat / Sparkline", "Table", "Timeline", "DataTable", "Description list"],
  },
  { id: "feedback", label: "フィードバック", items: ["Alert", "Toast", "Progress / Skeleton", "Modal", "Drawer"] },
  {
    id: "navigation",
    label: "ナビゲーション",
    items: ["Tabs", "Accordion", "Breadcrumb / Pagination", "Navbar", "Stepper / Segmented", "Rating / Tooltip", "Command palette"],
  },
  { id: "layout", label: "レイアウト", items: ["Card grid", "Footer"] },
];

const patterns = [
  { label: "React", href: "../vite/" },
  { label: "Astro", href: "../astro/" },
  { label: "MkDocs", href: "../mkdocs/" },
  { label: "Svelte", href: "../svelte/" },
  { label: "Vue", href: "../vue/" },
  { label: "Solid", href: "./", current: true },
  { label: "Lit", href: "../lit/" },
  { label: "Preact", href: "../preact/" },
  { label: "Alpine", href: "../alpine/" },
  { label: "Vanilla", href: "../vanilla/" },
  { label: "Designs", href: "../designs/" },
  { label: "Bootstrap", href: "../bootstrap/" },
  { label: "Tailwind", href: "../tailwind/" },
  { label: "Bulma", href: "../bulma/" },
  { label: "Pico", href: "../pico/" },
  { label: "DaisyUI", href: "../daisyui/" },
  { label: "Open Props", href: "../openprops/" },
  { label: "Water.css", href: "../water/" },
  { label: "Shoelace", href: "../shoelace/" },
  { label: "UnoCSS", href: "../unocss/" },
  { label: "MVP.css", href: "../mvp/" },
  { label: "Tufte CSS", href: "../tufte/" },
];

const sortColumns: { key: SortKey; label: string }[] = [
  { key: "env", label: "環境" },
  { key: "status", label: "状態" },
  { key: "minutes", label: "所要時間" },
  { key: "updated", label: "更新" },
];

const deployments: Deploy[] = [
  { id: "1", env: "production", status: "成功", minutes: 134, updated: "11-29 14:20" },
  { id: "2", env: "staging", status: "成功", minutes: 108, updated: "11-29 12:05" },
  { id: "3", env: "preview", status: "実行中", minutes: 0, updated: "11-29 15:40" },
  { id: "4", env: "nightly", status: "失敗", minutes: 52, updated: "11-29 03:10" },
];

const tabItems = [
  { id: "preview", label: "プレビュー", content: "Solid のシグナルで切り替わるタブです。" },
  { id: "code", label: "コード", content: "createSignal と createMemo だけで組み立てています。" },
  { id: "notes", label: "補足", content: "矢印キー・Home・End に対応しています。" },
];

const commands: CommandItem[] = [
  { id: "deploy", label: "デプロイを開始", hint: "production" },
  { id: "logs", label: "ログを開く", hint: "直近 1 時間" },
  { id: "invite", label: "メンバーを招待", hint: "メール" },
  { id: "settings", label: "設定を開く" },
];

function initialTheme(): Theme {
  const saved = localStorage.getItem("uc-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = createSignal<Theme>(initialTheme());
  createEffect(() => {
    const value = theme();
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("uc-theme", value);
    } catch {
      /* storage can be unavailable */
    }
  });

  const [query, setQuery] = createSignal("");
  const [navOpen, setNavOpen] = createSignal(false);
  const [name, setName] = createSignal("");
  const [plan, setPlan] = createSignal("team");
  const [notify, setNotify] = createSignal(true);
  const [volume, setVolume] = createSignal(60);
  const [toastOpen, setToastOpen] = createSignal(true);

  const filteredGroups = createMemo(() => {
    const value = query().trim().toLowerCase();
    return groups
      .map((group) => ({ ...group, items: group.items.filter((item) => item.toLowerCase().includes(value)) }))
      .filter((group) => group.items.length > 0);
  });
  const total = createMemo(() => filteredGroups().reduce((count, group) => count + group.items.length, 0));

  const [dropdownOpen, setDropdownOpen] = createSignal(false);
  const [lastAction, setLastAction] = createSignal("なし");

  const [tabValue, setTabValue] = createSignal("preview");
  function onTabKey(event: KeyboardEvent, index: number) {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % tabItems.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabItems.length) % tabItems.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabItems.length - 1;
    if (next < 0) return;
    event.preventDefault();
    const target = tabItems[next];
    if (target) setTabValue(target.id);
  }

  const [page, setPage] = createSignal(4);
  const [step, setStep] = createSignal(1);
  const [segment, setSegment] = createSignal("comfortable");
  const [rating, setRating] = createSignal(4);

  const [sortKey, setSortKey] = createSignal<SortKey>("updated");
  const [sortDir, setSortDir] = createSignal<"asc" | "desc">("desc");
  const sortedDeployments = createMemo(() => {
    const key = sortKey();
    return [...deployments].sort((a, b) => {
      const left = a[key];
      const right = b[key];
      const result = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right), "ja");
      return sortDir() === "asc" ? result : -result;
    });
  });
  function sortBy(key: SortKey) {
    if (key === sortKey()) setSortDir((value) => (value === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const [modalOpen, setModalOpen] = createSignal(false);
  const [drawerOpen, setDrawerOpen] = createSignal(false);
  const [emailNotify, setEmailNotify] = createSignal(true);
  let modalEl: HTMLDialogElement | undefined;
  let drawerEl: HTMLDialogElement | undefined;

  createEffect(() => {
    const open = modalOpen();
    if (!modalEl) return;
    if (open && !modalEl.open) modalEl.showModal();
    else if (!open && modalEl.open) modalEl.close();
  });
  createEffect(() => {
    const open = drawerOpen();
    if (!drawerEl) return;
    if (open && !drawerEl.open) drawerEl.showModal();
    else if (!open && drawerEl.open) drawerEl.close();
  });

  const [commandOpen, setCommandOpen] = createSignal(false);
  const [commandQuery, setCommandQuery] = createSignal("");
  const [commandActive, setCommandActive] = createSignal(0);
  const [lastCommand, setLastCommand] = createSignal("なし");
  let commandEl: HTMLDialogElement | undefined;
  let commandInput: HTMLInputElement | undefined;
  const filteredCommands = createMemo(() => {
    const value = commandQuery().trim().toLowerCase();
    if (!value) return commands;
    return commands.filter((item) => [item.label, item.hint].filter(Boolean).join(" ").toLowerCase().includes(value));
  });

  createEffect(() => {
    const open = commandOpen();
    if (!commandEl) return;
    if (open && !commandEl.open) {
      setCommandQuery("");
      setCommandActive(0);
      commandEl.showModal();
      window.setTimeout(() => commandInput?.focus(), 0);
    } else if (!open && commandEl.open) {
      commandEl.close();
    }
  });

  function chooseCommand(item: CommandItem) {
    setLastCommand(item.label);
    setCommandOpen(false);
  }

  function onCommandKey(event: KeyboardEvent) {
    const items = filteredCommands();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCommandActive((index) => (items.length === 0 ? 0 : (index + 1) % items.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCommandActive((index) => (items.length === 0 ? 0 : (index - 1 + items.length) % items.length));
    } else if (event.key === "Enter") {
      const item = items[commandActive()];
      if (item) {
        event.preventDefault();
        chooseCommand(item);
      }
    }
  }

  onMount(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", listener);
    onCleanup(() => window.removeEventListener("keydown", listener));
  });

  return (
    <div class="app">
      <a class="uc-skip-link" href="#main">本文へ</a>

      <aside class="sidebar">
        <div class="sidebar__inner">
          <a class="brand" href="#top">
            <span class="brand__mark" aria-hidden="true">uc</span>
            <span>
              ui-components
              <span class="brand__sub">SolidJS</span>
            </span>
          </a>

          <div class="search">
            <label class="uc-visually-hidden" for="filter">部品を絞り込む</label>
            <span class="search__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.6-3.6" />
              </svg>
            </span>
            <input id="filter" class="uc-input search__input" type="search" placeholder="部品を絞り込む" value={query()} onInput={(event) => setQuery(event.currentTarget.value)} />
            <span class="search__count uc-small uc-muted">{total()}</span>
          </div>

          <button type="button" class="sidebar__toggle" aria-expanded={navOpen()} aria-controls="sidenav" onClick={() => setNavOpen((value) => !value)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            部品一覧
            <span class="sidebar__toggle-count">{total()}</span>
          </button>

          <nav id="sidenav" class={`sidenav ${navOpen() ? "is-open" : ""}`} aria-label="部品一覧">
            <For each={filteredGroups()}>
              {(group) => (
                <div class="sidenav__group">
                  <p class="sidenav__title">{group.label}</p>
                  <ul>
                    <For each={group.items}>
                      {(item) => (
                        <li>
                          <a class="sidenav__link" href={`#${group.id}`} onClick={() => setNavOpen(false)}>
                            {item}
                          </a>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </nav>

          <div class="sidebar__foot">
            <p class="uc-small uc-muted">同じ CSS を {patterns.length} つの構成で。</p>
            <label class="uc-visually-hidden" for="pattern-select">パターンを切り替える</label>
            <select
              id="pattern-select"
              class="uc-select"
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value) window.location.href = value;
              }}
            >
              <For each={patterns}>
                {(pattern) => (
                  <option value={pattern.href} selected={pattern.current}>
                    {pattern.label}
                  </option>
                )}
              </For>
            </select>
            <a class="uc-small" href="https://github.com/hjosugi/ui-components">GitHub リポジトリ</a>
          </div>
        </div>
      </aside>

      <div class="main">
        <header class="topbar">
          <div class="topbar__inner">
            <div class="uc-row">
              <span class="uc-badge uc-badge--accent">SolidJS</span>
              <span class="uc-small uc-muted">{total()} components</span>
            </div>
            <div class="uc-row">
              <button
                type="button"
                class="uc-icon-btn uc-icon-btn--ghost"
                aria-label={theme() === "dark" ? "ライトテーマに切り替える" : "ダークテーマに切り替える"}
                onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
              >
                <Show
                  when={theme() === "dark"}
                  fallback={
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                    </svg>
                  }
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
                  </svg>
                </Show>
              </button>
            </div>
          </div>
        </header>

        <main id="main" class="content">
          <div id="top" class="content__inner">
            <header class="hero">
              <p class="uc-eyebrow">パターン 6 ・ SolidJS</p>
              <h1>UI Components</h1>
              <p class="hero__lead">
                SolidJS の細かいリアクティビティ（createSignal / createMemo）で組み直したカタログです。CSS
                は React パターンと同じものを使い、DOM の更新だけを Solid に任せています。
              </p>
              <div class="uc-row">
                <span class="uc-badge uc-badge--success">Signals</span>
                <span class="uc-badge">コンパイル時リアクティビティ</span>
                <span class="uc-badge">共通 CSS</span>
              </div>
            </header>

            <For each={filteredGroups()}>
              {(group) => (
                <section id={group.id} class="group" aria-labelledby={`${group.id}-title`}>
                  <div class="group__head">
                    <h2 id={`${group.id}-title`}>{group.label}</h2>
                    <span class="uc-small uc-muted">{group.items.length} 部品</span>
                  </div>

                  <Show when={group.id === "actions"}>
                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Button / IconButton / Dropdown</h3>
                          <p class="demo__desc">同じ CSS クラスを Solid の JSX から使う。状態はシグナルで持つ。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-3)">
                          <div class="uc-row">
                            <button class="uc-btn">保存する</button>
                            <button class="uc-btn uc-btn--secondary">下書き</button>
                            <button class="uc-btn uc-btn--ghost">キャンセル</button>
                            <button class="uc-btn uc-btn--danger">削除</button>
                          </div>
                          <div class="uc-row">
                            <button class="uc-icon-btn" type="button" aria-label="検索">
                              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-3.6-3.6" />
                              </svg>
                            </button>
                            <button class="uc-icon-btn" type="button" aria-label="通知">
                              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                                <path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" />
                                <path d="M10 20a2 2 0 0 0 4 0" />
                              </svg>
                            </button>
                            <div class="uc-dropdown">
                              <button class="uc-btn uc-btn--secondary" type="button" aria-haspopup="menu" aria-expanded={dropdownOpen()} onClick={() => setDropdownOpen((value) => !value)}>
                                操作
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                                  <path d="m6 9 6 6 6-6" />
                                </svg>
                              </button>
                              <Show when={dropdownOpen()}>
                                <ul class="uc-menu" role="menu">
                                  <li role="none"><button class="uc-menu__item" role="menuitem" type="button" onClick={() => { setLastAction("編集"); setDropdownOpen(false); }}>編集</button></li>
                                  <li role="none"><button class="uc-menu__item" role="menuitem" type="button" onClick={() => { setLastAction("複製"); setDropdownOpen(false); }}>複製</button></li>
                                  <li role="none"><button class="uc-menu__item" role="menuitem" type="button" onClick={() => { setLastAction("アーカイブ"); setDropdownOpen(false); }}>アーカイブ</button></li>
                                </ul>
                              </Show>
                            </div>
                            <span class="uc-small uc-muted">最後の操作: {lastAction()}</span>
                          </div>
                          <div class="uc-row">
                            <button class="uc-btn" type="button" disabled aria-busy="true">
                              <span class="uc-spinner" aria-hidden="true" />送信中
                            </button>
                            <button class="uc-btn uc-btn--lg">Large</button>
                            <button class="uc-btn uc-btn--sm">Small</button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Show>

                  <Show when={group.id === "forms"}>
                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">入力と選択</h3>
                          <p class="demo__desc">value と onInput で双方向に。状態は 1 行で宣言できる。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-grid" style="--uc-grid-min: 16rem">
                          <div class="uc-field">
                            <label class="uc-label" for="solid-name">表示名</label>
                            <input id="solid-name" class="uc-input" placeholder="例: hiro" value={name()} onInput={(event) => setName(event.currentTarget.value)} />
                            <span class="uc-help">プロフィールに表示されます。</span>
                          </div>
                          <div class="uc-field">
                            <label class="uc-label" for="solid-plan">プラン</label>
                            <select id="solid-plan" class="uc-select" value={plan()} onChange={(event) => setPlan(event.currentTarget.value)}>
                              <option value="free">Free</option>
                              <option value="team">Team</option>
                              <option value="enterprise">Enterprise</option>
                            </select>
                          </div>
                          <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
                            <label class="uc-choice">
                              <input type="checkbox" checked />
                              <span class="uc-choice__text">
                                <span>メール通知</span>
                                <span class="uc-choice__hint">重要な更新だけを受け取る</span>
                              </span>
                            </label>
                            <label class="uc-switch">
                              <input type="checkbox" role="switch" checked={notify()} onChange={(event) => setNotify(event.currentTarget.checked)} />
                              <span class="uc-switch__track" aria-hidden="true" />
                              <span>通知を受け取る</span>
                            </label>
                            <div>
                              <label class="uc-label" for="solid-volume">音量</label>
                              <div class="uc-slider">
                                <input id="solid-volume" type="range" min="0" max="100" value={volume()} onInput={(event) => setVolume(Number(event.currentTarget.value))} />
                                <span class="uc-slider__value" aria-hidden="true">{volume()}%</span>
                              </div>
                            </div>
                            <p class="uc-small uc-muted">こんにちは、{name() || "名無し"} さん。通知は {notify() ? "オン" : "オフ"} です。</p>
                          </div>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">FileDrop</h3>
                          <p class="demo__desc">クリックでもドラッグ &amp; ドロップでも選択できる。ネイティブの input を土台にする。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <label class="uc-dropzone">
                          <span class="uc-dropzone__icon" aria-hidden="true">↑</span>
                          <span class="uc-dropzone__title">ファイルを選択</span>
                          <span class="uc-dropzone__hint">クリックまたはドラッグ &amp; ドロップ</span>
                          <input type="file" class="uc-visually-hidden" multiple accept="image/*,.pdf" />
                        </label>
                      </div>
                    </article>
                  </Show>

                  <Show when={group.id === "display"}>
                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Badge / Avatar / Card / Stat</h3>
                          <p class="demo__desc">読み物向けの部品。Solid 側にロジックはない。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
                          <div class="uc-row">
                            <span class="uc-badge">下書き</span>
                            <span class="uc-badge uc-badge--accent">新着</span>
                            <span class="uc-badge uc-badge--success"><span class="uc-badge__dot" aria-hidden="true" />稼働中</span>
                            <span class="uc-badge uc-badge--warning">保留</span>
                            <span class="uc-badge uc-badge--danger">失敗</span>
                            <span class="uc-chip">Solid</span>
                            <kbd class="uc-kbd">Ctrl</kbd>
                          </div>
                          <div class="uc-row">
                            <span class="uc-avatar uc-avatar--lg" title="Hiro Sugi">HS</span>
                            <span class="uc-avatar" title="Mina Sato">MS</span>
                            <span class="uc-avatar uc-avatar--sm" title="Ken Ito">KI</span>
                          </div>
                          <div class="uc-grid" style="--uc-grid-min: 12rem">
                            <div class="uc-stat">
                              <span class="uc-stat__label">月間利用者</span>
                              <span class="uc-stat__value">12,480</span>
                              <span class="uc-stat__delta uc-stat__delta--up">↑ 8.2%</span>
                              <span class="uc-stat__hint">前月比</span>
                            </div>
                            <div class="uc-stat">
                              <span class="uc-stat__label">直近 14 日のセッション</span>
                              <svg class="uc-sparkline" viewBox="0 0 100 48" preserveAspectRatio="none" role="img" aria-label="セッション推移">
                                <polygon class="uc-sparkline__area" points="0,48 0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13 100,48" />
                                <polyline class="uc-sparkline__line" points="0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13" vector-effect="non-scaling-stroke" />
                              </svg>
                            </div>
                          </div>
                          <article class="uc-card uc-card--raised" style="max-width: 26rem">
                            <div class="uc-card__header">
                              <div>
                                <h4 class="uc-card__title">週次リリース 0.8</h4>
                                <p class="uc-card__subtitle">2026年11月29日 10:00 公開予定</p>
                              </div>
                              <span class="uc-badge uc-badge--success">準備完了</span>
                            </div>
                            <div class="uc-card__body">ナビゲーションとフォーム部品の改善を含みます。</div>
                            <div class="uc-card__footer">
                              <button class="uc-btn uc-btn--ghost uc-btn--sm">差分を見る</button>
                              <button class="uc-btn uc-btn--sm">リリースノート</button>
                            </div>
                          </article>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Table / Timeline / Description list</h3>
                          <p class="demo__desc">比較と履歴のための静的部品。数値列は右揃えにする。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-5)">
                          <div class="uc-table-wrap">
                            <table class="uc-table uc-table--striped">
                              <caption>直近のデプロイ</caption>
                              <thead>
                                <tr><th scope="col">環境</th><th scope="col">状態</th><th scope="col" class="uc-table__num">所要時間</th></tr>
                              </thead>
                              <tbody>
                                <tr><td>production</td><td><span class="uc-badge uc-badge--success">成功</span></td><td class="uc-table__num">2m 14s</td></tr>
                                <tr><td>preview</td><td><span class="uc-badge uc-badge--warning">実行中</span></td><td class="uc-table__num">—</td></tr>
                              </tbody>
                            </table>
                          </div>
                          <ol class="uc-timeline">
                            <li class="uc-timeline__item">
                              <span class="uc-timeline__time">09:40</span>
                              <p class="uc-timeline__title">レビュー依頼</p>
                              <p class="uc-timeline__body">2 名に通知しました。</p>
                            </li>
                            <li class="uc-timeline__item">
                              <span class="uc-timeline__time">14:20</span>
                              <p class="uc-timeline__title">main にマージ</p>
                              <p class="uc-timeline__body">デプロイを開始します。</p>
                            </li>
                          </ol>
                          <dl class="uc-desc">
                            <dt>リリース</dt>
                            <dd>0.8.0（2026年11月29日）</dd>
                            <dt>破壊的変更</dt>
                            <dd>なし</dd>
                            <dt>ロールバック</dt>
                            <dd>タグ 0.7.3 に戻すだけです。</dd>
                          </dl>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">DataTable</h3>
                          <p class="demo__desc">見出しを押すと並び替え。aria-sort と矢印の両方で状態を示す。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-table-wrap">
                          <table class="uc-table">
                            <caption>直近のデプロイ（見出しを押すと並び替え）</caption>
                            <thead>
                              <tr>
                                <For each={sortColumns}>
                                  {(column) => (
                                    <th scope="col" class={column.key === "minutes" ? "uc-table__num" : undefined} aria-sort={sortKey() === column.key ? (sortDir() === "asc" ? "ascending" : "descending") : undefined}>
                                      <button class="uc-table__sort" type="button" data-sorted={sortKey() === column.key ? "true" : undefined} onClick={() => sortBy(column.key)}>
                                        {column.label}
                                        <span class="uc-table__sort-icon" aria-hidden="true">{sortKey() === column.key ? (sortDir() === "asc" ? "↑" : "↓") : "↕"}</span>
                                      </button>
                                    </th>
                                  )}
                                </For>
                              </tr>
                            </thead>
                            <tbody>
                              <For each={sortedDeployments()}>
                                {(row) => (
                                  <tr>
                                    <td>{row.env}</td>
                                    <td>
                                      <span class={`uc-badge ${row.status === "成功" ? "uc-badge--success" : row.status === "実行中" ? "uc-badge--warning" : "uc-badge--danger"}`}>{row.status}</span>
                                    </td>
                                    <td class="uc-table__num">{row.minutes ? `${row.minutes}s` : "—"}</td>
                                    <td>{row.updated}</td>
                                  </tr>
                                )}
                              </For>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </article>
                  </Show>

                  <Show when={group.id === "feedback"}>
                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Alert / Toast / Progress / Skeleton</h3>
                          <p class="demo__desc">表示の出し分けは Show とシグナルだけで。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
                          <div class="uc-alert uc-alert--info" role="status">
                            <span class="uc-alert__icon" aria-hidden="true">i</span>
                            <div class="uc-alert__body">
                              <h4 class="uc-alert__title">メンテナンスのお知らせ</h4>
                              <p>12月1日 02:00 から 30 分ほど、一部の API が利用できません。</p>
                            </div>
                          </div>
                          <div class="uc-row">
                            <button class="uc-btn uc-btn--secondary" type="button" onClick={() => setToastOpen((value) => !value)}>
                              {toastOpen() ? "Toast を閉じる" : "Toast を再表示"}
                            </button>
                          </div>
                          <Show when={toastOpen()}>
                            <div class="uc-toast-stack">
                              <div class="uc-toast uc-toast--success" role="status">
                                <div class="uc-toast__body">
                                  <p class="uc-toast__title">保存しました</p>
                                  変更は自動的に同期されます。
                                </div>
                                <button class="uc-toast__close" type="button" aria-label="閉じる" onClick={() => setToastOpen(false)}>×</button>
                              </div>
                            </div>
                          </Show>
                          <div>
                            <p class="uc-small uc-muted">アップロード 64%</p>
                            <div class="uc-progress" role="progressbar" aria-label="アップロード" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100">
                              <div class="uc-progress__bar" style="width: 64%" />
                            </div>
                          </div>
                          <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-2)">
                            <span class="uc-skeleton" aria-hidden="true" />
                            <span class="uc-skeleton" style="width: 70%" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Modal / Drawer</h3>
                          <p class="demo__desc">dialog なので、Escape とフォーカスの閉じ込めはブラウザ標準。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-row">
                          <button class="uc-btn uc-btn--danger" type="button" onClick={() => setModalOpen(true)}>削除の確認を開く</button>
                          <button class="uc-btn" type="button" onClick={() => setDrawerOpen(true)}>通知設定を開く</button>
                        </div>
                      </div>
                    </article>
                  </Show>

                  <Show when={group.id === "navigation"}>
                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Tabs</h3>
                          <p class="demo__desc">矢印キー・Home・End で移動できるタブ。状態はシグナルで持つ。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-tabs">
                          <div class="uc-tablist" role="tablist" aria-label="Solid の例">
                            <For each={tabItems}>
                              {(item, index) => (
                                <button
                                  type="button"
                                  role="tab"
                                  class="uc-tab"
                                  id={`solid-tab-${item.id}`}
                                  aria-selected={item.id === tabValue()}
                                  aria-controls={`solid-panel-${item.id}`}
                                  tabindex={item.id === tabValue() ? 0 : -1}
                                  onClick={() => setTabValue(item.id)}
                                  onKeyDown={(event) => onTabKey(event, index())}
                                >
                                  {item.label}
                                </button>
                              )}
                            </For>
                          </div>
                          <For each={tabItems}>
                            {(item) => (
                              <div role="tabpanel" class="uc-tabpanel" id={`solid-panel-${item.id}`} aria-labelledby={`solid-tab-${item.id}`} tabindex="0" hidden={item.id !== tabValue()}>
                                {item.content}
                              </div>
                            )}
                          </For>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Accordion / Breadcrumb / Pagination</h3>
                          <p class="demo__desc">details と nav をそのまま使う。ページ送りだけシグナルで動かす。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-5)">
                          <div class="uc-accordion">
                            <details class="uc-accordion__item" open>
                              <summary>このカタログは何ですか？</summary>
                              <div class="uc-accordion__content">同じ CSS を 22 の構成で使うためのサンプル集です。</div>
                            </details>
                            <details class="uc-accordion__item">
                              <summary>CSS だけでも使えますか？</summary>
                              <div class="uc-accordion__content">はい。uc- クラスを付けるだけで動作します。</div>
                            </details>
                          </div>
                          <div class="uc-row">
                            <nav class="uc-breadcrumb" aria-label="Breadcrumb">
                              <ol>
                                <li><a href="#top">ホーム</a></li>
                                <li><a href="#navigation">ナビゲーション</a></li>
                                <li><span aria-current="page">Solid</span></li>
                              </ol>
                            </nav>
                            <nav aria-label="ページ送り">
                              <ul class="uc-pagination">
                                <li><button class="uc-pagination__link" type="button" aria-label="前のページ" onClick={() => setPage((value) => Math.max(1, value - 1))}>‹</button></li>
                                <li><button class="uc-pagination__link" type="button" aria-current={page() === 3 ? "page" : undefined} onClick={() => setPage(3)}>3</button></li>
                                <li><button class="uc-pagination__link" type="button" aria-current={page() === 4 ? "page" : undefined} onClick={() => setPage(4)}>4</button></li>
                                <li><button class="uc-pagination__link" type="button" aria-current={page() === 5 ? "page" : undefined} onClick={() => setPage(5)}>5</button></li>
                                <li><button class="uc-pagination__link" type="button" aria-label="次のページ" onClick={() => setPage((value) => Math.min(12, value + 1))}>›</button></li>
                              </ul>
                            </nav>
                            <span class="uc-small uc-muted">ページ {page()}</span>
                          </div>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Navbar / Stepper / Segmented / Rating</h3>
                          <p class="demo__desc">現在地・手順・選択状態を aria 属性でも示す。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-5)">
                          <header class="uc-navbar">
                            <a class="uc-navbar__brand" href="#top">Acme Console</a>
                            <nav aria-label="メイン">
                              <ul class="uc-navbar__nav">
                                <li><a class="uc-navbar__link" href="#top" aria-current="page">概要</a></li>
                                <li><a class="uc-navbar__link" href="#navigation">デプロイ</a></li>
                                <li><a class="uc-navbar__link" href="#layout">設定</a></li>
                              </ul>
                            </nav>
                            <div class="uc-navbar__actions">
                              <button class="uc-icon-btn uc-icon-btn--ghost" aria-label="通知">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                                  <path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" />
                                  <path d="M10 20a2 2 0 0 0 4 0" />
                                </svg>
                              </button>
                              <span class="uc-avatar uc-avatar--sm" title="Hiro Sugi">HS</span>
                            </div>
                          </header>
                          <ol class="uc-stepper">
                            <For each={["プラン", "支払い", "確認"]}>
                              {(label, index) => (
                                <li class={`uc-stepper__step ${index() < step() ? "uc-stepper__step--done" : ""}`} aria-current={index() === step() ? "step" : undefined}>
                                  <span class="uc-stepper__marker" aria-hidden="true">{index() < step() ? "✓" : index() + 1}</span>{label}
                                </li>
                              )}
                            </For>
                          </ol>
                          <div class="uc-row">
                            <button class="uc-btn uc-btn--secondary uc-btn--sm" type="button" disabled={step() === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}>戻る</button>
                            <button class="uc-btn uc-btn--sm" type="button" disabled={step() === 2} onClick={() => setStep((value) => Math.min(2, value + 1))}>次へ</button>
                          </div>
                          <div class="uc-segmented" role="group" aria-label="表示密度">
                            <For each={[
                              { value: "compact", label: "コンパクト" },
                              { value: "comfortable", label: "標準" },
                              { value: "relaxed", label: "ゆったり" },
                            ]}>
                              {(option) => (
                                <button class="uc-segmented__option" type="button" aria-pressed={segment() === option.value} onClick={() => setSegment(option.value)}>{option.label}</button>
                              )}
                            </For>
                          </div>
                          <div class="uc-row">
                            <div class="uc-rating" role="group" aria-label={`満足度: ${rating()} / 5`}>
                              <For each={[1, 2, 3, 4, 5]}>
                                {(value) => (
                                  <button class="uc-rating__star" type="button" aria-pressed={value <= rating()} aria-label={`${value} / 5`} onClick={() => setRating(value)}>★</button>
                                )}
                              </For>
                              <span class="uc-rating__value">{rating()}/5</span>
                            </div>
                            <span class="uc-tooltip" data-tooltip="この操作は取り消せません">
                              <button class="uc-btn uc-btn--secondary" type="button">削除</button>
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>

                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Command palette</h3>
                          <p class="demo__desc">Ctrl + K で開く検索付きコマンド一覧。矢印キー・Enter・Escape に対応する。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-row">
                          <button class="uc-btn uc-btn--secondary" type="button" onClick={() => setCommandOpen(true)}>
                            コマンドを開く <kbd class="uc-kbd">Ctrl K</kbd>
                          </button>
                          <span class="uc-small uc-muted">最後の実行: {lastCommand()}</span>
                        </div>
                      </div>
                    </article>
                  </Show>

                  <Show when={group.id === "layout"}>
                    <article class="demo">
                      <div class="demo__head">
                        <div>
                          <h3 class="demo__title">Card grid / Footer</h3>
                          <p class="demo__desc">auto-fit のグリッドと、ページ末尾の補助リンク。</p>
                        </div>
                      </div>
                      <div class="demo__preview">
                        <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-5)">
                          <div class="uc-grid" style="--uc-grid-min: 14rem">
                            <For each={[
                              { title: "Buttons", text: "主操作と副操作を分ける。" },
                              { title: "Forms", text: "入力と検証の状態を揃える。" },
                              { title: "Tables", text: "比較しやすい列と数値。" },
                            ]}>
                              {(card) => (
                                <article class="uc-card uc-card--interactive">
                                  <div class="uc-card__header">
                                    <div>
                                      <h4 class="uc-card__title">{card.title}</h4>
                                      <p class="uc-card__subtitle">{card.text}</p>
                                    </div>
                                    <span class="uc-badge uc-badge--outline">Solid</span>
                                  </div>
                                  <div class="uc-card__footer">
                                    <button class="uc-btn uc-btn--ghost uc-btn--sm" type="button">例を見る →</button>
                                  </div>
                                </article>
                              )}
                            </For>
                          </div>
                          <footer class="uc-footer">
                            <div class="uc-row" style="justify-content: space-between">
                              <span>© 2026 ui-components</span>
                              <span class="uc-row" style="--uc-row-gap: var(--uc-space-4)">
                                <For each={patterns.filter((pattern) => !pattern.current)}>
                                  {(pattern) => <a href={pattern.href}>{pattern.label}</a>}
                                </For>
                              </span>
                            </div>
                          </footer>
                        </div>
                      </div>
                    </article>
                  </Show>
                </section>
              )}
            </For>

            <Show when={filteredGroups().length === 0}>
              <div class="uc-empty">
                <span class="uc-empty__icon" aria-hidden="true">?</span>
                <h3 class="uc-empty__title">該当する部品がありません</h3>
                <p class="uc-empty__text">別のキーワードで絞り込むか、検索をクリアしてください。</p>
                <div class="uc-empty__actions">
                  <button class="uc-btn uc-btn--secondary" type="button" onClick={() => setQuery("")}>検索をクリア</button>
                </div>
              </div>
            </Show>

            <footer class="content__foot uc-small uc-muted">
              <p>SolidJS のシグナルで状態を管理し、CSS は packages/styles を共有しています。</p>
            </footer>
          </div>
        </main>
      </div>

      <dialog ref={modalEl} class="uc-modal" aria-labelledby="solid-modal-title" onClose={() => setModalOpen(false)}>
        <div class="uc-modal__header">
          <h2 id="solid-modal-title" class="uc-modal__title">このプロジェクトを削除しますか？</h2>
          <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" type="button" aria-label="閉じる" onClick={() => setModalOpen(false)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div class="uc-modal__body">
          <p class="uc-muted">削除すると、デプロイ履歴と環境変数もすべて失われます。この操作は取り消せません。</p>
        </div>
        <div class="uc-modal__footer">
          <button class="uc-btn uc-btn--ghost" type="button" onClick={() => setModalOpen(false)}>キャンセル</button>
          <button class="uc-btn uc-btn--danger" type="button" onClick={() => setModalOpen(false)}>削除する</button>
        </div>
      </dialog>

      <dialog ref={drawerEl} class="uc-drawer" aria-labelledby="solid-drawer-title" onClose={() => setDrawerOpen(false)}>
        <div class="uc-drawer__header">
          <h2 id="solid-drawer-title" class="uc-drawer__title">通知設定</h2>
          <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" type="button" aria-label="閉じる" onClick={() => setDrawerOpen(false)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div class="uc-drawer__body">
          <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
            <p class="uc-muted">受け取る通知の種類を選びます。設定はこの端末に保存されます。</p>
            <label class="uc-switch">
              <input type="checkbox" role="switch" checked={emailNotify()} onChange={(event) => setEmailNotify(event.currentTarget.checked)} />
              <span class="uc-switch__track" aria-hidden="true" />
              <span>メール通知</span>
            </label>
            <dl class="uc-desc">
              <dt>送信元</dt>
              <dd>notifications@example.com</dd>
              <dt>頻度</dt>
              <dd>重要な更新のみ</dd>
            </dl>
          </div>
        </div>
        <div class="uc-drawer__footer">
          <button class="uc-btn uc-btn--ghost" type="button" onClick={() => setDrawerOpen(false)}>キャンセル</button>
          <button class="uc-btn" type="button" onClick={() => setDrawerOpen(false)}>保存</button>
        </div>
      </dialog>

      <dialog ref={commandEl} class="uc-command" aria-labelledby="solid-command-title" onClose={() => setCommandOpen(false)} onKeyDown={onCommandKey}>
        <h2 id="solid-command-title" class="uc-visually-hidden">コマンドパレット</h2>
        <div class="uc-command__search">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.6-3.6" />
          </svg>
          <input
            ref={commandInput}
            class="uc-command__input"
            type="text"
            placeholder="コマンドを検索"
            aria-label="コマンドパレット"
            aria-controls="solid-command-list"
            aria-activedescendant={filteredCommands()[commandActive()] ? `solid-command-item-${filteredCommands()[commandActive()]?.id}` : undefined}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            value={commandQuery()}
            onInput={(event) => {
              setCommandQuery(event.currentTarget.value);
              setCommandActive(0);
            }}
          />
        </div>
        <Show when={filteredCommands().length > 0} fallback={<p class="uc-command__empty">一致するコマンドがありません。</p>}>
          <ul id="solid-command-list" class="uc-command__list" role="listbox" aria-label="コマンドパレット">
            <For each={filteredCommands()}>
              {(item, index) => (
                <li role="presentation">
                  <button
                    id={`solid-command-item-${item.id}`}
                    class="uc-command__item"
                    type="button"
                    role="option"
                    aria-selected={index() === commandActive()}
                    onMouseEnter={() => setCommandActive(index())}
                    onClick={() => chooseCommand(item)}
                  >
                    <span>{item.label}</span>
                    <Show when={item.hint}>
                      <span class="uc-command__hint">{item.hint}</span>
                    </Show>
                  </button>
                </li>
              )}
            </For>
          </ul>
        </Show>
        <div class="uc-command__footer">
          <span>↑↓ 移動</span>
          <span>Enter 実行</span>
          <span>Esc 閉じる</span>
        </div>
      </dialog>
    </div>
  );
}
