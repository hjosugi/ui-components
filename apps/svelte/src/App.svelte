<script lang="ts">
  import ThemeToggle from "./lib/ThemeToggle.svelte";
  import Tabs from "./lib/Tabs.svelte";
  import Modal from "./lib/Modal.svelte";
  import Dropdown from "./lib/Dropdown.svelte";
  import Rating from "./lib/Rating.svelte";
  import Calendar from "./lib/Calendar.svelte";
  import CommandPalette from "./lib/CommandPalette.svelte";
  import Drawer from "./lib/Drawer.svelte";
  import FileDrop from "./lib/FileDrop.svelte";

  const groups = [
    { id: "actions", label: "アクション", items: ["Button", "IconButton", "Dropdown"] },
    { id: "forms", label: "フォーム", items: ["Input / Field", "Checkbox / Switch", "Slider", "FileDrop"] },
    {
      id: "display",
      label: "表示",
      items: ["Badge / Chip / Kbd", "Avatar", "Card", "Stat / Sparkline", "Table", "Timeline", "Calendar", "Description list", "DataTable"],
    },
    { id: "feedback", label: "フィードバック", items: ["Alert", "Toast", "Progress / Skeleton", "Modal", "Drawer"] },
    {
      id: "navigation",
      label: "ナビゲーション",
      items: ["Tabs", "Accordion", "Breadcrumb / Pagination", "Stepper / Segmented", "Rating / Tooltip", "Command palette"],
    },
    { id: "layout", label: "レイアウト", items: ["Card grid", "Footer"] },
  ];

  let query = $state("");
  let navOpen = $state(false);
  let name = $state("");
  let notify = $state(true);
  let volume = $state(60);
  let page = $state(4);
  let step = $state(1);
  let segment = $state("comfortable");
  let rating = $state(4);
  let tabValue = $state("preview");
  let toastOpen = $state(true);
  let modalOpen = $state(false);
  let lastAction = $state("なし");
  let drawerOpen = $state(false);
  let emailNotify = $state(true);
  let commandOpen = $state(false);
  let lastCommand = $state("なし");
  let sortKey = $state<"env" | "status" | "minutes" | "updated">("updated");
  let sortDir = $state<"asc" | "desc">("desc");

  type Deploy = { id: string; env: string; status: "成功" | "実行中" | "失敗"; minutes: number; updated: string };
  const deployRows: Deploy[] = [
    { id: "1", env: "production", status: "成功", minutes: 134, updated: "11-29 14:20" },
    { id: "2", env: "staging", status: "成功", minutes: 108, updated: "11-29 12:05" },
    { id: "3", env: "preview", status: "実行中", minutes: 0, updated: "11-29 15:40" },
    { id: "4", env: "nightly", status: "失敗", minutes: 52, updated: "11-29 03:10" },
  ];

  const deployColumns: { key: "env" | "status" | "minutes" | "updated"; label: string }[] = [
    { key: "env", label: "環境" },
    { key: "status", label: "状態" },
    { key: "minutes", label: "所要時間" },
    { key: "updated", label: "更新" },
  ];

  const sortedDeploys = $derived(
    [...deployRows].sort((a, b) => {
      const left = a[sortKey];
      const right = b[sortKey];
      const result = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right), "ja");
      return sortDir === "asc" ? result : -result;
    }),
  );

  function sortBy(key: "env" | "status" | "minutes" | "updated") {
    if (key === sortKey) sortDir = sortDir === "asc" ? "desc" : "asc";
    else {
      sortKey = key;
      sortDir = "asc";
    }
  }

  const filtered = $derived(
    groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase())),
      }))
      .filter((group) => group.items.length > 0),
  );
  const total = $derived(filtered.reduce((count, group) => count + group.items.length, 0));

  const patterns = [
    { label: "React", href: "../vite/" },
    { label: "Astro", href: "../astro/" },
    { label: "MkDocs", href: "../mkdocs/" },
    { label: "Svelte", href: "./", current: true },
    { label: "Vue", href: "../vue/" },
    { label: "Solid", href: "../solid/" },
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
</script>

{#snippet modalBody()}
  <p class="uc-muted">削除すると、デプロイ履歴と環境変数もすべて失われます。この操作は取り消せません。</p>
{/snippet}

{#snippet modalFooter()}
  <button class="uc-btn uc-btn--ghost" type="button" onclick={() => (modalOpen = false)}>キャンセル</button>
  <button class="uc-btn uc-btn--danger" type="button" onclick={() => (modalOpen = false)}>削除する</button>
{/snippet}

{#snippet drawerBody()}
  <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
    <p class="uc-muted">受け取る通知の種類を選びます。設定はこの端末に保存されます。</p>
    <label class="uc-switch">
      <input type="checkbox" role="switch" bind:checked={emailNotify} />
      <span class="uc-switch__track" aria-hidden="true"></span>
      <span>メール通知</span>
    </label>
    <dl class="uc-desc">
      <dt>送信元</dt>
      <dd>notifications@example.com</dd>
      <dt>頻度</dt>
      <dd>重要な更新のみ</dd>
    </dl>
  </div>
{/snippet}

{#snippet drawerFooter()}
  <button class="uc-btn uc-btn--ghost" type="button" onclick={() => (drawerOpen = false)}>キャンセル</button>
  <button class="uc-btn" type="button" onclick={() => (drawerOpen = false)}>保存</button>
{/snippet}

<svelte:window
  onkeydown={(event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      commandOpen = true;
    }
  }}
/>

<div class="app">
  <a class="uc-skip-link" href="#main">本文へ</a>

  <aside class="sidebar">
    <div class="sidebar__inner">
      <a class="brand" href="#top">
        <span class="brand__mark" aria-hidden="true">uc</span>
        <span>
          ui-components
          <span class="brand__sub">Svelte 5</span>
        </span>
      </a>

      <div class="search">
        <label class="uc-visually-hidden" for="filter">部品を絞り込む</label>
        <span class="search__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>
        </span>
        <input id="filter" class="uc-input search__input" type="search" placeholder="部品を絞り込む" bind:value={query} />
        <span class="search__count uc-small uc-muted">{total}</span>
      </div>

      <button
        class="sidebar__toggle"
        type="button"
        aria-expanded={navOpen}
        aria-controls="sidenav"
        onclick={() => (navOpen = !navOpen)}
      >
        <span aria-hidden="true">☰</span>
        部品一覧
        <span class="sidebar__toggle-count">{total}</span>
      </button>

      <nav id="sidenav" class="sidenav" class:is-open={navOpen} aria-label="部品一覧">
        {#each filtered as group (group.id)}
          <div class="sidenav__group">
            <p class="sidenav__title">{group.label}</p>
            <ul>
              {#each group.items as item (item)}
                <li><a class="sidenav__link" href={`#${group.id}`} onclick={() => (navOpen = false)}>{item}</a></li>
              {/each}
            </ul>
          </div>
        {/each}
      </nav>

      <div class="sidebar__foot">
        <p class="uc-small uc-muted">同じ CSS を 22 の構成で。</p>
        <label class="uc-visually-hidden" for="pattern-select">パターンを切り替える</label>
        <select
          class="uc-select"
          id="pattern-select"
          onchange={(event) => {
            const value = event.currentTarget.value;
            if (value) window.location.href = value;
          }}
        >
          {#each patterns as pattern (pattern.label)}
            <option value={pattern.href} selected={pattern.current}>{pattern.label}</option>
          {/each}
        </select>
        <a class="uc-small" href="https://github.com/hjosugi/ui-components">GitHub リポジトリ</a>
      </div>
    </div>
  </aside>

  <div class="main">
    <header class="topbar">
      <div class="topbar__inner">
        <div class="uc-row">
          <span class="uc-badge uc-badge--accent">Svelte 5</span>
          <span class="uc-small uc-muted">{groups.reduce((count, group) => count + group.items.length, 0)} components</span>
        </div>
        <div class="uc-row">
          <ThemeToggle />
        </div>
      </div>
    </header>

    <main id="main" class="content">
      <div class="content__inner" id="top">
        <header class="hero">
          <p class="uc-eyebrow">パターン 4 ・ Svelte 5</p>
          <h1>UI Components</h1>
          <p class="hero__lead">
            Svelte 5 の Runes（$state / $derived / $props / $effect）で組み直したカタログです。CSS は React
            パターンと同じものを使い、状態の持ち方だけを Svelte に置き換えています。
          </p>
          <div class="uc-row">
            <span class="uc-badge uc-badge--success">Runes</span>
            <span class="uc-badge">snippet</span>
            <span class="uc-badge">ネイティブ dialog</span>
            <span class="uc-badge">共通 CSS</span>
          </div>
        </header>

        {#each filtered as group (group.id)}
          <section class="group" id={group.id} aria-labelledby={`${group.id}-title`}>
            <div class="group__head">
              <h2 id={`${group.id}-title`}>{group.label}</h2>
              <span class="uc-small uc-muted">{group.items.length} 部品</span>
            </div>

            {#if group.id === "actions"}
              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">Button / IconButton / Dropdown</h3>
                    <p class="demo__desc">同じ CSS クラスを Svelte から使う。状態は $state で持つ。</p>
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
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>
                      </button>
                      <button class="uc-icon-btn" type="button" aria-label="通知">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg>
                      </button>
                      <Dropdown
                        label="操作"
                        items={[
                          { id: "edit", label: "編集" },
                          { id: "duplicate", label: "複製" },
                          { id: "archive", label: "アーカイブ" },
                        ]}
                        onselect={(label) => (lastAction = label)}
                      />
                      <span class="uc-small uc-muted">最後の操作: {lastAction}</span>
                    </div>
                    <div class="uc-row">
                      <button class="uc-btn" type="button" disabled aria-busy="true">
                        <span class="uc-spinner" aria-hidden="true"></span>送信中
                      </button>
                      <button class="uc-btn uc-btn--lg">Large</button>
                      <button class="uc-btn uc-btn--sm">Small</button>
                    </div>
                  </div>
                </div>
              </article>
            {:else if group.id === "forms"}
              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">入力と選択</h3>
                    <p class="demo__desc">bind:value で双方向に。フォームの状態は 1 行で宣言できる。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <div class="uc-grid" style="--uc-grid-min: 16rem">
                    <div class="uc-field">
                      <label class="uc-label" for="svelte-name">表示名</label>
                      <input class="uc-input" id="svelte-name" bind:value={name} placeholder="例: hiro" />
                      <span class="uc-help">プロフィールに表示されます。</span>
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
                        <input type="checkbox" role="switch" bind:checked={notify} />
                        <span class="uc-switch__track" aria-hidden="true"></span>
                        <span>通知を受け取る</span>
                      </label>
                      <div>
                        <label class="uc-label" for="svelte-volume">音量</label>
                        <div class="uc-slider">
                          <input id="svelte-volume" type="range" min="0" max="100" bind:value={volume} />
                          <span class="uc-slider__value" aria-hidden="true">{volume}%</span>
                        </div>
                      </div>
                      <p class="uc-small uc-muted">こんにちは、{name || "名無し"} さん。通知は {notify ? "オン" : "オフ"} です。</p>
                    </div>
                  </div>
                </div>
              </article>

              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">FileDrop</h3>
                    <p class="demo__desc">クリックでもドラッグ & ドロップでも選択できる。選んだファイルは一覧で外せる。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <FileDrop multiple accept="image/*,.pdf" />
                </div>
              </article>
            {:else if group.id === "display"}
              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">Badge / Avatar / Card / Table</h3>
                    <p class="demo__desc">読み物向けの部品。Svelte 側にロジックはない。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
                    <div class="uc-row">
                      <span class="uc-badge">下書き</span>
                      <span class="uc-badge uc-badge--accent">新着</span>
                      <span class="uc-badge uc-badge--success"><span class="uc-badge__dot" aria-hidden="true"></span>稼働中</span>
                      <span class="uc-badge uc-badge--warning">保留</span>
                      <span class="uc-badge uc-badge--danger">失敗</span>
                      <span class="uc-chip">React</span>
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
                          <polygon class="uc-sparkline__area" points="0,48 0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13 100,48"></polygon>
                          <polyline class="uc-sparkline__line" points="0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13" vector-effect="non-scaling-stroke"></polyline>
                        </svg>
                      </div>
                    </div>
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
                  </div>
                </div>
              </article>

              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">Calendar / Description list / DataTable</h3>
                    <p class="demo__desc">日付選択、用語の対、列の並び替え。どれも $state と $derived だけで動く。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-5)">
                    <Calendar initialYear={2026} initialMonth={10} defaultSelected="2026-11-29" />
                    <dl class="uc-desc">
                      <dt>リリース</dt>
                      <dd>0.8.0（2026年11月29日）</dd>
                      <dt>破壊的変更</dt>
                      <dd>なし</dd>
                      <dt>ロールバック</dt>
                      <dd>タグ 0.7.3 に戻すだけです。</dd>
                    </dl>
                    <div class="uc-table-wrap">
                      <table class="uc-table">
                        <caption>直近のデプロイ（見出しを押すと並び替え）</caption>
                        <thead>
                          <tr>
                            {#each deployColumns as column (column.key)}
                              <th
                                scope="col"
                                class:uc-table__num={column.key === "minutes"}
                                aria-sort={sortKey === column.key ? (sortDir === "asc" ? "ascending" : "descending") : undefined}
                              >
                                <button
                                  class="uc-table__sort"
                                  type="button"
                                  data-sorted={sortKey === column.key ? "true" : undefined}
                                  onclick={() => sortBy(column.key)}
                                >
                                  {column.label}
                                  <span class="uc-table__sort-icon" aria-hidden="true">{sortKey === column.key ? (sortDir === "asc" ? "↑" : "↓") : "↕"}</span>
                                </button>
                              </th>
                            {/each}
                          </tr>
                        </thead>
                        <tbody>
                          {#each sortedDeploys as row (row.id)}
                            <tr>
                              <td>{row.env}</td>
                              <td>
                                <span
                                  class="uc-badge"
                                  class:uc-badge--success={row.status === "成功"}
                                  class:uc-badge--warning={row.status === "実行中"}
                                  class:uc-badge--danger={row.status === "失敗"}
                                >{row.status}</span>
                              </td>
                              <td class="uc-table__num">{row.minutes ? `${row.minutes}s` : "—"}</td>
                              <td>{row.updated}</td>
                            </tr>
                          {/each}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </article>
            {:else if group.id === "feedback"}
              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">Alert / Toast / Progress / Modal</h3>
                    <p class="demo__desc">表示の出し分けは state と if ブロックだけ。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
                    <div class="uc-alert uc-alert--info" role="status">
                      <span class="uc-alert__icon" aria-hidden="true">i</span>
                      <div class="uc-alert__body">
                        <h3 class="uc-alert__title">メンテナンスのお知らせ</h3>
                        <p>12月1日 02:00 から 30 分ほど、一部の API が利用できません。</p>
                      </div>
                    </div>
                    <div class="uc-row">
                      <button class="uc-btn uc-btn--secondary" type="button" onclick={() => (toastOpen = !toastOpen)}>
                        {toastOpen ? "Toast を閉じる" : "Toast を再表示"}
                      </button>
                      <button class="uc-btn uc-btn--danger" type="button" onclick={() => (modalOpen = true)}>削除の確認を開く</button>
                    </div>
                    {#if toastOpen}
                      <div class="uc-toast-stack">
                        <div class="uc-toast uc-toast--success" role="status">
                          <div class="uc-toast__body">
                            <p class="uc-toast__title">保存しました</p>
                            変更は自動的に同期されます。
                          </div>
                          <button class="uc-toast__close" type="button" aria-label="閉じる" onclick={() => (toastOpen = false)}>×</button>
                        </div>
                      </div>
                    {/if}
                    <div>
                      <p class="uc-small uc-muted">アップロード 64%</p>
                      <div class="uc-progress" role="progressbar" aria-label="アップロード" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100">
                        <div class="uc-progress__bar" style="width: 64%"></div>
                      </div>
                    </div>
                    <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-2)">
                      <span class="uc-skeleton" aria-hidden="true"></span>
                      <span class="uc-skeleton" style="width: 70%" aria-hidden="true"></span>
                    </div>
                  </div>
                </div>
              </article>

              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">Drawer</h3>
                    <p class="demo__desc">右から開く設定パネル。dialog なので Escape とフォーカスの閉じ込めはブラウザ標準。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <button class="uc-btn" type="button" onclick={() => (drawerOpen = true)}>通知設定を開く</button>
                </div>
              </article>
            {:else if group.id === "navigation"}
              <article class="demo">
                <div class="demo__head">
                  <div>
                    <h3 class="demo__title">Tabs / Accordion / Pagination / Stepper / Rating</h3>
                    <p class="demo__desc">Tabs・Rating は Svelte コンポーネント、他はネイティブ要素。</p>
                  </div>
                </div>
                <div class="demo__preview">
                  <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-5)">
                    <Tabs
                      bind:value={tabValue}
                      items={[
                        { id: "preview", label: "プレビュー", content: "Svelte の状態で切り替わるタブです。" },
                        { id: "code", label: "コード", content: "$state と $derived だけで組み立てています。" },
                        { id: "notes", label: "補足", content: "キーボードの矢印・Home・End に対応しています。" },
                      ]}
                    />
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
                          <li><span aria-current="page">Svelte</span></li>
                        </ol>
                      </nav>
                      <nav aria-label="ページ送り">
                        <ul class="uc-pagination">
                          <li><button class="uc-pagination__link" type="button" aria-label="前のページ" onclick={() => (page = Math.max(1, page - 1))}>‹</button></li>
                          <li><button class="uc-pagination__link" type="button" onclick={() => (page = 3)} aria-current={page === 3 ? "page" : undefined}>3</button></li>
                          <li><button class="uc-pagination__link" type="button" onclick={() => (page = 4)} aria-current={page === 4 ? "page" : undefined}>4</button></li>
                          <li><button class="uc-pagination__link" type="button" onclick={() => (page = 5)} aria-current={page === 5 ? "page" : undefined}>5</button></li>
                          <li><button class="uc-pagination__link" type="button" aria-label="次のページ" onclick={() => (page = Math.min(12, page + 1))}>›</button></li>
                        </ul>
                      </nav>
                      <span class="uc-small uc-muted">ページ {page}</span>
                    </div>
                    <ol class="uc-stepper">
                      {#each ["プラン", "支払い", "確認"] as label, index (label)}
                        <li class:uc-stepper__step--done={index < step} class="uc-stepper__step" aria-current={index === step ? "step" : undefined}>
                          <span class="uc-stepper__marker" aria-hidden="true">{index < step ? "✓" : index + 1}</span>{label}
                        </li>
                      {/each}
                    </ol>
                    <div class="uc-row">
                      <button class="uc-btn uc-btn--secondary uc-btn--sm" type="button" disabled={step === 0} onclick={() => (step = Math.max(0, step - 1))}>戻る</button>
                      <button class="uc-btn uc-btn--sm" type="button" disabled={step === 2} onclick={() => (step = Math.min(2, step + 1))}>次へ</button>
                    </div>
                    <div class="uc-segmented" role="group" aria-label="表示密度">
                      {#each [{ value: "compact", label: "コンパクト" }, { value: "comfortable", label: "標準" }, { value: "relaxed", label: "ゆったり" }] as option (option.value)}
                        <button class="uc-segmented__option" type="button" aria-pressed={segment === option.value} onclick={() => (segment = option.value)}>{option.label}</button>
                      {/each}
                    </div>
                    <div class="uc-row">
                      <Rating bind:value={rating} />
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
                    <button class="uc-btn uc-btn--secondary" type="button" onclick={() => (commandOpen = true)}>
                      コマンドを開く <kbd class="uc-kbd">Ctrl K</kbd>
                    </button>
                    <span class="uc-small uc-muted">最後の実行: {lastCommand}</span>
                  </div>
                </div>
              </article>
            {:else if group.id === "layout"}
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
                      {#each [{ title: "Buttons", text: "主操作と副操作を分ける。" }, { title: "Forms", text: "入力と検証の状態を揃える。" }, { title: "Tables", text: "比較しやすい列と数値。" }] as card (card.title)}
                        <article class="uc-card uc-card--interactive">
                          <div class="uc-card__header">
                            <div>
                              <h3 class="uc-card__title">{card.title}</h3>
                              <p class="uc-card__subtitle">{card.text}</p>
                            </div>
                            <span class="uc-badge uc-badge--outline">Svelte</span>
                          </div>
                          <div class="uc-card__footer">
                            <button class="uc-btn uc-btn--ghost uc-btn--sm" type="button">例を見る →</button>
                          </div>
                        </article>
                      {/each}
                    </div>
                    <footer class="uc-footer">
                      <div class="uc-row" style="justify-content: space-between">
                        <span>© 2026 ui-components</span>
                        <span class="uc-row" style="--uc-row-gap: var(--uc-space-4)">
                          <a href="../vite/">React</a>
                          <a href="../astro/">Astro</a>
                          <a href="../mkdocs/">MkDocs</a>
                        </span>
                      </div>
                    </footer>
                  </div>
                </div>
              </article>
            {/if}
          </section>
        {/each}

        {#if filtered.length === 0}
          <div class="uc-empty">
            <span class="uc-empty__icon" aria-hidden="true">?</span>
            <h3 class="uc-empty__title">該当する部品がありません</h3>
            <p class="uc-empty__text">別のキーワードで絞り込むか、検索をクリアしてください。</p>
            <div class="uc-empty__actions">
              <button class="uc-btn uc-btn--secondary" type="button" onclick={() => (query = "")}>検索をクリア</button>
            </div>
          </div>
        {/if}

        <footer class="content__foot uc-small uc-muted">
          <p>Svelte 5 の Runes で状態を管理し、CSS は packages/styles を共有しています。</p>
        </footer>
      </div>
    </main>
  </div>
</div>

<Modal bind:open={modalOpen} title="このプロジェクトを削除しますか？" body={modalBody} footer={modalFooter} />
<Drawer bind:open={drawerOpen} title="通知設定" body={drawerBody} footer={drawerFooter} />
<CommandPalette
  bind:open={commandOpen}
  items={[
    { id: "deploy", label: "デプロイを開始", hint: "production" },
    { id: "logs", label: "ログを開く", hint: "直近 1 時間" },
    { id: "invite", label: "メンバーを招待", hint: "メール" },
    { id: "settings", label: "設定を開く" },
  ]}
  onselect={(item) => (lastCommand = item.label)}
/>
