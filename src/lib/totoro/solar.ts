import type { SolarPhase } from "./types";

/**
 * 簡易日周モデルでの太陽高度を 0–1 に正規化（正午で 1、夜間で 0）。
 * I ∝ sin(高度) の可照時間を UI 用に粗く近似し、mock の「晴天ベース輻射」と位相を揃える。
 */
export function getSunAltitudeNormalized(date: Date): number {
  const h = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
  const dawn = 5.5;
  const dusk = 19.5;
  if (h < dawn || h >= dusk) return 0;
  const u = (h - dawn) / (dusk - dawn);
  return Math.sin(Math.PI * u);
}

export function getSolarPhase(hour: number): SolarPhase {
  if (hour >= 4 && hour < 6) return "dawn";
  if (hour >= 6 && hour < 8) return "sunrise";
  if (hour >= 8 && hour < 11) return "morning";
  if (hour >= 11 && hour < 15) return "midday";
  if (hour >= 15 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 19) return "sunset";
  if (hour >= 19 && hour < 21) return "dusk";
  return "night";
}

