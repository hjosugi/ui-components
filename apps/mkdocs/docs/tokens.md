# デザイントークン

値は `packages/styles/src/tokens.css` にあります。コンポーネント側に直値を書かず、役割名の変数を参照します。

## 文字

| 役割 | 変数 | サイズ |
| --- | --- | --- |
| 大見出し | `--uc-text-xl` | 1.75rem |
| 節見出し | `--uc-text-lg` | 1.25rem |
| 本文 | `--uc-text-md` | 1rem |
| 補足 | `--uc-text-sm` | 0.875rem |

本文の行高は 1.6、見出しは 1.3 です。

<div class="doc-example">
  <h1 style="margin:0">大見出し 1.75rem</h1>
  <h2 style="margin:0;border:0;padding:0">節見出し 1.25rem</h2>
  <p style="margin:0">本文 1rem。読み物としての長さを保つため、行高は 1.6 にしています。</p>
  <p class="uc-small uc-muted" style="margin:0">補足 0.875rem。単位や注記に使います。</p>
</div>

## 色

強調色は主操作と選択状態にだけ使います。成功・警告・危険は面の色と文字色を組で持ちます。

<div class="doc-example">
  <div class="uc-row">
    <span class="uc-badge uc-badge--accent">accent</span>
    <span class="uc-badge uc-badge--success">success</span>
    <span class="uc-badge uc-badge--warning">warning</span>
    <span class="uc-badge uc-badge--danger">danger</span>
    <span class="uc-badge uc-badge--info">info</span>
  </div>
  <div class="uc-row">
    <span style="display:inline-block;width:3rem;height:3rem;border-radius:var(--uc-radius);background:var(--uc-accent);border:1px solid var(--uc-border)"></span>
    <span style="display:inline-block;width:3rem;height:3rem;border-radius:var(--uc-radius);background:var(--uc-accent-soft);border:1px solid var(--uc-border)"></span>
    <span style="display:inline-block;width:3rem;height:3rem;border-radius:var(--uc-radius);background:var(--uc-surface);border:1px solid var(--uc-border)"></span>
  </div>
</div>

## 余白と角丸

`--uc-space-1` から `--uc-space-8` まで 0.25rem 刻みのスケールです。関連する項目は近づけ、節の間は広く取ります。

<div class="doc-example">
  <div class="uc-row">
    <span class="uc-small uc-muted">--uc-space-2</span>
    <span style="display:inline-block;width:var(--uc-space-2);height:1rem;background:var(--uc-accent)"></span>
    <span class="uc-small uc-muted">--uc-space-4</span>
    <span style="display:inline-block;width:var(--uc-space-4);height:1rem;background:var(--uc-accent)"></span>
    <span class="uc-small uc-muted">--uc-space-6</span>
    <span style="display:inline-block;width:var(--uc-space-6);height:1rem;background:var(--uc-accent)"></span>
  </div>
</div>

## 見た目のルール

- 装飾のためのグラデーション、光彩、強い影、ガラス風の面は使いません。
- 影は `--uc-shadow-sm` と `--uc-shadow` の 2 段だけです。
- 角丸は 5px、8px、14px、999px の 4 種類です。
