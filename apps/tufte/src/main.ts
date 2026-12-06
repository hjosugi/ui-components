import "./app.css";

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
