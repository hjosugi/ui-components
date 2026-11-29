
# レシピ: ダッシュボード

部品を組み合わせたときの余白と順序の例です。上から「現在地 → 状態 → 比較 → 履歴」の順に置いています。

## 完成形

<div class="doc-example">
  <div style="width:100%">
    <header class="uc-navbar">
      <a class="uc-navbar__brand" href="#">Acme Console</a>
      <nav aria-label="メイン">
        <ul class="uc-navbar__nav">
          <li><a class="uc-navbar__link" href="#" aria-current="page">概要</a></li>
          <li><a class="uc-navbar__link" href="#">デプロイ</a></li>
          <li><a class="uc-navbar__link" href="#">設定</a></li>
        </ul>
      </nav>
      <div class="uc-navbar__actions">
        <button class="uc-icon-btn uc-icon-btn--ghost" aria-label="通知">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg>
        </button>
        <span class="uc-avatar uc-avatar--sm" title="Hiro Sugi">HS</span>
      </div>
    </header>

    <div class="uc-stack" style="--uc-stack-gap: var(--uc-space-4); margin-top: var(--uc-space-4)">
      <div class="uc-alert uc-alert--info" role="status">
        <span class="uc-alert__icon" aria-hidden="true">i</span>
        <div class="uc-alert__body">
          <p class="uc-alert__title">12月1日 02:00 からメンテナンス</p>
          <p>30 分ほどデプロイが止まります。</p>
        </div>
      </div>

      <div class="uc-grid" style="--uc-grid-min: 11rem">
        <div class="uc-stat">
          <span class="uc-stat__label">月間利用者</span>
          <span class="uc-stat__value">12,480</span>
          <span class="uc-stat__delta uc-stat__delta--up">↑ 8.2%</span>
          <span class="uc-stat__hint">前月比</span>
        </div>
        <div class="uc-stat">
          <span class="uc-stat__label">稼働率</span>
          <span class="uc-stat__value">99.95%</span>
          <span class="uc-stat__delta uc-stat__delta--down">↓ 0.03%</span>
          <span class="uc-stat__hint">直近 30 日</span>
        </div>
        <div class="uc-stat">
          <span class="uc-stat__label">平均応答</span>
          <span class="uc-stat__value">182 ms</span>
          <span class="uc-stat__hint">p95</span>
        </div>
        <div class="uc-stat">
          <span class="uc-stat__label">直近 14 日のセッション</span>
          <svg class="uc-sparkline" viewBox="0 0 100 48" preserveAspectRatio="none" role="img" aria-label="セッション推移">
            <polygon class="uc-sparkline__area" points="0,48 0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13 100,48"></polygon>
            <polyline class="uc-sparkline__line" points="0,38 8,36 16,39 24,33 32,28 40,31 48,25 56,28 64,22 72,19 80,22 88,16 96,18 100,13" vector-effect="non-scaling-stroke"></polyline>
          </svg>
        </div>
      </div>

      <div style="display:grid;gap:var(--uc-space-4);grid-template-columns:repeat(auto-fit,minmax(18rem,1fr))">
        <section aria-labelledby="recipe-deploys">
          <h3 id="recipe-deploys" style="margin-top:0">直近のデプロイ</h3>
          <div class="uc-table-wrap">
            <table class="uc-table uc-table--striped">
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending">環境</th>
                  <th scope="col">状態</th>
                  <th scope="col" class="uc-table__num">所要時間</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>production</td>
                  <td><span class="uc-badge uc-badge--success">成功</span></td>
                  <td class="uc-table__num">2m 14s</td>
                </tr>
                <tr>
                  <td>staging</td>
                  <td><span class="uc-badge uc-badge--success">成功</span></td>
                  <td class="uc-table__num">1m 48s</td>
                </tr>
                <tr>
                  <td>preview</td>
                  <td><span class="uc-badge uc-badge--warning">実行中</span></td>
                  <td class="uc-table__num">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="recipe-activity">
          <h3 id="recipe-activity" style="margin-top:0">アクティビティ</h3>
          <ol class="uc-timeline">
            <li class="uc-timeline__item">
              <span class="uc-timeline__time">09:40</span>
              <p class="uc-timeline__title">レビュー依頼を送信</p>
              <p class="uc-timeline__body">2 名に通知しました。</p>
            </li>
            <li class="uc-timeline__item">
              <span class="uc-timeline__time">11:05</span>
              <p class="uc-timeline__title">デザイン確認が完了</p>
              <p class="uc-timeline__body">コントラストを確認済み。</p>
            </li>
            <li class="uc-timeline__item">
              <span class="uc-timeline__time">14:20</span>
              <p class="uc-timeline__title">main にマージ</p>
              <p class="uc-timeline__body">自動デプロイが始まります。</p>
            </li>
          </ol>
        </section>
      </div>

      <footer class="uc-footer" style="padding-block: var(--uc-space-3); border-top: 1px solid var(--uc-border)">
        <div class="uc-row" style="justify-content: space-between">
          <span class="uc-small uc-muted">© 2026 Acme</span>
          <span class="uc-row" style="--uc-row-gap: var(--uc-space-4)">
            <a class="uc-small" href="#">サポート</a>
            <a class="uc-small" href="#">ステータス</a>
          </span>
        </div>
      </footer>
    </div>
  </div>
</div>

## 組み立てのポイント

- 最初に「今どうなっているか」を 1 行（Alert）で示し、その下に数値と表を置く。
- 数値は 3 つまでに絞り、増減は矢印と色の両方で示す。
- 表と時系列は横に並べ、狭い幅では縦に積む。
- 設定の変更はページ内に詰め込まず、[Drawer](../advanced/) に逃がす。
- 並び替えや日付選択が必要なら、[DataTable と Calendar](../advanced/) を使う。

## コード

```tsx
import { Alert, Navbar, Stat, Sparkline, Table, Timeline } from "@ui/react";

<Navbar brand="Acme Console" links={links} actions={<Avatar name="Hiro Sugi" size="sm" />} />
<Alert tone="info" title="12月1日 02:00 からメンテナンス">30 分ほど止まります。</Alert>

<div className="uc-grid" style={{ "--uc-grid-min": "11rem" } as CSSProperties}>
  <Stat label="月間利用者" value="12,480" delta="8.2%" direction="up" hint="前月比" />
  <Stat label="稼働率" value="99.95%" delta="0.03%" direction="down" hint="直近 30 日" />
  <div className="uc-stat">
    <span className="uc-stat__label">直近 14 日のセッション</span>
    <Sparkline values={sessions} label="セッション推移" />
  </div>
</div>

<Table caption="直近のデプロイ" striped>{/* … */}</Table>
<Timeline items={activity} />
```
