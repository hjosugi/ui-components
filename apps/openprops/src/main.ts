import "./app.css";

const root = document.documentElement;

function currentTheme(): "light" | "dark" {
  const saved = localStorage.getItem("uc-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: "light" | "dark") {
  root.dataset.theme = theme;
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
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

const patternSelect = document.querySelector<HTMLSelectElement>("#pattern-select");
patternSelect?.addEventListener("change", () => {
  if (patternSelect.value) window.location.href = patternSelect.value;
});

const tabs = [...document.querySelectorAll<HTMLButtonElement>("[data-tab]")];
const panels = [...document.querySelectorAll<HTMLElement>("[data-panel]")];
for (const tab of tabs) {
  tab.addEventListener("click", () => {
    const id = tab.dataset.tab;
    if (!id) return;
    for (const item of tabs) item.setAttribute("aria-selected", String(item === tab));
    for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
  });
}

const dialog = document.querySelector<HTMLDialogElement>("#demo-dialog");
document.querySelector<HTMLButtonElement>("#dialog-open")?.addEventListener("click", () => dialog?.showModal());
for (const close of document.querySelectorAll<HTMLElement>("[data-close-dialog]")) {
  close.addEventListener("click", () => dialog?.close());
}
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
