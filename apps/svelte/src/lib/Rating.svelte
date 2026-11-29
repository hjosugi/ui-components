<script lang="ts">
  let { value = $bindable(0), max = 5 }: { value?: number; max?: number } = $props();
</script>

<div class="uc-rating" role="group" aria-label="評価: {value} / {max}">
  {#each Array(max) as _, index (index)}
    <button
      class="uc-rating__star"
      type="button"
      aria-label="{index + 1} / {max}"
      aria-pressed={index + 1 <= value}
      onclick={() => (value = index + 1)}
    >
      ★
    </button>
  {/each}
  <span class="uc-rating__value">{value}/{max}</span>
</div>
