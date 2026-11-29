<script lang="ts">
  let {
    label,
    items,
    onselect,
  }: {
    label: string;
    items: { id: string; label: string }[];
    onselect?: (label: string) => void;
  } = $props();

  let open = $state(false);
  let root = $state<HTMLDivElement>();

  $effect(() => {
    if (!open) return;
    function away(event: MouseEvent) {
      if (root && !root.contains(event.target as Node)) open = false;
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") open = false;
    }
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", key);
    };
  });

  function choose(item: { id: string; label: string }) {
    open = false;
    onselect?.(item.label);
  }
</script>

<div class="uc-dropdown" bind:this={root}>
  <button class="uc-btn uc-btn--secondary" type="button" aria-haspopup="menu" aria-expanded={open} onclick={() => (open = !open)}>
    {label} ▾
  </button>
  {#if open}
    <ul class="uc-menu" role="menu">
      {#each items as item (item.id)}
        <li role="none">
          <button class="uc-menu__item" type="button" role="menuitem" onclick={() => choose(item)}>{item.label}</button>
        </li>
      {/each}
    </ul>
  {/if}
</div>
