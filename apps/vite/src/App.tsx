import { useEffect, useMemo, useState } from "react";
import { Badge, Button, EmptyState, Icon, IconButton } from "@ui/react";
import { demos, groupLabels, groupOrder } from "./demos";
import type { Demo } from "./demos";

type CodeTab = "react" | "html";

const patternLinks = [
  { label: "React", href: "./", current: true },
  { label: "Astro", href: "../astro/" },
  { label: "MkDocs", href: "../mkdocs/" },
  { label: "Svelte", href: "../svelte/" },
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

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("uc-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("uc-theme", theme);
    } catch {
      /* storage can be unavailable in private mode */
    }
  }, [theme]);

  return { theme, toggle: () => setTheme((value) => (value === "dark" ? "light" : "dark")) };
}

function CodeBlock({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard may be blocked */
    }
  }

  return (
    <div className="codeblock">
      <div className="codeblock__bar">
        <span className="uc-small uc-muted">{label}</span>
        <Button size="sm" variant="ghost" onClick={copy}>
          {copied ? "コピー済み" : "コピー"}
        </Button>
      </div>
      <pre className="uc-code codeblock__pre" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function DemoCard({ demo }: { demo: Demo }) {
  const [tab, setTab] = useState<CodeTab>("react");

  return (
    <article className="demo" id={demo.id}>
      <div className="demo__head">
        <div>
          <h3 className="demo__title">{demo.title}</h3>
          <p className="demo__desc">{demo.description}</p>
        </div>
        <a className="demo__anchor" href={`#${demo.id}`} aria-label={`${demo.title} へのリンク`}>
          #
        </a>
      </div>
      <div className="demo__preview">
        <demo.Component />
      </div>
      <div className="demo__code">
        <div className="demo__tabs" role="tablist" aria-label={`${demo.title} のコード例`}>
          <button
            type="button"
            role="tab"
            className="demo__tab"
            aria-selected={tab === "react"}
            onClick={() => setTab("react")}
          >
            React
          </button>
          <button
            type="button"
            role="tab"
            className="demo__tab"
            aria-selected={tab === "html"}
            onClick={() => setTab("html")}
          >
            HTML / CSS
          </button>
        </div>
        <CodeBlock code={tab === "react" ? demo.code : demo.html} label={tab === "react" ? "React" : "HTML"} />
      </div>
    </article>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [query, setQuery] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string>(groupOrder[0] ?? "actions");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const first = visible[0];
        if (first) setActiveGroup(first.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const group of groupOrder) {
      const element = document.getElementById(group);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 200);
    return () => window.clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return demos;
    return demos.filter((demo) =>
      [demo.title, demo.description, demo.id, groupLabels[demo.group]].join(" ").toLowerCase().includes(value),
    );
  }, [query]);

  return (
    <div className="app">
      <a className="uc-skip-link" href="#main">
        本文へ
      </a>

      <aside className="sidebar">
        <div className="sidebar__inner">
          <a className="brand" href="#top">
            <span className="brand__mark" aria-hidden="true">
              uc
            </span>
            <span>
              ui-components
              <span className="brand__sub">Vite + React</span>
            </span>
          </a>

          <div className="search">
            <label className="uc-visually-hidden" htmlFor="filter">
              部品を絞り込む
            </label>
            <span className="search__icon" aria-hidden="true">
              <Icon name="search" size={16} />
            </span>
            <input
              id="filter"
              className="uc-input search__input"
              type="search"
              placeholder="部品を絞り込む"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span className="search__count uc-small uc-muted">{filtered.length}</span>
          </div>

          <button
            type="button"
            className="sidebar__toggle"
            aria-expanded={navOpen}
            aria-controls="sidenav"
            onClick={() => setNavOpen((value) => !value)}
          >
            <Icon name="menu" size={16} />
            部品一覧
            <span className="sidebar__toggle-count">{filtered.length}</span>
          </button>

          <nav id="sidenav" className={`sidenav ${navOpen ? "is-open" : ""}`} aria-label="部品一覧">
            {groupOrder.map((group) => {
              const items = filtered.filter((demo) => demo.group === group);
              if (items.length === 0) return null;
              return (
                <div className="sidenav__group" key={group}>
                  <p className="sidenav__title">{groupLabels[group]}</p>
                  <ul>
                    {items.map((demo) => (
                      <li key={demo.id}>
                        <a
                          className="sidenav__link"
                          href={`#${demo.id}`}
                          data-active={activeGroup === group || undefined}
                          onClick={() => setNavOpen(false)}
                        >
                          {demo.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>

          <div className="sidebar__foot">
            <p className="uc-small uc-muted">同じ CSS を 22 の構成で。</p>
            <label className="uc-visually-hidden" htmlFor="pattern-select">
              パターンを切り替える
            </label>
            <select
              id="pattern-select"
              className="uc-select"
              defaultValue="./"
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value) window.location.href = value;
              }}
            >
              {patternLinks.map((link) => (
                <option key={link.label} value={link.href}>
                  {link.label}
                </option>
              ))}
            </select>
            <a className="uc-small" href="https://github.com/hjosugi/ui-components">
              GitHub リポジトリ
            </a>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar__inner">
            <div className="uc-row">
              <Badge tone="accent">Vite + React</Badge>
              <span className="uc-small uc-muted">{demos.length} components</span>
            </div>
            <div className="uc-row">
              <IconButton
                label={theme === "dark" ? "ライトテーマに切り替える" : "ダークテーマに切り替える"}
                ghost
                icon={<Icon name={theme === "dark" ? "sun" : "moon"} size={18} />}
                onClick={toggle}
              />
            </div>
          </div>
        </header>

        <main id="main" className="content">
          <div className="content__inner" id="top">
            <header className="hero">
              <p className="uc-eyebrow">パターン 1 ・ Vite + React</p>
              <h1>UI Components</h1>
              <p className="hero__lead">
                React とプレーンな CSS だけで作った部品カタログです。各例はそのまま React に貼り付けられ、HTML
                タブには同じ見た目を静的ページで再現するマークアップを載せています。
              </p>
              <div className="uc-row">
                <Badge tone="success">アクセシブル</Badge>
                <Badge>CSS 変数</Badge>
                <Badge>ダークモード</Badge>
                <Badge>依存は React のみ</Badge>
              </div>
            </header>

            {groupOrder.map((group) => {
              const items = filtered.filter((demo) => demo.group === group);
              if (items.length === 0) return null;
              return (
                <section className="group" id={group} key={group} aria-labelledby={`${group}-title`}>
                  <div className="group__head">
                    <h2 id={`${group}-title`}>{groupLabels[group]}</h2>
                    <span className="uc-small uc-muted">{items.length} 部品</span>
                  </div>
                  <div className="demos">
                    {items.map((demo) => (
                      <DemoCard key={demo.id} demo={demo} />
                    ))}
                  </div>
                </section>
              );
            })}

            {filtered.length === 0 ? (
              <EmptyState
                title="該当する部品がありません"
                text="別のキーワードで絞り込むか、検索をクリアしてください。"
                actions={
                  <Button variant="secondary" onClick={() => setQuery("")}>
                    検索をクリア
                  </Button>
                }
              />
            ) : null}

            <footer className="content__foot uc-small uc-muted">
              <p>
                デザイントークンは <code>packages/styles/src/tokens.css</code> にあります。テーマは
                <code>data-theme</code> 属性で切り替えます。
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
