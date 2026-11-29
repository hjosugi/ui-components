<script lang="ts">
  let {
    open = $bindable(false),
    items,
    onselect,
    placeholder = "コマンドを検索",
  }: {
    open?: boolean;
    items: { id: string; label: string; hint?: string }[];
    onselect?: (item: { id: string; label: string; hint?: string }) => void;
    placeholder?: string;
  } = $props();

  let query = $state("");
  let active = $state(0);
  let dialog = $state<HTMLDialogElement>();
  let input = $state<HTMLInputElement>();

  const filtered = $derived(
    query.trim()
      ? items.filter((item) => `${item.label} ${item.hint ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()))
      : items,
  );

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) {
      query = "";
      active = 0;
      dialog.showModal();
      window.setTimeout(() => input?.focus(), 0);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  });

  function choose(item: { id: string; label: string; hint?: string }) {
    onselect?.(item);
    open = false;
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      active = filtered.length === 0 ? 0 : (active + 1) % filtered.length;
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      active = filtered.length === 0 ? 0 : (active - 1 + filtered.length) % filtered.length;
    } else if (event.key === "Enter") {
      const item = filtered[active];
      if (item) {
        event.preventDefault();
        choose(item);
      }
    }
  }
</script>

<dialog bind:this={dialog} class="uc-command" aria-label="コマンドパレット" onclose={() => (open = false)} {onkeydown}>
  <div class="uc-command__search">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.6-3.6"></path></svg>
    <input
      bind:this={input}
      bind:value={query}
      class="uc-command__input"
      type="text"
      {placeholder}
      aria-label="コマンドを検索"
      oninput={() => (active = 0)}
    />
  </div>
  {#if filtered.length === 0}
    <p class="uc-command__empty">一致するコマンドがありません。</p>
  {:else}
    <ul class="uc-command__list" role="listbox" aria-label="コマンド">
      {#each filtered as item, index (item.id)}
        <li role="presentation">
          <button
            class="uc-command__item"
            type="button"
            role="option"
            aria-selected={index === active}
            onmouseenter={() => (active = index)}
            onclick={() => choose(item)}
          >
            <span>{item.label}</span>
            {#if item.hint}<span class="uc-command__hint">{item.hint}</span>{/if}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
  <div class="uc-command__footer">
    <span>↑↓ 移動</span>
    <span>Enter 実行</span>
    <span>Esc 閉じる</span>
  </div>
</dialog>
