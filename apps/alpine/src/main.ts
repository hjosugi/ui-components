import Alpine from "alpinejs";
import "./app.css";

type Theme = "light" | "dark";
type SortKey = "env" | "status" | "minutes" | "updated";

interface Group {
  id: string;
  label: string;
  items: string[];
}

interface CommandItem {
  id: string;
  label: string;
  hint?: string;
}

const groups: Group[] = [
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
  { label: "Solid", href: "../solid/" },
  { label: "Lit", href: "../lit/" },
  { label: "Preact", href: "../preact/" },
  { label: "Alpine", href: "./", current: true },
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

const deployments = [
  { id: "1", env: "production", status: "成功", minutes: 134, updated: "11-29 14:20" },
  { id: "2", env: "staging", status: "成功", minutes: 108, updated: "11-29 12:05" },
  { id: "3", env: "preview", status: "実行中", minutes: 0, updated: "11-29 15:40" },
  { id: "4", env: "nightly", status: "失敗", minutes: 52, updated: "11-29 03:10" },
];

const tabItems = [
  { id: "preview", label: "プレビュー", content: "Alpine の x-data で切り替わるタブです。" },
  { id: "code", label: "コード", content: "HTML に x-show と @click を書くだけで動きます。" },
  { id: "notes", label: "補足", content: "ビルド不要のまま、共通 CSS を使えます。" },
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

Alpine.data("catalog", () => ({
  theme: initialTheme() as Theme,
  query: "",
  navOpen: false,
  name: "",
  plan: "team",
  notify: true,
  volume: 60,
  toastOpen: true,
  dropdownOpen: false,
  lastAction: "なし",
  tabValue: "preview",
  page: 4,
  step: 1,
  segment: "comfortable",
  rating: 4,
  emailNotify: true,
  lastCommand: "なし",
  commandQuery: "",
  commandActive: 0,
  sortKey: "updated" as SortKey,
  sortDir: "desc" as "asc" | "desc",
  groups,
  patterns,
  sortColumns,
  tabItems,
  commands,

  init() {
    this.applyTheme();
    window.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const dialog = document.querySelector<HTMLDialogElement>("dialog.uc-command");
        if (dialog) this.openCommand(dialog);
      }
    });
  },

  applyTheme() {
    document.documentElement.dataset.theme = this.theme;
    try {
      localStorage.setItem("uc-theme", this.theme);
    } catch {
      /* storage can be unavailable */
    }
  },

  toggleTheme() {
    this.theme = this.theme === "dark" ? "light" : "dark";
    this.applyTheme();
  },

  get filteredGroups(): Group[] {
    const value = this.query.trim().toLowerCase();
    return this.groups
      .map((group) => ({ ...group, items: group.items.filter((item) => item.toLowerCase().includes(value)) }))
      .filter((group) => group.items.length > 0);
  },

  get total(): number {
    return this.filteredGroups.reduce((count, group) => count + group.items.length, 0);
  },

  get filteredCommands(): CommandItem[] {
    const value = this.commandQuery.trim().toLowerCase();
    if (!value) return this.commands;
    return this.commands.filter((item) => [item.label, item.hint].filter(Boolean).join(" ").toLowerCase().includes(value));
  },

  get sortedDeployments() {
    return [...deployments].sort((a, b) => {
      const left = a[this.sortKey];
      const right = b[this.sortKey];
      const result = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right), "ja");
      return this.sortDir === "asc" ? result : -result;
    });
  },

  showGroup(id: string) {
    return this.filteredGroups.some((group) => group.id === id);
  },

  sortBy(key: SortKey) {
    if (key === this.sortKey) this.sortDir = this.sortDir === "asc" ? "desc" : "asc";
    else {
      this.sortKey = key;
      this.sortDir = "asc";
    }
  },

  openCommand(dialog: HTMLDialogElement) {
    this.commandQuery = "";
    this.commandActive = 0;
    dialog.showModal();
    window.setTimeout(() => dialog.querySelector<HTMLInputElement>(".uc-command__input")?.focus(), 0);
  },

  onCommandKey(event: KeyboardEvent, dialog: HTMLDialogElement) {
    const items = this.filteredCommands;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      this.commandActive = items.length === 0 ? 0 : (this.commandActive + 1) % items.length;
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      this.commandActive = items.length === 0 ? 0 : (this.commandActive - 1 + items.length) % items.length;
    } else if (event.key === "Enter") {
      const item = items[this.commandActive];
      if (item) {
        event.preventDefault();
        this.lastCommand = item.label;
        dialog.close();
      }
    }
  },

  chooseCommand(item: CommandItem, dialog: HTMLDialogElement) {
    this.lastCommand = item.label;
    dialog.close();
  },
}));

Alpine.start();
