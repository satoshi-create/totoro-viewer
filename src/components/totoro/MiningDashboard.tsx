"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Mode, PhaseConfig } from "@/src/lib/totoro/types";

interface Props {
  config: PhaseConfig;
  mode: Mode;
  setMode: (m: Mode) => void;
  tokenCount: number;
  solarHarvest: number;
  hydroFlow: number;
  energyLevel: number;
  setEnergyLevel: (n: number) => void;
  isRich: boolean;
  isSilence: boolean;
}

const MODES: Mode[] = ["Urban", "Rural", "Mobility"];
const MODE_ICONS: Record<Mode, string> = {
  Urban: "⬡",
  Rural: "⛩",
  Mobility: "◎",
};

function ProgressBar({
  label,
  icon,
  value,
  color,
  glowColor,
  config,
}: {
  label: string;
  icon: string;
  value: number;
  color: string;
  glowColor: string;
  config: PhaseConfig;
}) {
  const pct = Math.round(value);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span style={{ color: glowColor, fontSize: "11px" }}>{icon}</span>
          <span style={{ color: config.textMuted, fontSize: "10px", letterSpacing: "0.1em" }}>{label}</span>
        </div>
        <motion.span
          className="tabular-nums"
          style={{ color: glowColor, fontSize: "11px", fontWeight: 500 }}
          key={pct}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {pct}%
        </motion.span>
      </div>

      <div className="w-full rounded-full overflow-hidden relative" style={{ height: "7px", background: `${config.glassBorder}60` }}>
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute top-0 h-full rounded-full"
          style={{
            width: "8px",
            background: glowColor,
            boxShadow: `0 0 8px ${glowColor}`,
            left: `calc(${pct}% - 4px)`,
          }}
          animate={{ left: `calc(${pct}% - 4px)`, opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        {[25, 50, 75].map((mark) => (
          <div key={mark} className="absolute top-0 h-full w-px" style={{ left: `${mark}%`, background: `${config.glassBorder}80` }} />
        ))}
      </div>
    </div>
  );
}

export function MiningDashboard({
  config,
  mode,
  setMode,
  tokenCount,
  solarHarvest,
  hydroFlow,
  energyLevel,
  setEnergyLevel,
  isRich,
  isSilence,
}: Props) {
  const [isLg, setIsLg] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setIsLg(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const statusColor = isSilence ? "#f97316" : isRich ? "#34d399" : config.accentColor;
  const statusLabel = isSilence ? "SILENCE" : isRich ? "BLOOM" : "STEADY";

  const panelShadow = isLg ? `inset 1px 0 0 ${config.glassBorder}, 0 0 40px ${config.glow}12` : `0 -8px 32px ${config.glow}18`;

  return (
    <motion.div
      className="relative z-20 w-full shrink-0 border-t border-solid px-4 pt-3 pb-4 lg:absolute lg:inset-y-0 lg:right-0 lg:z-30 lg:flex lg:h-auto lg:min-h-0 lg:w-80 lg:flex-col lg:overflow-y-auto lg:border-t-0 lg:border-l lg:px-5 lg:py-6 lg:backdrop-blur-xl"
      style={{
        background: config.glass,
        backdropFilter: "blur(22px)",
        WebkitBackdropFilter: "blur(22px)",
        borderColor: config.glassBorder,
        boxShadow: panelShadow,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2 }}
    >
      <div className="mb-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span style={{ color: config.textMuted, fontSize: "9px", letterSpacing: "0.14em" }}>FUDO-TOKENS MINED</span>
              <motion.div
                className="px-1.5 py-0.5 rounded"
                style={{
                  background: `${statusColor}22`,
                  border: `1px solid ${statusColor}55`,
                  color: statusColor,
                  fontSize: "8px",
                  letterSpacing: "0.1em",
                }}
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                {statusLabel}
              </motion.div>
            </div>

            <motion.div className="flex items-baseline gap-2" key={Math.floor(tokenCount)}>
              <span
                className="tabular-nums"
                style={{
                  color: config.accentColor,
                  fontFamily: "var(--font-zen-kaku), sans-serif",
                  fontSize: "30px",
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                  textShadow: `0 0 24px ${config.glow}`,
                  lineHeight: 1,
                }}
              >
                {tokenCount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span style={{ color: config.textMuted, fontSize: "13px", letterSpacing: "0.08em" }}>FDT</span>
            </motion.div>
          </div>

          <div className="text-right">
            <div style={{ color: config.textMuted, fontSize: "9px", letterSpacing: "0.1em", marginBottom: "2px" }}>HASHRATE</div>
            <div style={{ color: statusColor, fontSize: "13px", fontWeight: 500, letterSpacing: "0.04em" }}>
              {(energyLevel * 0.48).toFixed(1)}
            </div>
            <div style={{ color: config.textMuted, fontSize: "9px" }}>MH/s</div>
          </div>
        </div>

        <div
          className="my-2 w-full h-px"
          style={{ background: `linear-gradient(to right, ${config.glow}40, ${config.glassBorder}, ${config.glow}40)` }}
        />
      </div>

      <div className="space-y-2.5 mb-3">
        <ProgressBar label="SOLAR HARVEST" icon="☀" value={solarHarvest} color="#fbbf24" glowColor="#fcd34d" config={config} />
        <ProgressBar
          label="BASIN GRAVITY FLOW"
          icon="≋"
          value={hydroFlow}
          color="#38bdf8"
          glowColor="#7dd3fc"
          config={config}
        />
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span style={{ color: config.textMuted, fontSize: "9px", letterSpacing: "0.12em" }}>⚡ MINING HASHRATE SIM</span>
          <span style={{ color: statusColor, fontSize: "9px", letterSpacing: "0.08em" }}>{energyLevel}%</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min={0}
            max={100}
            value={energyLevel}
            onChange={(e) => setEnergyLevel(Number(e.target.value))}
            className="w-full"
            style={{
              appearance: "none",
              WebkitAppearance: "none",
              height: "4px",
              borderRadius: "2px",
              background: `linear-gradient(to right, ${statusColor} 0%, ${statusColor} ${energyLevel}%, ${config.glassBorder}80 ${energyLevel}%, ${config.glassBorder}80 100%)`,
              outline: "none",
              cursor: "pointer",
            }}
          />
        </div>
        <style>{`
          input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: ${statusColor};
            box-shadow: 0 0 8px ${statusColor};
            cursor: pointer;
          }
          input[type=range]::-moz-range-thumb {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: ${statusColor};
            box-shadow: 0 0 8px ${statusColor};
            border: none;
            cursor: pointer;
          }
        `}</style>
      </div>

      <div className="flex rounded-xl overflow-hidden p-0.5" style={{ background: `${config.glassBorder}40`, border: `1px solid ${config.glassBorder}` }}>
        {MODES.map((m) => {
          const active = m === mode;
          return (
            <motion.button
              key={m}
              onClick={() => setMode(m)}
              className="flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 relative"
              style={{
                background: active ? `${config.glow}30` : "transparent",
                border: active ? `1px solid ${config.glassBorder}` : "1px solid transparent",
                color: active ? config.accentColor : config.textMuted,
                fontSize: "11px",
                letterSpacing: "0.06em",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              whileTap={{ scale: 0.95 }}
            >
              {active && (
                <motion.div
                  layoutId="modeIndicator"
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: `${config.glow}22`,
                    boxShadow: `inset 0 0 12px ${config.glow}30`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
              <span style={{ position: "relative", zIndex: 1 }}>{MODE_ICONS[m]}</span>
              <span style={{ position: "relative", zIndex: 1 }}>{m}</span>
              {active && (
                <motion.div
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: config.accentColor }}
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <motion.div
        className="mt-2.5 w-full h-px"
        style={{ background: `linear-gradient(to right, transparent, ${config.glow}60, transparent)` }}
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}

