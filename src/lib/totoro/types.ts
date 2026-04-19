export type Mode = "Urban" | "Rural" | "Mobility";

export type SolarPhase =
  | "dawn"
  | "sunrise"
  | "morning"
  | "midday"
  | "afternoon"
  | "sunset"
  | "dusk"
  | "night";

export interface PhaseConfig {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  mountain1: string;
  mountain2: string;
  hill1: string;
  hill2: string;
  ground: string;
  water: string;
  waterHighlight: string;
  text: string;
  textMuted: string;
  glass: string;
  glassBorder: string;
  glow: string;
  accentColor: string;
  fogColor: string;
  bloomColor: string;
  starOpacity: number;
}

/**
 * ESP32 / IoT からのリアルタイム採掘ペイロードを想定した入力スナップショット。
 * 値は 0-100 を基本（UI側で正規化/平滑化して扱う）。
 */
export interface MiningPayload {
  solarHarvest: number;
  hydroFlow: number;
  windPower: number;
  /** 蓄電（Vessel） */
  energyLevel: number;
  /** 任意: Fudo Token の積算（表示用） */
  tokenCount?: number;
  /** 任意: エッジ側時刻/計測時刻 */
  timestamp?: number;
}

/**
 * 風景側が参照する、いまの状態（描画に必要な最小限）。
 * センサー値は平滑化された値を渡すのを推奨。
 */
export interface LandscapeStatus {
  mode: Mode;
  phase: SolarPhase;
  solarHarvest: number;
  hydroFlow: number;
  windPower: number;
  energyLevel: number;
  isRich: boolean;
  isSilence: boolean;
}

export type SpiritId = "butterfly" | "frog" | "firefly" | "dragonVein" | "balconySpark";

/**
 * モード別の「場所のコンテキスト」。
 * それぞれの環境で“採掘している”実感を最大化するための定数群。
 */
export interface LocationContext {
  mode: Mode;
  label: { jp: string; en: string };
  basinHint: string;
  defaultSpirits: SpiritId[];
  env: {
    /** 風景の揺らぎ（雲/草/霧）の基準速度 */
    windBase: number;
    /** 水の煌めきの基準強さ */
    hydroBase: number;
    /** 光（Solar bloom）の基準強さ */
    solarBase: number;
  };
}

export const LOCATION_CONTEXT: Record<Mode, LocationContext> = {
  Urban: {
    mode: "Urban",
    label: { jp: "都会のベランダ", en: "Urban Balcony" },
    basinHint: "TamA Tributary / Tokyo Bay Edge",
    defaultSpirits: ["balconySpark", "butterfly"],
    env: { windBase: 0.6, hydroBase: 0.25, solarBase: 0.55 },
  },
  Rural: {
    mode: "Rural",
    label: { jp: "日野春の段丘", en: "Hinoharu Terrace" },
    basinHint: "Fujikawa-Kamanashi System",
    defaultSpirits: ["frog", "butterfly", "firefly"],
    env: { windBase: 0.45, hydroBase: 0.6, solarBase: 0.7 },
  },
  Mobility: {
    mode: "Mobility",
    label: { jp: "移動する龍脈", en: "Mobility Veins" },
    basinHint: "Moving Watershed Line",
    defaultSpirits: ["dragonVein", "butterfly"],
    env: { windBase: 0.75, hydroBase: 0.35, solarBase: 0.5 },
  },
};

