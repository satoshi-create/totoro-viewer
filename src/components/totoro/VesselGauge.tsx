"use client";

import { motion } from "framer-motion";
import type { PhaseConfig } from "@/src/lib/totoro/types";

interface Props {
  energyLevel: number;
  config: PhaseConfig;
  isRich: boolean;
  isSilence: boolean;
}

export function VesselGauge({ energyLevel, config, isRich, isSilence }: Props) {
  const fillColor = isSilence ? "#f97316" : isRich ? "#34d399" : config.accentColor;
  const glowColor = isSilence ? "#f97316" : isRich ? "#10b981" : config.glow;
  const fillPercent = energyLevel / 100;
  const vesselInnerH = 62;
  const fillH = vesselInnerH * fillPercent;
  const fillY = 88 - fillH;

  const particles = [
    { x: 14, y: 78, r: 1.2 },
    { x: 22, y: 70, r: 1.5 },
    { x: 32, y: 75, r: 1.1 },
    { x: 18, y: 60, r: 1.3 },
    { x: 28, y: 64, r: 1.8 },
    { x: 36, y: 58, r: 1.2 },
    { x: 20, y: 52, r: 1.0 },
    { x: 30, y: 50, r: 1.4 },
  ] as const;

  return (
    <motion.div
      className="absolute top-3 right-3 z-20 flex flex-col items-center sm:top-4 sm:right-4 lg:top-5 lg:right-5"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <motion.div
        className="absolute rounded-full"
        style={{
          width: "54px",
          height: "54px",
          top: "14px",
          background: "transparent",
          border: `2px solid ${glowColor}`,
          boxShadow: `0 0 18px ${glowColor}60, 0 0 36px ${glowColor}30`,
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: isRich ? 1.2 : 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg width="54" height="108" viewBox="0 0 54 108" aria-label="Vessel energy gauge">
        <defs>
          <linearGradient id="vesselFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={fillColor} stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="vesselGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0.12" />
            <stop offset="45%" stopColor="white" stopOpacity="0.04" />
            <stop offset="100%" stopColor="white" stopOpacity="0.08" />
          </linearGradient>
          <clipPath id="vesselClip">
            <path d="M18,8 L18,22 C10,28 6,38 6,50 L6,90 C6,93 9,96 12,96 L42,96 C45,96 48,93 48,90 L48,50 C48,38 44,28 36,22 L36,8 Z" />
          </clipPath>
        </defs>

        <rect x="18" y="4" width="18" height="20" rx="3" fill="transparent" stroke={`${config.glassBorder}`} strokeWidth="1.2" />

        <path
          d="M18,8 L18,22 C10,28 6,38 6,50 L6,90 C6,93 9,96 12,96 L42,96 C45,96 48,93 48,90 L48,50 C48,38 44,28 36,22 L36,8 Z"
          fill={config.glass}
          stroke={config.glassBorder}
          strokeWidth="1.2"
        />

        <motion.rect
          x="6"
          width="42"
          y={fillY}
          height={fillH}
          fill="url(#vesselFill)"
          clipPath="url(#vesselClip)"
          animate={{ y: fillY, height: fillH }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        {/* Light particles “stored” in the vessel */}
        {!isSilence && (
          <g clipPath="url(#vesselClip)">
            {particles.map((p, idx) => (
              <motion.circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill={fillColor}
                opacity={0.12}
                animate={{
                  opacity: [0.05, 0.22 + fillPercent * 0.28, 0.05],
                  cy: [p.y + 2, p.y - 2 - fillPercent * 10, p.y + 2],
                }}
                transition={{ duration: 3.5 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </g>
        )}

        {fillH > 4 && (
          <motion.path
            d={`M6,${fillY + 2} Q16,${fillY - 2} 27,${fillY + 2} Q38,${fillY + 6} 48,${fillY + 2}`}
            fill="none"
            stroke={`${fillColor}`}
            strokeWidth="1.5"
            strokeOpacity="0.8"
            clipPath="url(#vesselClip)"
            animate={{
              d: [
                `M6,${fillY + 2} Q16,${fillY - 3} 27,${fillY + 2} Q38,${fillY + 7} 48,${fillY + 2}`,
                `M6,${fillY + 2} Q16,${fillY + 5} 27,${fillY + 2} Q38,${fillY - 2} 48,${fillY + 2}`,
                `M6,${fillY + 2} Q16,${fillY - 3} 27,${fillY + 2} Q38,${fillY + 7} 48,${fillY + 2}`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <path d="M18,8 L18,22 C10,28 6,38 6,50 L6,90 C6,93 9,96 12,96 L42,96 C45,96 48,93 48,90 L48,50 C48,38 44,28 36,22 L36,8 Z" fill="url(#vesselGlass)" />

        <rect
          x="16"
          y="2"
          width="22"
          height="8"
          rx="2.5"
          fill={config.glass}
          stroke={config.glassBorder}
          strokeWidth="1.2"
        />
        <rect x="20" y="0" width="14" height="4" rx="2" fill={glowColor} opacity="0.75" />

        {!isSilence && (
          <motion.ellipse
            cx="27"
            cy={fillY + 4}
            rx="10"
            ry="2"
            fill={fillColor}
            opacity="0.45"
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {[0.25, 0.5, 0.75].map((tick) => {
          const ty = 90 - tick * vesselInnerH;
          return <line key={tick} x1="7" y1={ty} x2="10" y2={ty} stroke={config.glassBorder} strokeWidth="0.8" />;
        })}
      </svg>

      {/* Festival orbit: triple mining icons */}
      {isRich && !isSilence && (
        <motion.div
          className="absolute"
          style={{ width: "78px", height: "78px", top: "10px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          {[
            { t: "☀", color: "#fbbf24", deg: 0 },
            { t: "〰", color: "#c4b5fd", deg: 120 },
            { t: "≋", color: "#7dd3fc", deg: 240 },
          ].map((i) => (
            <div
              key={i.t}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `translate(-50%, -50%) rotate(${i.deg}deg) translate(36px) rotate(${-i.deg}deg)`,
                color: i.color,
                fontSize: "12px",
                textShadow: `0 0 10px ${i.color}`,
              }}
              aria-hidden
            >
              {i.t}
            </div>
          ))}
        </motion.div>
      )}

      <motion.div
        className="mt-1 px-1.5 py-0.5 rounded text-center"
        style={{
          background: config.glass,
          border: `1px solid ${config.glassBorder}`,
          backdropFilter: "blur(8px)",
        }}
      >
        <span
          className="tabular-nums"
          style={{
            color: glowColor,
            fontFamily: "var(--font-zen-kaku), sans-serif",
            fontSize: "11px",
            fontWeight: 500,
            textShadow: `0 0 8px ${glowColor}`,
          }}
        >
          {Math.round(energyLevel)}%
        </span>
      </motion.div>

      <span style={{ color: config.textMuted, fontSize: "8px", marginTop: "2px", letterSpacing: "0.08em" }}>VESSEL</span>
    </motion.div>
  );
}

