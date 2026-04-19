import { getSunAltitudeNormalized } from "./solar";

/**
 * TODO(実機データ接続時): 削除する — ダミー中のみ BASIN HARMONY を時間帯に依存せず発動しやすくする。
 */
const DEMO_ASSIST_FOR_BASIN_HARMONY = true;

/**
 * 三本のばらつきが大きいとき、平均付近に少し引き寄せる（MiningDashboard の spread 条件向け）。
 */
function nudgeTowardHarmonyBand(s: number, w: number, h: number, maxSpread: number): [number, number, number] {
  let a = s;
  let b = w;
  let c = h;
  for (let i = 0; i < 6; i++) {
    const max = Math.max(a, b, c);
    const min = Math.min(a, b, c);
    if (max - min <= maxSpread) break;
    const m = (a + b + c) / 3;
    const k = 0.58;
    a = Math.min(100, Math.max(0, m + (a - m) * k));
    b = Math.min(100, Math.max(0, m + (b - m) * k));
    c = Math.min(100, Math.max(0, m + (c - m) * k));
  }
  return [a, b, c];
}

/**
 * 自然界の「呼吸」と突発性を、決定論的な時間関数で近似したスナップショット。
 * 乱数ではなく位相の重なり（ビート）で持続と驚きの両方を出す。
 */
export type NaturePulse = {
  /** 0–100: 日射ベース × 雲減衰 */
  solarHarvest: number;
  /** 0–100: 基礎流量 + 脈動 */
  hydroFlow: number;
  /** 0–100: ピンク風 + 突風を含むゲージ向けの風力 */
  windPower: number;
  /** 0–100: 突風の尖りを強調した風応答（造形の揺れなどに） */
  windEffect: number;
};

/**
 * 1/f に近いスペクトル: 振幅 w ∝ 1/2^i で複数正弦を重ねる（樹木・林冠のブラウン的ゆらぎ）。
 * s(t) = Σ_i 2^{-i} sin(2π f_i t + φ_i)
 */
function pinkDrift(tSeconds: number): number {
  let sum = 0;
  let w = 1;
  for (let i = 0; i < 7; i++) {
    const f = 0.00025 * Math.pow(1.75, i);
    sum += w * Math.sin(2 * Math.PI * f * tSeconds + i * 1.918);
    w *= 0.52;
  }
  return sum;
}

/**
 * 複数の超低周波正弦の和で「雲塊が滞留し、干渉で長めの曇天帯ができる」場を作る。
 * 雲の持続性 ≈ ビート周波数の逆数（数十秒〜数分スケール）。
 */
function cloudPersistenceField(tMs: number): number {
  const t = tMs / 1000;
  const a = 0.34 * Math.sin(2 * Math.PI * 0.00011 * t + 0.3);
  const b = 0.28 * Math.sin(2 * Math.PI * 0.000087 * t + 2.1);
  const c = 0.22 * Math.sin(2 * Math.PI * 0.000062 * t + 4.7);
  const raw = 0.48 + a + b + c;
  return Math.min(1, Math.max(0, raw));
}

/**
 * 雲の光学厚に相当する不透明度 0–1。
 * exp(-k·τ) 型の減衰へ入れる前段で、ゆるやかな飽和を入れて「晴れ間」への移行をなだらかにする。
 */
function cloudOpacity01(tMs: number): number {
  const field = cloudPersistenceField(tMs);
  const micro = 0.07 * pinkDrift((tMs / 1000) * 0.28);
  const envelope = Math.min(1, Math.max(0, field + micro));
  return Math.pow(envelope, 0.88);
}

/**
 * 突風: 高周波キャリアを鋭い累乗で窓化し、低周波で「季節風の枠」が開くときだけ乗る。
 * 穏やかなピンク背景に、短い正のスパイクが重なるイメージ。
 */
function gustAmplitude(tSeconds: number): number {
  const carrier = Math.sin(2 * Math.PI * 0.0041 * tSeconds);
  const sharp = Math.pow(Math.max(0, carrier), 22);
  const gate = 0.55 + 0.45 * Math.sin(2 * Math.PI * 0.00019 * tSeconds + 0.7);
  const season = 0.75 + 0.25 * Math.sin(2 * Math.PI * 0.000031 * tSeconds);
  return sharp * 38 * gate * season;
}

/**
 * @param nowMs 単調増加のエポック ms（連続性の基準）
 * @param date 太陽高度の位相に使用
 */
export function generateNaturePulse(nowMs: number, date: Date): NaturePulse {
  const t = nowMs / 1000;
  const sun01 = getSunAltitudeNormalized(date);

  const tau = cloudOpacity01(nowMs);
  // Bouguer–Lambert の単純化: 透過率 T ≈ e^{-k τ}（雲通過での指数減衰）
  const k = 1.12;
  const transmission = Math.exp(-k * tau);
  const airMassRipple =
    2.2 * Math.sin(2 * Math.PI * 0.00052 * t) * (0.45 + 0.55 * sun01);
  let solarHarvest = sun01 * transmission * 100 + airMassRipple;
  solarHarvest = Math.min(100, Math.max(0, solarHarvest));

  const drift = pinkDrift(t);
  const gust = gustAmplitude(t);
  const windRaw = 48 + drift * 26 + gust;
  let windPower = Math.min(100, Math.max(0, windRaw));
  let windEffect = Math.min(100, Math.max(0, 44 + drift * 30 + gust * 1.15));

  // 河道は概ね一定だが、床波・立ち上がりの微脈動を重ねる（低振幅の拍動）
  const flowBase = 46 + sun01 * 14;
  const pulsation =
    3.6 * Math.sin(2 * Math.PI * 0.00091 * t) +
    2.4 * Math.sin(2 * Math.PI * 0.00165 * t + 0.9) +
    1.1 * pinkDrift(t * 0.12);
  let hydroFlow = flowBase + pulsation;
  hydroFlow = Math.min(100, Math.max(0, hydroFlow));

  if (DEMO_ASSIST_FOR_BASIN_HARMONY) {
    // 夜間 sun01≈0 でも太陽光％が潰れないよう底上げ。風・流域も同帯に寄せる。
    const night = 1 - sun01;
    solarHarvest = Math.min(100, Math.max(0, solarHarvest + 32 + 48 * night));
    windPower = Math.min(100, Math.max(0, windPower + 26 + 8 * night));
    hydroFlow = Math.min(100, Math.max(0, hydroFlow + 24 + 10 * night));
    windEffect = Math.min(100, Math.max(0, windEffect + 14));

    [solarHarvest, windPower, hydroFlow] = nudgeTowardHarmonyBand(solarHarvest, windPower, hydroFlow, 12);
  }

  return { solarHarvest, hydroFlow, windPower, windEffect };
}
