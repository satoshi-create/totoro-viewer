"use client";

import { motion } from "framer-motion";
import type { Mode, PhaseConfig, SolarPhase } from "@/src/lib/totoro/types";

const BASIN_NAMES: Record<Mode, { jp: string; en: string }> = {
  Rural: { jp: "富士川・釜無川水系", en: "Fujikawa-Kamanashi Basin" },
  Urban: { jp: "東京湾岸エネルギー域", en: "Tokyo Bay Energy Zone" },
  Mobility: { jp: "中央高地・移動経路", en: "Central Highland Transit" },
};

const PHASE_META: Record<SolarPhase, { icon: string; label: string }> = {
  dawn: { icon: "◌", label: "Pre-Dawn" },
  sunrise: { icon: "◑", label: "Sunrise" },
  morning: { icon: "○", label: "Morning" },
  midday: { icon: "●", label: "Solar Apex" },
  afternoon: { icon: "◕", label: "Afternoon" },
  sunset: { icon: "◐", label: "Sunset" },
  dusk: { icon: "◑", label: "Dusk" },
  night: { icon: "◌", label: "Night Cycle" },
};

interface Props {
  config: PhaseConfig;
  time: Date | null;
  mode: Mode;
  phase: SolarPhase;
}

export function BasinHeader({ config, time, mode, phase }: Props) {
  const basin = BASIN_NAMES[mode];
  const phaseMeta = PHASE_META[phase];

  const timeStr =
    time?.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }) ?? "--:--:--";

  const dateStr =
    time?.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }) ?? "—";

  return (
    <motion.header
      className="relative z-30 flex items-start justify-between px-4 pt-3 pb-2.5 lg:rounded-b-xl lg:backdrop-blur-xl"
      style={{
        background: config.glass,
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderBottom: `1px solid ${config.glassBorder}`,
        boxShadow: `0 4px 24px ${config.glow}18`,
      }}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Desktop: basin map hint (faint) */}
      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 900 120"
        preserveAspectRatio="none"
        aria-hidden
        style={{ opacity: 0.18 }}
      >
        <defs>
          <linearGradient id="basinLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={config.glow} stopOpacity="0.0" />
            <stop offset="35%" stopColor={config.glow} stopOpacity="0.35" />
            <stop offset="65%" stopColor={config.accentColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={config.glow} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        {/* main river */}
        <path
          d="M40,80 C120,60 180,92 250,78 C330,62 410,38 500,50 C610,64 680,44 760,56 C820,64 860,54 880,46"
          fill="none"
          stroke="url(#basinLine)"
          strokeWidth="2"
        />
        {/* tributaries */}
        {[
          "M220,76 C210,60 210,44 200,30",
          "M420,54 C410,40 408,30 390,18",
          "M620,58 C612,42 606,30 590,18",
          "M740,56 C730,44 722,34 710,22",
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke={config.glassBorder} strokeWidth="1.2" opacity="0.55" />
        ))}
        {/* location marker: Hinoharu */}
        <circle cx="420" cy="54" r="3.2" fill={config.accentColor} opacity="0.7" />
        <circle cx="420" cy="54" r="7" fill="none" stroke={config.accentColor} opacity="0.35" />
      </svg>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <motion.span
            className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{
              background: `${config.glow}25`,
              color: config.accentColor,
              border: `1px solid ${config.glow}55`,
              fontFamily: "var(--font-zen-kaku), sans-serif",
              letterSpacing: "0.08em",
            }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <span style={{ fontSize: "10px" }}>{phaseMeta.icon}</span>
            <span style={{ fontSize: "10px" }}>{phaseMeta.label}</span>
          </motion.span>
          <span
            style={{
              color: config.textMuted,
              fontSize: "10px",
              letterSpacing: "0.1em",
            }}
          >
            日野春流域系 · Hinoharu Genesis
          </span>
        </div>

        <h1
          className="text-sm truncate leading-tight mb-0.5"
          style={{
            color: config.text,
            fontFamily: "var(--font-zen-antique-soft), serif",
            textShadow: `0 0 18px ${config.glow}90`,
          }}
        >
          {basin.en}
        </h1>
        <p style={{ color: config.textMuted, fontSize: "11px", letterSpacing: "0.05em" }}>
          {basin.jp}
        </p>
      </div>

      <div className="text-right ml-3 flex-shrink-0">
        <motion.div
          className="tabular-nums"
          suppressHydrationWarning
          style={{
            color: config.accentColor,
            fontFamily: "var(--font-zen-kaku), sans-serif",
            fontWeight: 300,
            fontSize: "20px",
            letterSpacing: "0.04em",
            textShadow: `0 0 20px ${config.glow}`,
            lineHeight: 1,
          }}
          animate={{ opacity: [1, 0.75, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {timeStr}
        </motion.div>
        <div
          suppressHydrationWarning
          style={{ color: config.textMuted, fontSize: "10px", marginTop: "4px", letterSpacing: "0.06em" }}
        >
          {dateStr}
        </div>

        <div className="flex items-center justify-end gap-1 mt-1">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: config.glow }}
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span style={{ color: config.glow, fontSize: "9px", letterSpacing: "0.12em" }}>LIVE</span>
        </div>
      </div>
    </motion.header>
  );
}

