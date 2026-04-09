import type { SolarPhase } from "./types";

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

