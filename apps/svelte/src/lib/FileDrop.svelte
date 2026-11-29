<script lang="ts">
  let {
    label = "ファイルを選択",
    hint = "クリックまたはドラッグ & ドロップ（10 MB まで）",
    accept,
    multiple = false,
  }: { label?: string; hint?: string; accept?: string; multiple?: boolean } = $props();

  let files = $state<File[]>([]);

  function formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    const next = multiple ? [...files, ...Array.from(list)] : Array.from(list).slice(0, 1);
    files = next;
  }

  function onchange(event: Event & { currentTarget: HTMLInputElement }) {
    addFiles(event.currentTarget.files);
    event.currentTarget.value = "";
  }

  function ondrop(event: DragEvent) {
    event.preventDefault();
    addFiles(event.dataTransfer?.files ?? null);
  }
</script>

<div class="uc-stack" style="--uc-stack-gap: var(--uc-space-3)">
  <label class="uc-dropzone" ondragover={(event) => event.preventDefault()} {ondrop}>
    <span class="uc-dropzone__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path></svg>
    </span>
    <span class="uc-dropzone__title">{label}</span>
    <span class="uc-dropzone__hint">{hint}</span>
    <input type="file" class="uc-visually-hidden" {accept} {multiple} {onchange} />
  </label>
  {#if files.length > 0}
    <ul class="uc-file-list">
      {#each files as file (`${file.name}-${file.size}-${file.lastModified}`)}
        <li class="uc-file">
          <span class="uc-file__name">{file.name}</span>
          <span class="uc-file__size">{formatSize(file.size)}</span>
          <button
            class="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost"
            type="button"
            aria-label="{file.name} を削除"
            onclick={() => (files = files.filter((item) => item !== file))}
          >
            ×
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>
