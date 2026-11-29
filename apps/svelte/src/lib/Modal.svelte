<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    open = $bindable(false),
    title,
    body,
    footer,
  }: {
    open?: boolean;
    title: string;
    body?: Snippet;
    footer?: Snippet;
  } = $props();

  let dialog = $state<HTMLDialogElement>();
  const titleId = `uc-modal-${Math.random().toString(36).slice(2, 8)}`;

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  });
</script>

<dialog bind:this={dialog} class="uc-modal" aria-labelledby={titleId} onclose={() => (open = false)}>
  <div class="uc-modal__header">
    <h2 class="uc-modal__title" id={titleId}>{title}</h2>
    <button class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" type="button" aria-label="閉じる" onclick={() => (open = false)}>×</button>
  </div>
  <div class="uc-modal__body">
    {@render body?.()}
  </div>
  {#if footer}
    <div class="uc-modal__footer">
      {@render footer()}
    </div>
  {/if}
</dialog>
