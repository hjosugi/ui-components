import "./designs.css";

interface DesignStyle {
  id: string;
  name: string;
  en: string;
  description: string;
  tags: string[];
}

const styles: DesignStyle[] = [
  { id: "flat", name: "フラット", en: "Flat Design", description: "影や角丸を抑え、面と色で情報を整理する。", tags: ["ミニマル", "フラット"] },
  { id: "material", name: "マテリアル", en: "Material Design", description: "標高（elevation）と丸み、紫のアクセント。", tags: ["Google", "モバイル"] },
  { id: "fluent", name: "フルーエント", en: "Fluent Design", description: "薄い透けと柔らかい影、青のアクセント。", tags: ["Microsoft", "デスクトップ"] },
  { id: "neumorphism", name: "ニューモーフィズム", en: "Neumorphism", description: "背景と同じ色の面を、二重の影で浮き上がらせる。", tags: ["ソフト", "立体"] },
  { id: "glass", name: "グラス", en: "Glassmorphism", description: "半透明の面とぼかし。背景の色を透かす。", tags: ["半透明", "ぼかし"] },
  { id: "brutalism", name: "ブルータリズム", en: "Brutalist Web", description: "太い枠線と原色、ずらした影。装飾を隠さない。", tags: ["原色", "強い"] },
  { id: "swiss", name: "スイス", en: "Swiss / International", description: "Helvetica と赤、左揃えの強いグリッド。", tags: ["タイポグラフィ", "グリッド"] },
  { id: "editorial", name: "エディトリアル", en: "Editorial / Serif", description: "紙と活字の質感。セリフと余白で読ませる。", tags: ["セリフ", "紙"] },
  { id: "retro", name: "レトロ", en: "Retro 70s", description: "クリーム色とオレンジ、丸みと太い線。", tags: ["レトロ", "暖色"] },
  { id: "terminal", name: "ターミナル", en: "Terminal / Mono", description: "暗い背景に等幅と緑。開発者向けの落ち着き。", tags: ["ダーク", "等幅"] },
  { id: "clay", name: "クレイ", en: "Claymorphism", description: "粘土のような柔らかい立体。大きな角丸と内側の光。", tags: ["3D", "パステル"] },
  { id: "neo-brutalism", name: "ネオ・ブルータリズム", en: "Neo-brutalism", description: "太い黒線とパステル、ずらした影。ブルータリズムの軽量版。", tags: ["パステル", "強い"] },
  { id: "bento", name: "ベントー", en: "Bento", description: "角丸のタイルを並べる。余白とまとまりを重視。", tags: ["タイル", "整理"] },
  { id: "monochrome", name: "モノクローム", en: "Monochrome", description: "色を使わず、明度と線だけで階層を作る。", tags: ["グレー", "印刷"] },
  { id: "blueprint", name: "ブループリント", en: "Blueprint", description: "図面のような濃紺と白線。等幅と方眼で技術的に。", tags: ["図面", "等幅"] },
  { id: "aurora", name: "オーロラ", en: "Aurora", description: "暗い背景に淡い光のグラデーション。柔らかい面。", tags: ["グラデーション", "暗色"] },
  { id: "pastel", name: "パステル", en: "Pastel", description: "淡い色を重ね、丸みと余白で優しく見せる。", tags: ["淡色", "丸み"] },
  { id: "newspaper", name: "ニュースペーパー", en: "Newspaper", description: "紙面のような罫線とセリフ。詰まった情報を整然と。", tags: ["紙面", "セリフ"] },
  { id: "cyberpunk", name: "サイバーパンク", en: "Cyberpunk", description: "暗い背景にマゼンタとシアン。角を立てた未来的な面。", tags: ["ネオン", "暗色"] },
  { id: "botanical", name: "ボタニカル", en: "Botanical", description: "セージグリーンと生成り。有機的な丸みと余白。", tags: ["自然", "穏やか"] },
  { id: "vaporwave", name: "ヴェイパーウェイブ", en: "Vaporwave", description: "ピンクとシアンのネオン、格子と霞。80〜90年代の未来感。", tags: ["ネオン", "レトロフューチャー"] },
  { id: "dark-academia", name: "ダークアカデミア", en: "Dark Academia", description: "深い茶と緑、セリフと革の質感。古い図書館のような落ち着き。", tags: ["セリフ", "暗色"] },
  { id: "swiss-punk", name: "スイス・パンク", en: "Swiss Punk", description: "スイスのグリッドに、パンクの原色と斜めの要素をぶつける。", tags: ["グリッド", "原色"] },
];

const patterns = [
  { label: "Vite + React", href: "../vite/" },
  { label: "Astro + MDX", href: "../astro/" },
  { label: "MkDocs", href: "../mkdocs/" },
  { label: "Svelte 5", href: "../svelte/" },
  { label: "Vue 3", href: "../vue/" },
  { label: "SolidJS", href: "../solid/" },
  { label: "Lit", href: "../lit/" },
  { label: "Preact", href: "../preact/" },
  { label: "Alpine.js", href: "../alpine/" },
  { label: "Vanilla", href: "../vanilla/" },
  { label: "Design Styles", href: "./", current: true },
  { label: "Bootstrap", href: "../bootstrap/" },
  { label: "Tailwind CSS", href: "../tailwind/" },
  { label: "Bulma", href: "../bulma/" },
  { label: "Pico.css", href: "../pico/" },
  { label: "DaisyUI", href: "../daisyui/" },
  { label: "Open Props", href: "../openprops/" },
  { label: "Water.css", href: "../water/" },
  { label: "Shoelace", href: "../shoelace/" },
  { label: "UnoCSS", href: "../unocss/" },
  { label: "MVP.css", href: "../mvp/" },
  { label: "Tufte CSS", href: "../tufte/" },
];

function preview(id: string): string {
  const uid = `design-${id}`;
  const stars = [1, 2, 3, 4, 5]
    .map(
      (value) =>
        `<button class="uc-rating__star" type="button" aria-pressed="${value <= 4}" aria-label="${value} / 5">★</button>`,
    )
    .join("");

  return `
    <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4)">
      <div class="uc-row">
        <button class="uc-btn" type="button">保存する</button>
        <button class="uc-btn uc-btn--secondary" type="button">下書き</button>
        <button class="uc-btn uc-btn--ghost" type="button">取消</button>
        <button class="uc-btn uc-btn--danger" type="button">削除</button>
      </div>
      <div class="uc-row">
        <span class="uc-badge uc-badge--accent">新着</span>
        <span class="uc-badge uc-badge--success"><span class="uc-badge__dot" aria-hidden="true"></span>稼働中</span>
        <span class="uc-badge uc-badge--warning">保留</span>
        <span class="uc-chip">chip</span>
        <kbd class="uc-kbd">Ctrl</kbd>
      </div>
      <div class="uc-grid" style="--uc-grid-min: 14rem">
        <div class="uc-field">
          <label class="uc-label" for="${uid}-name">表示名</label>
          <input class="uc-input" id="${uid}-name" placeholder="例: hiro" />
        </div>
        <article class="uc-card uc-card--raised">
          <div class="uc-card__header">
            <div>
              <h4 class="uc-card__title">カードの見出し</h4>
              <p class="uc-card__subtitle">補足テキスト</p>
            </div>
            <span class="uc-badge uc-badge--accent">Sample</span>
          </div>
          <div class="uc-card__body">この見本はスタイルの違いを見るためのサンプルです。</div>
          <div class="uc-card__footer">
            <button class="uc-btn uc-btn--ghost uc-btn--sm" type="button">キャンセル</button>
            <button class="uc-btn uc-btn--sm" type="button">保存</button>
          </div>
        </article>
      </div>
      <div class="uc-alert uc-alert--info" role="status">
        <span class="uc-alert__icon" aria-hidden="true">i</span>
        <div class="uc-alert__body">
          <h4 class="uc-alert__title">お知らせ</h4>
          <p>色・角丸・影・書体がどう変わるかを確認できます。</p>
        </div>
      </div>
      <div class="uc-row">
        <div class="uc-rating" role="group" aria-label="満足度: 4 / 5">
          ${stars}
          <span class="uc-rating__value">4/5</span>
        </div>
        <div class="uc-segmented" role="group" aria-label="表示密度">
          <button class="uc-segmented__option" type="button" aria-pressed="true">標準</button>
          <button class="uc-segmented__option" type="button" aria-pressed="false">密</button>
          <button class="uc-segmented__option" type="button" aria-pressed="false">広</button>
        </div>
      </div>
    </div>
  `;
}

const app = document.getElementById("app");
if (!app) throw new Error("#app not found");

app.innerHTML = `
  <a class="uc-skip-link" href="#main">本文へ</a>
  <header class="gallery-header">
    <div class="gallery-header__inner">
      <a class="brand" href="../">
        <span class="brand__mark" aria-hidden="true">uc</span>
        <span>
          ui-components
          <span class="brand__sub">Design Styles</span>
        </span>
      </a>
      <label class="uc-visually-hidden" for="pattern-select">パターンを切り替える</label>
      <select id="pattern-select" class="uc-select pattern-select">
        <option value="">パターンを選ぶ</option>
        ${patterns
          .map(
            (pattern) =>
              `<option value="${pattern.href}"${pattern.current ? " selected" : ""}>${pattern.label}</option>`,
          )
          .join("")}
      </select>
      <button id="theme-toggle" class="uc-icon-btn uc-icon-btn--ghost" type="button" aria-label="テーマを切り替える">
        <svg class="when-light" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path>
        </svg>
        <svg class="when-dark" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path>
        </svg>
      </button>
    </div>
  </header>

  <main id="main" class="gallery">
    <section class="gallery-hero" aria-labelledby="gallery-title">
      <p class="uc-eyebrow">Design Styles</p>
      <h1 id="gallery-title">同じ部品を、23 のデザインスタイルで。</h1>
      <p>
        配色・角丸・影・書体だけを変えて、同じ部品がどう見えるかを並べています。見本の数値や文言はサンプルです。
        各カードの「大きく見る」で、1 つのスタイルを拡大できます。
      </p>
      <div class="uc-row">
        <span class="uc-badge uc-badge--success">見本データ</span>
        <span class="uc-badge">トークン差し替え</span>
        <span class="uc-badge">23 styles</span>
      </div>
    </section>

    <div class="gallery-toolbar">
      <label class="uc-visually-hidden" for="filter">スタイルを絞り込む</label>
      <input id="filter" class="uc-input" type="search" placeholder="スタイル名・特徴で絞り込む" />
      <span class="uc-small uc-muted" id="count"></span>
    </div>

    <div class="gallery-grid" id="grid">
      ${styles
        .map(
          (style) => `
        <article class="style-card" data-search="${[style.name, style.en, style.description, ...style.tags].join(" ")}">
          <div class="style-card__head">
            <div>
              <p class="uc-eyebrow">${style.en}</p>
              <h2 class="style-card__title">${style.name}</h2>
              <p class="style-card__desc">${style.description}</p>
              <p class="style-card__tags">${style.tags.map((tag) => `#${tag}`).join(" ")}</p>
            </div>
            <button class="uc-btn uc-btn--secondary uc-btn--sm" type="button" data-open-style="${style.id}">大きく見る</button>
          </div>
          <div class="style-preview style--${style.id}">
            ${preview(style.id)}
          </div>
        </article>
      `,
        )
        .join("")}
    </div>

    <div class="uc-empty" id="empty" hidden>
      <span class="uc-empty__icon" aria-hidden="true">?</span>
      <h3 class="uc-empty__title">該当するスタイルがありません</h3>
      <p class="uc-empty__text">別のキーワードで絞り込むか、検索をクリアしてください。</p>
    </div>
  </main>

  <footer class="gallery-footer">
    <div class="gallery-footer__inner">
      <p>© 2026 ui-components ・ 見本データ</p>
      <nav aria-label="他のパターン">
        <a href="../">トップ</a>
        <a href="../vite/">React カタログ</a>
        <a href="../astro/docs/">ドキュメント</a>
        <a href="https://github.com/hjosugi/ui-components">GitHub</a>
      </nav>
    </div>
  </footer>

  <dialog class="style-dialog" id="style-dialog" aria-labelledby="style-dialog-title">
    <div class="style-dialog__head">
      <h2 class="style-dialog__title" id="style-dialog-title">スタイル</h2>
      <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" id="style-dialog-close" type="button" aria-label="閉じる">×</button>
    </div>
    <div class="style-dialog__body" id="style-dialog-body"></div>
  </dialog>
`;

const $ = <T extends Element>(selector: string) => document.querySelector<T>(selector);
const $$ = <T extends Element>(selector: string) => [...document.querySelectorAll<T>(selector)];

const themeButton = $<HTMLButtonElement>("#theme-toggle");
const root = document.documentElement;

function currentTheme(): "light" | "dark" {
  const saved = root.dataset.theme;
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function syncThemeButton() {
  themeButton?.setAttribute("aria-pressed", String(currentTheme() === "dark"));
}

themeButton?.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("uc-theme", next);
  } catch {
    /* storage can be unavailable */
  }
  syncThemeButton();
});
syncThemeButton();

const patternSelect = $<HTMLSelectElement>("#pattern-select");
patternSelect?.addEventListener("change", () => {
  if (patternSelect.value) window.location.href = patternSelect.value;
});

const cards = $$<HTMLElement>(".style-card");
const filter = $<HTMLInputElement>("#filter");
const count = $<HTMLElement>("#count");
const empty = $<HTMLElement>("#empty");

function applyFilter() {
  const query = (filter?.value ?? "").trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const match = !query || (card.dataset.search ?? "").toLowerCase().includes(query);
    card.hidden = !match;
    if (match) visible += 1;
  }
  if (count) count.textContent = `${visible} / ${cards.length} styles`;
  if (empty) empty.hidden = visible !== 0;
}

filter?.addEventListener("input", applyFilter);
applyFilter();

const dialog = $<HTMLDialogElement>("#style-dialog");
const dialogTitle = $<HTMLElement>("#style-dialog-title");
const dialogBody = $<HTMLElement>("#style-dialog-body");

for (const button of $$<HTMLButtonElement>("[data-open-style]")) {
  button.addEventListener("click", () => {
    const id = button.dataset.openStyle ?? "";
    const style = styles.find((item) => item.id === id);
    if (!style || !dialog || !dialogBody) return;
    if (dialogTitle) dialogTitle.textContent = `${style.name} / ${style.en}`;
    dialogBody.innerHTML = `<div class="style-preview style--${style.id}">${preview(style.id)}</div>`;
    dialog.showModal();
  });
}

$("#style-dialog-close")?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
