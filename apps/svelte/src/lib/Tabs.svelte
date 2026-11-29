<script lang="ts">
  let {
    items,
    value = $bindable(items[0]?.id ?? ""),
    label = "タブ",
  }: {
    items: { id: string; label: string; content: string }[];
    value?: string;
    label?: string;
  } = $props();

  let buttons: (HTMLButtonElement | undefined)[] = $state([]);
  const uid = Math.random().toString(36).slice(2, 8);

  function onkeydown(event: KeyboardEvent, index: number) {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next < 0) return;
    event.preventDefault();
    const target = items[next];
    if (!target) return;
    value = target.id;
    buttons[next]?.focus();
  }
</script>

<div class="uc-tabs">
  <div class="uc-tablist" role="tablist" aria-label={label}>
    {#each items as item, index (item.id)}
      <button
        bind:this={buttons[index]}
        class="uc-tab"
        type="button"
        role="tab"
        id="{uid}-tab-{item.id}"
        aria-selected={item.id === value}
        aria-controls="{uid}-panel-{item.id}"
        tabindex={item.id === value ? 0 : -1}
        onclick={() => (value = item.id)}
        onkeydown={(event) => onkeydown(event, index)}
      >
        {item.label}
      </button>
    {/each}
  </div>
  {#each items as item (item.id)}
    <div
      class="uc-tabpanel"
      role="tabpanel"
      id="{uid}-panel-{item.id}"
      aria-labelledby="{uid}-tab-{item.id}"
      tabindex="0"
      hidden={item.id !== value}
    >
      {item.content}
    </div>
  {/each}
</div>
