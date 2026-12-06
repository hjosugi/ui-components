import "./app.css";
import "virtual:uno.css";

const root = document.documentElement;

function currentTheme(): "light" | "dark" {
  const saved = localStorage.getItem("uc-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: "light" | "dark") {
  root.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem("uc-theme", theme);
  } catch {
    /* storage can be unavailable */
  }
  const button = document.querySelector<HTMLButtonElement>("#theme-toggle");
  if (button) button.textContent = theme === "dark" ? "ライト" : "ダーク";
}

applyTheme(currentTheme());

document.querySelector<HTMLButtonElement>("#theme-toggle")?.addEventListener("click", () => {
  applyTheme(root.classList.contains("dark") ? "light" : "dark");
});

const patternSelect = document.querySelector<HTMLSelectElement>("#pattern-select");
patternSelect?.addEventListener("change", () => {
  if (patternSelect.value) window.location.href = patternSelect.value;
});

const tabs = [...document.querySelectorAll<HTMLButtonElement>("[data-tab]")];
const panels = [...document.querySelectorAll<HTMLElement>("[data-panel]")];

function selectTab(id: string) {
  for (const tab of tabs) {
    const active = tab.dataset.tab === id;
    tab.setAttribute("aria-selected", String(active));
    tab.classList.toggle("border-indigo-600", active);
    tab.classList.toggle("text-indigo-600", active);
    tab.classList.toggle("dark:border-indigo-400", active);
    tab.classList.toggle("dark:text-indigo-400", active);
    tab.classList.toggle("border-transparent", !active);
  }
  for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
}

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    if (tab.dataset.tab) selectTab(tab.dataset.tab);
  });
}

const dialog = document.querySelector<HTMLDialogElement>("#demo-modal");
document.querySelector<HTMLButtonElement>("#modal-open")?.addEventListener("click", () => dialog?.showModal());
for (const close of document.querySelectorAll<HTMLButtonElement>("[data-close-modal]")) {
  close.addEventListener("click", () => dialog?.close());
}
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
