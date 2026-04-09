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

