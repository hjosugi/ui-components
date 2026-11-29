<script lang="ts">
  import { untrack } from "svelte";

  let {
    initialYear,
    initialMonth,
    defaultSelected,
  }: { initialYear?: number; initialMonth?: number; defaultSelected?: string } = $props();

  const today = new Date();
  const labels = ["日", "月", "火", "水", "木", "金", "土"];

  function iso(year: number, month: number, day: number): string {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  let year = $state(untrack(() => initialYear ?? today.getFullYear()));
  let month = $state(untrack(() => initialMonth ?? today.getMonth()));
  let selected = $state(untrack(() => defaultSelected ?? ""));

  const firstDay = $derived(new Date(year, month, 1).getDay());
  const daysInMonth = $derived(new Date(year, month + 1, 0).getDate());
  const daysInPrev = $derived(new Date(year, month, 0).getDate());
  const todayKey = iso(today.getFullYear(), today.getMonth(), today.getDate());

  type Cell = { year: number; month: number; day: number; muted: boolean; key: string };

  const cells = $derived.by(() => {
    const result: Cell[] = [];
    for (let index = firstDay - 1; index >= 0; index -= 1) {
      const day = daysInPrev - index;
      const rawMonth = month - 1;
      const cellYear = rawMonth < 0 ? year - 1 : year;
      const cellMonth = rawMonth < 0 ? 11 : rawMonth;
      result.push({ year: cellYear, month: cellMonth, day, muted: true, key: iso(cellYear, cellMonth, day) });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      result.push({ year, month, day, muted: false, key: iso(year, month, day) });
    }
    while (result.length % 7 !== 0) {
      const day = result.length - firstDay - daysInMonth + 1;
      const rawMonth = month + 1;
      const cellYear = rawMonth > 11 ? year + 1 : year;
      const cellMonth = rawMonth > 11 ? 0 : rawMonth;
      result.push({ year: cellYear, month: cellMonth, day, muted: true, key: iso(cellYear, cellMonth, day) });
    }
    return result;
  });

  function move(delta: number) {
    const next = month + delta;
    if (next < 0) {
      year -= 1;
      month = 11;
    } else if (next > 11) {
      year += 1;
      month = 0;
    } else {
      month = next;
    }
  }

  function choose(cell: Cell) {
    selected = cell.key;
    if (cell.muted) {
      year = cell.year;
      month = cell.month;
    }
  }
</script>

<div class="uc-calendar" aria-label="カレンダー">
  <div class="uc-calendar__head">
    <button class="uc-icon-btn uc-icon-btn--sm" type="button" aria-label="前の月" onclick={() => move(-1)}>‹</button>
    <h3 class="uc-calendar__title" aria-live="polite">{year}年 {month + 1}月</h3>
    <button class="uc-icon-btn uc-icon-btn--sm" type="button" aria-label="次の月" onclick={() => move(1)}>›</button>
  </div>
  <div class="uc-calendar__grid" aria-label="{year}年{month + 1}月">
    {#each labels as label (label)}
      <span class="uc-calendar__dow" aria-hidden="true">{label}</span>
    {/each}
    {#each cells as cell (cell.key)}
      <button
        class="uc-calendar__day"
        class:uc-calendar__day--muted={cell.muted}
        type="button"
        aria-current={cell.key === todayKey ? "date" : undefined}
        aria-pressed={cell.key === selected}
        aria-label="{cell.year}年{cell.month + 1}月{cell.day}日"
        onclick={() => choose(cell)}
      >
        {cell.day}
      </button>
    {/each}
  </div>
</div>
