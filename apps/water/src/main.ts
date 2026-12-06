import "water.css/out/light.min.css";
import "./app.css";
import darkUrl from "water.css/out/dark.min.css?url";

const root = document.documentElement;

const darkLink = document.createElement("link");
darkLink.rel = "stylesheet";
darkLink.href = darkUrl;
darkLink.id = "water-dark";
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

const dialog = document.querySelector<HTMLDialogElement>("#demo-dialog");
document.querySelector<HTMLButtonElement>("#dialog-open")?.addEventListener("click", () => dialog?.showModal());
for (const close of document.querySelectorAll<HTMLElement>("[data-close-dialog]")) {
  close.addEventListener("click", () => dialog?.close());
}
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
