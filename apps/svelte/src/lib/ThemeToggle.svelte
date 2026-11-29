<script lang="ts">
  type Theme = "light" | "dark";

  function initialTheme(): Theme {
    const saved = localStorage.getItem("uc-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  let theme = $state<Theme>(initialTheme());
  let button = $state<HTMLButtonElement>();

  $effect(() => {
    document.documentElement.dataset.theme = theme;
    button?.setAttribute("aria-pressed", String(theme === "dark"));
    try {
      localStorage.setItem("uc-theme", theme);
    } catch {
      /* storage can be unavailable */
    }
  });
</script>

<button
  bind:this={button}
  class="uc-icon-btn uc-icon-btn--ghost"
  type="button"
  aria-label="テーマを切り替える"
  onclick={() => (theme = theme === "dark" ? "light" : "dark")}
>
  {#if theme === "dark"}
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path>
    </svg>
  {:else}
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path>
    </svg>
  {/if}
</button>
