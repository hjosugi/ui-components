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

const tabs = [...document.querySelectorAll<HTMLElement>(".tabs li")];
const panels = [...document.querySelectorAll<HTMLElement>("[data-panel]")];

for (const tab of tabs) {
  tab.querySelector("a")?.addEventListener("click", (event) => {
    event.preventDefault();
    const id = tab.dataset.tab;
    if (!id) return;
    for (const item of tabs) item.classList.toggle("is-active", item.dataset.tab === id);
    for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
  });
}

const modal = document.querySelector<HTMLElement>("#demo-modal");
document.querySelector<HTMLButtonElement>("#modal-open")?.addEventListener("click", () => modal?.classList.add("is-active"));
for (const close of document.querySelectorAll<HTMLElement>("[data-close-modal]")) {
  close.addEventListener("click", () => modal?.classList.remove("is-active"));
}
