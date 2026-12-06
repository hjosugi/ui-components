import "@shoelace-style/shoelace/dist/components/alert/alert.js";
import "@shoelace-style/shoelace/dist/components/avatar/avatar.js";
import "@shoelace-style/shoelace/dist/components/badge/badge.js";
import "@shoelace-style/shoelace/dist/components/breadcrumb/breadcrumb.js";
import "@shoelace-style/shoelace/dist/components/breadcrumb-item/breadcrumb-item.js";
import "@shoelace-style/shoelace/dist/components/button/button.js";
import "@shoelace-style/shoelace/dist/components/card/card.js";
import "@shoelace-style/shoelace/dist/components/dialog/dialog.js";
import "@shoelace-style/shoelace/dist/components/dropdown/dropdown.js";
import "@shoelace-style/shoelace/dist/components/input/input.js";
import "@shoelace-style/shoelace/dist/components/menu/menu.js";
import "@shoelace-style/shoelace/dist/components/menu-item/menu-item.js";
import "@shoelace-style/shoelace/dist/components/option/option.js";
import "@shoelace-style/shoelace/dist/components/progress-bar/progress-bar.js";
import "@shoelace-style/shoelace/dist/components/range/range.js";
import "@shoelace-style/shoelace/dist/components/select/select.js";
import "@shoelace-style/shoelace/dist/components/switch/switch.js";
import "@shoelace-style/shoelace/dist/components/tab/tab.js";
import "@shoelace-style/shoelace/dist/components/tab-group/tab-group.js";
import "@shoelace-style/shoelace/dist/components/tab-panel/tab-panel.js";
import "@shoelace-style/shoelace/dist/components/textarea/textarea.js";
import "./app.css";
import darkUrl from "@shoelace-style/shoelace/dist/themes/dark.css?url";

const root = document.documentElement;

const darkLink = document.createElement("link");
darkLink.rel = "stylesheet";
darkLink.href = darkUrl;
darkLink.id = "shoelace-dark";
darkLink.disabled = true;
document.head.append(darkLink);

function currentTheme(): "light" | "dark" {
  const saved = localStorage.getItem("uc-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: "light" | "dark") {
  root.dataset.theme = theme;
  darkLink.disabled = theme !== "dark";
  try {
    localStorage.setItem("uc-theme", theme);
  } catch {
    /* storage can be unavailable */
  }
  const button = document.querySelector<HTMLElement>("#theme-toggle");
  if (button) button.textContent = theme === "dark" ? "ライト" : "ダーク";
}

applyTheme(currentTheme());

document.querySelector<HTMLElement>("#theme-toggle")?.addEventListener("click", () => {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

const patternSelect = document.querySelector<HTMLSelectElement>("#pattern-select");
patternSelect?.addEventListener("change", () => {
  if (patternSelect.value) window.location.href = patternSelect.value;
});

const dialog = document.querySelector<HTMLElement & { show: () => void; hide: () => void }>("#demo-dialog");
document.querySelector<HTMLElement>("#dialog-open")?.addEventListener("click", () => dialog?.show());
for (const close of document.querySelectorAll<HTMLElement>("[data-close-dialog]")) {
  close.addEventListener("click", () => dialog?.hide());
}
