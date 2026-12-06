import "./app.css";

function $<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

function $$<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll<T>(selector)];
}

/* theme */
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

/* search */
const filter = $<HTMLInputElement>("#filter");
const groups = $$<HTMLElement>("[data-group]");
const countLabels = $$<HTMLElement>("#search-count, #nav-count, #top-count");
const emptyState = $<HTMLElement>("#empty-state");

function applyFilter() {
  const query = (filter?.value ?? "").trim().toLowerCase();
  let visible = 0;
  for (const group of groups) {
    const items = $$<HTMLElement>("[data-item]", group);
    let count = 0;
    for (const item of items) {
      const match = !query || (item.dataset.item ?? "").toLowerCase().includes(query);
      item.hidden = !match;
      if (match) count += 1;
    }
    group.hidden = count === 0;
    const section = $(`[data-section="${group.dataset.group}"]`);
    if (section) (section as HTMLElement).hidden = count === 0;
    visible += count;
  }
  for (const label of countLabels) label.textContent = String(visible);
  if (emptyState) emptyState.hidden = visible !== 0;
}

filter?.addEventListener("input", applyFilter);
$("#search-clear")?.addEventListener("click", () => {
  if (filter) filter.value = "";
  applyFilter();
});

/* nav toggle */
const navToggle = $<HTMLButtonElement>("#nav-toggle");
const sidenav = $<HTMLElement>("#sidenav");
navToggle?.addEventListener("click", () => {
  const open = sidenav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(open));
});

/* dropdown */
const dropdownToggle = $<HTMLButtonElement>("#dropdown-toggle");
const dropdownMenu = $<HTMLElement>("#dropdown-menu");
const lastAction = $<HTMLElement>("#last-action");

function setDropdown(open: boolean) {
  if (dropdownMenu) dropdownMenu.hidden = !open;
  dropdownToggle?.setAttribute("aria-expanded", String(open));
}

dropdownToggle?.addEventListener("click", () => {
  setDropdown(dropdownMenu?.hidden ?? true);
});
for (const item of $$<HTMLButtonElement>("[data-action]")) {
  item.addEventListener("click", () => {
    if (lastAction) lastAction.textContent = item.dataset.action ?? "";
    setDropdown(false);
  });
}

/* forms */
const nameInput = $<HTMLInputElement>("#vanilla-name");
const notifyInput = $<HTMLInputElement>("#vanilla-notify");
const volumeInput = $<HTMLInputElement>("#vanilla-volume");
const volumeValue = $<HTMLElement>("#volume-value");
const greeting = $<HTMLElement>("#greeting");

function renderGreeting() {
  if (!greeting) return;
  const name = nameInput?.value.trim() || "名無し";
  const notify = notifyInput?.checked ? "オン" : "オフ";
  greeting.textContent = `こんにちは、${name} さん。通知は ${notify} です。`;
}

nameInput?.addEventListener("input", renderGreeting);
notifyInput?.addEventListener("change", renderGreeting);
volumeInput?.addEventListener("input", () => {
  if (volumeValue) volumeValue.textContent = volumeInput.value;
});

/* toast */
const toast = $<HTMLElement>("#toast");
const toastToggle = $<HTMLButtonElement>("#toast-toggle");
const toastClose = $<HTMLButtonElement>("#toast-close");

function setToast(open: boolean) {
  if (toast) toast.hidden = !open;
  if (toastToggle) toastToggle.textContent = open ? "Toast を閉じる" : "Toast を再表示";
}

toastToggle?.addEventListener("click", () => setToast(toast?.hidden ?? true));
toastClose?.addEventListener("click", () => setToast(false));

/* dialogs */
for (const button of $$<HTMLElement>("[data-open-dialog]")) {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.openDialog ?? "") as HTMLDialogElement | null;
    dialog?.showModal();
  });
}
for (const button of $$<HTMLElement>("[data-close-dialog]")) {
  button.addEventListener("click", () => button.closest("dialog")?.close());
}

/* tabs */
const tabs = $$<HTMLButtonElement>("[data-tab]");
const panels = $$<HTMLElement>("[data-panel]");

function selectTab(id: string) {
  for (const tab of tabs) {
    const active = tab.dataset.tab === id;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    if (tab.dataset.tab) selectTab(tab.dataset.tab);
  });
  tab.addEventListener("keydown", (event) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    const target = tabs[next];
    if (!target?.dataset.tab) return;
    selectTab(target.dataset.tab);
    target.focus();
  });
});

/* pagination */
const pageButtons = $$<HTMLButtonElement>("[data-page]");
const pageValue = $<HTMLElement>("#page-value");
let page = 4;

function setPage(value: number) {
  page = Math.max(1, Math.min(12, value));
  if (pageValue) pageValue.textContent = String(page);
  for (const button of pageButtons) {
    if (button.dataset.page === String(page)) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
}

for (const button of pageButtons) {
  button.addEventListener("click", () => {
    const value = button.dataset.page;
    if (value === "prev") setPage(page - 1);
    else if (value === "next") setPage(page + 1);
    else if (value) setPage(Number(value));
  });
}

/* stepper */
const stepperItems = $$<HTMLElement>("#stepper li");
const stepPrev = $<HTMLButtonElement>("#step-prev");
const stepNext = $<HTMLButtonElement>("#step-next");
let step = 1;

function renderStep() {
  stepperItems.forEach((item, index) => {
    item.classList.toggle("uc-stepper__step--done", index < step);
    if (index === step) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
    const marker = $<HTMLElement>(".uc-stepper__marker", item);
    if (marker) marker.textContent = index < step ? "✓" : String(index + 1);
  });
  if (stepPrev) stepPrev.disabled = step === 0;
  if (stepNext) stepNext.disabled = step === stepperItems.length - 1;
}

stepPrev?.addEventListener("click", () => {
  step = Math.max(0, step - 1);
  renderStep();
});
stepNext?.addEventListener("click", () => {
  step = Math.min(stepperItems.length - 1, step + 1);
  renderStep();
});
renderStep();

/* segmented */
const segmentButtons = $$<HTMLButtonElement>("[data-segment]");
for (const button of segmentButtons) {
  button.addEventListener("click", () => {
    for (const other of segmentButtons) other.setAttribute("aria-pressed", String(other === button));
  });
}

/* rating */
const ratingButtons = $$<HTMLButtonElement>("[data-rating]");
const ratingValue = $<HTMLElement>("#rating-value");
const ratingGroup = $<HTMLElement>(".uc-rating");
let rating = 4;

function renderRating() {
  for (const button of ratingButtons) {
    button.setAttribute("aria-pressed", String(Number(button.dataset.rating) <= rating));
  }
  if (ratingValue) ratingValue.textContent = String(rating);
  ratingGroup?.setAttribute("aria-label", `満足度: ${rating} / 5`);
}

for (const button of ratingButtons) {
  button.addEventListener("click", () => {
    rating = Number(button.dataset.rating);
    renderRating();
  });
}
renderRating();

/* sortable table */
const deployTable = $<HTMLTableElement>("#deploy-table");
const deployBody = deployTable?.querySelector("tbody");
const sortHeaders = $$<HTMLTableCellElement>("th[data-key]");
let sortKey = "updated";
let sortDir: "asc" | "desc" = "desc";

function applySort() {
  if (!deployBody) return;
  const rows = [...deployBody.querySelectorAll<HTMLTableRowElement>("tr")];
  rows.sort((a, b) => {
    const left = a.dataset[sortKey] ?? "";
    const right = b.dataset[sortKey] ?? "";
    const result = sortKey === "minutes" ? Number(left) - Number(right) : left.localeCompare(right, "ja");
    return sortDir === "asc" ? result : -result;
  });
  for (const row of rows) deployBody.append(row);
  for (const header of sortHeaders) {
    const active = header.dataset.key === sortKey;
    header.setAttribute("aria-sort", active ? (sortDir === "asc" ? "ascending" : "descending") : "none");
    const icon = $<HTMLElement>(".uc-table__sort-icon", header);
    if (icon) icon.textContent = active ? (sortDir === "asc" ? "↑" : "↓") : "↕";
    const button = $<HTMLButtonElement>("button", header);
    if (button) {
      if (active) button.setAttribute("data-sorted", "true");
      else button.removeAttribute("data-sorted");
    }
  }
}

for (const header of sortHeaders) {
  $<HTMLButtonElement>("button", header)?.addEventListener("click", () => {
    const key = header.dataset.key;
    if (!key) return;
    if (key === sortKey) sortDir = sortDir === "asc" ? "desc" : "asc";
    else {
      sortKey = key;
      sortDir = "asc";
    }
    applySort();
  });
}
applySort();

/* command palette */
const commandDialog = $<HTMLDialogElement>("#command");
const commandInput = $<HTMLInputElement>("#command-input");
const commandItems = $$<HTMLButtonElement>("#command-list [data-label]");
const commandEmpty = $<HTMLElement>("#command-empty");
const lastCommand = $<HTMLElement>("#last-command");
let commandActive = 0;

function visibleCommands(): HTMLButtonElement[] {
  return commandItems.filter((item) => !(item.closest("li") as HTMLElement | null)?.hidden);
}

function renderCommandActive(visible = visibleCommands()) {
  visible.forEach((item, index) => item.setAttribute("aria-selected", String(index === commandActive)));
}

function filterCommands() {
  const query = (commandInput?.value ?? "").trim().toLowerCase();
  for (const item of commandItems) {
    const row = item.closest("li") as HTMLElement | null;
    if (!row) continue;
    row.hidden = query.length > 0 && !(item.dataset.label ?? "").toLowerCase().includes(query);
  }
  const visible = visibleCommands();
  if (commandEmpty) commandEmpty.hidden = visible.length > 0;
  if (commandActive >= visible.length) commandActive = 0;
  renderCommandActive(visible);
}

function openCommand() {
  if (!commandDialog) return;
  if (commandInput) commandInput.value = "";
  filterCommands();
  commandDialog.showModal();
  window.setTimeout(() => commandInput?.focus(), 0);
}

function chooseCommand(item: HTMLButtonElement) {
  if (lastCommand) lastCommand.textContent = item.dataset.label ?? "";
  commandDialog?.close();
}

commandInput?.addEventListener("input", filterCommands);
commandDialog?.addEventListener("keydown", (event) => {
  const visible = visibleCommands();
  if (event.key === "ArrowDown") {
    event.preventDefault();
    commandActive = visible.length === 0 ? 0 : (commandActive + 1) % visible.length;
    renderCommandActive(visible);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    commandActive = visible.length === 0 ? 0 : (commandActive - 1 + visible.length) % visible.length;
    renderCommandActive(visible);
  } else if (event.key === "Enter") {
    const item = visible[commandActive];
    if (item) {
      event.preventDefault();
      chooseCommand(item);
    }
  }
});
for (const item of commandItems) {
  item.addEventListener("mouseenter", () => {
    const visible = visibleCommands();
    commandActive = visible.indexOf(item);
    renderCommandActive(visible);
  });
  item.addEventListener("click", () => chooseCommand(item));
}
$("#command-open")?.addEventListener("click", openCommand);
window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openCommand();
  }
});
