import "./app.css";

const root = document.documentElement;

function applyTheme(theme: string) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem("uc-daisyui-theme", theme);
  } catch {
    /* storage can be unavailable */
  }
}

const savedTheme = (() => {
  try {
    return localStorage.getItem("uc-daisyui-theme") ?? localStorage.getItem("uc-theme") ?? "light";
  } catch {
    return "light";
  }
})();
applyTheme(savedTheme);
const themeSelect = document.querySelector<HTMLSelectElement>("#theme-select");
if (themeSelect) themeSelect.value = savedTheme;
themeSelect?.addEventListener("change", () => {
  if (themeSelect.value) applyTheme(themeSelect.value);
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
    for (const item of tabs) item.classList.toggle("tab-active", item === tab);
    for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
  });
}

const modal = document.querySelector<HTMLDialogElement>("#demo-modal");
document.querySelector<HTMLButtonElement>("#modal-open")?.addEventListener("click", () => modal?.showModal());
for (const close of document.querySelectorAll<HTMLElement>("[data-close-modal]")) {
  close.addEventListener("click", () => modal?.close());
}
