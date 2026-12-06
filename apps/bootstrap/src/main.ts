import "bootstrap/dist/css/bootstrap.min.css";
import { Toast } from "bootstrap";
import "./app.css";

const root = document.documentElement;

function currentTheme(): "light" | "dark" {
  const saved = localStorage.getItem("uc-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: "light" | "dark") {
  root.dataset.bsTheme = theme;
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
  applyTheme(root.dataset.bsTheme === "dark" ? "light" : "dark");
});

const patternSelect = document.querySelector<HTMLSelectElement>("#pattern-select");
patternSelect?.addEventListener("change", () => {
  if (patternSelect.value) window.location.href = patternSelect.value;
});

const nameInput = document.querySelector<HTMLInputElement>("#demo-name");
const greeting = document.querySelector<HTMLElement>("#demo-greeting");
nameInput?.addEventListener("input", () => {
  if (greeting) greeting.textContent = nameInput.value.trim() || "名無し";
});

const toastElement = document.querySelector<HTMLElement>("#demo-toast");
document.querySelector<HTMLButtonElement>("#toast-button")?.addEventListener("click", () => {
  if (toastElement) new Toast(toastElement).show();
});
