## Entry point (入口)

このプロトタイプは Vite + React の構成です。起動時の読み込み順は次の通りです。

- `index.html`
  - `<div id="root"></div>` を用意し、`/src/main.tsx` を読み込みます
- `src/main.tsx`
  - `createRoot(document.getElementById("root")!).render(<App />);`
  - グローバルCSSは `./styles/index.css` を読み込みます
- `src/app/App.tsx`
  - 画面（アプリ本体）のトップコンポーネントです

関連ファイル:
- `index.html`
- `src/main.tsx`
- `src/app/App.tsx`
- `src/styles/index.css`

## Screens (画面一覧)

現状の実装は「ルーティングで複数ページを切る」のではなく、**単一画面（Single Screen）構成**で、`App.tsx` の中に主要UIセクションが並ぶ形です。

- **Totoro Viewer - Main Screen**
  - 入口: `src/app/App.tsx`
  - 主な構成コンポーネント:
    - `src/app/components/BasinHeader.tsx`（ヘッダー）
    - `src/app/components/VesselGauge.tsx`（ゲージ/メーター表示）
    - `src/app/components/LandscapeScene.tsx`（背景/シーン描画）
    - `src/app/components/NarrativeBox.tsx`（ナラティブ/メッセージ領域）
    - `src/app/components/MiningDashboard.tsx`（ダッシュボード/操作パネル）

## Navigation / Flow (遷移)

- **ページ遷移（URLルーティング）**: なし（`react-router` 依存はありますが、現状 `Routes` / `Route` / `createBrowserRouter` などのルーティング実装は見当たりません）
- **画面内の状態遷移**: `src/app/App.tsx` の state によってUIが変化します
  - `mode`: `'Urban' | 'Rural' | 'Mobility'`（モード切替）
  - `energyLevel`: エネルギーレベル（数値）
  - `time`: 時刻（1秒ごと更新）
  - `solarHarvest`, `hydroFlow`, `tokenCount`: ダッシュボード表示のメトリクス（一定間隔で変動）
  - `phase`: `time` から算出される Solar phase（`dawn`〜`night`）で背景/表現が変化

フロー（概略）:
- App起動
  - `time` が1秒ごとに更新
  - `energyLevel` に応じて `isRich` / `isSilence` が変化
  - `phase`（時間帯）に応じて配色/背景表現が変化
- ユーザー操作
  - `MiningDashboard` 経由で `mode` や `energyLevel` が更新され、各コンポーネント表示が追従