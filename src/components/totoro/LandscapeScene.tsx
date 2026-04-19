"use client";

import type { CSSProperties } from "react";
import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Mode, PhaseConfig, SolarPhase } from "@/src/lib/totoro/types";

/** Emaki 横長シーン（広画面で水系・段丘が続く） */
const SCENE_W = 2200;

interface Props {
  config: PhaseConfig;
  mode: Mode;
  isRich: boolean;
  isSilence: boolean;
  phase: SolarPhase;
  /** 平滑化された風力ゲージ（0–100） */
  windPower: number;
  /** 突風を含む揺れ用の専用値（未指定時は windPower のみ使用） */
  windEffect?: number;
}

function Butterfly({
  x,
  y,
  color,
  accentColor,
  delay,
  scale = 1,
  hide,
}: {
  x: number;
  y: number;
  color: string;
  accentColor: string;
  delay: number;
  scale?: number;
  hide?: boolean;
}) {
  if (hide) return null;
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        x: [x, x + 28, x + 55, x + 38, x + 70],
        y: [y, y - 14, y + 8, y - 18, y - 4],
      }}
      transition={{
        duration: 10 + delay * 2,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
        opacity: { duration: 1.5 },
      }}
    >
      <motion.g animate={{ scaleX: [1, 0.15, 1, 0.15, 1] }} transition={{ duration: 0.55, repeat: Infinity, delay }}>
        <ellipse cx={-9 * scale} cy={-3 * scale} rx={11 * scale} ry={7 * scale} fill={color} opacity="0.85" />
        <ellipse cx={9 * scale} cy={-3 * scale} rx={11 * scale} ry={7 * scale} fill={color} opacity="0.85" />
        <ellipse cx={-7 * scale} cy={4 * scale} rx={7 * scale} ry={4.5 * scale} fill={accentColor} opacity="0.7" />
        <ellipse cx={7 * scale} cy={4 * scale} rx={7 * scale} ry={4.5 * scale} fill={accentColor} opacity="0.7" />
        <ellipse cx={0} cy={0} rx={2 * scale} ry={5 * scale} fill="#1a140a" opacity="0.9" />
        <circle cx={0} cy={-6 * scale} r={1.5 * scale} fill="#1a140a" />
      </motion.g>
    </motion.g>
  );
}

function Frog({ x, y, delay, hide }: { x: number; y: number; delay: number; hide?: boolean }) {
  if (hide) return null;
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [y, y - 12, y, y - 8, y] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        repeatDelay: 3 + delay,
        ease: "easeInOut",
        opacity: { duration: 1 },
      }}
    >
      <g transform={`translate(${x},0)`}>
        <ellipse cx={0} cy={0} rx={8} ry={5.5} fill="#4a8e30" />
        <circle cx={-5} cy={-3} r={3.5} fill="#3d7828" />
        <circle cx={5} cy={-3} r={3.5} fill="#3d7828" />
        <circle cx={-5} cy={-4} r={1.8} fill="#d4f56a" />
        <circle cx={5} cy={-4} r={1.8} fill="#d4f56a" />
        <circle cx={-5} cy={-4.2} r={0.9} fill="#111" />
        <circle cx={5} cy={-4.2} r={0.9} fill="#111" />
        <path d="M-3,2 Q0,4 3,2" fill="none" stroke="#2a5a18" strokeWidth="0.7" />
      </g>
    </motion.g>
  );
}

function Firefly({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.circle
      cx={0}
      cy={0}
      r={1.8}
      fill="#d4f56a"
      initial={{ x, y, opacity: 0 }}
      animate={{ opacity: [0, 1, 0.6, 0], x: [x, x + 15, x + 5, x + 22], y: [y, y - 10, y + 5, y - 8] }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
      filter="url(#fireflyGlow)"
    />
  );
}

function ToriiGate({ x, y, config, isRich }: { x: number; y: number; config: PhaseConfig; isRich: boolean }) {
  const glow = isRich ? 1 : 0.5;
  return (
    <g transform={`translate(${x},${y})`}>
      <motion.ellipse
        cx={0}
        cy={76}
        rx={40}
        ry={12}
        fill={`rgba(255,140,50,${0.15 * glow})`}
        animate={{ rx: [40, 50, 40], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <rect x={-22} y={18} width={7} height={60} rx={2} fill="#8b3520" />
      <rect x={15} y={18} width={7} height={60} rx={2} fill="#8b3520" />
      <rect x={-25} y={14} width={13} height={6} rx={2} fill="#a03e28" />
      <rect x={12} y={14} width={13} height={6} rx={2} fill="#a03e28" />
      <path d="M-32,14 Q0,2 32,14 L30,20 Q0,8 -30,20 Z" fill="#8b3520" />
      <rect x={-20} y={30} width={40} height={5} rx={1.5} fill="#9e3e2a" />
      <motion.circle
        cx={0}
        cy={-2}
        r={12}
        fill="rgba(255,200,50,0)"
        stroke={`rgba(255,200,50,${0.6 * glow})`}
        strokeWidth={1.5}
        animate={{ r: [12, 18, 12], opacity: [0.6, 0.2, 0.6] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
      <motion.circle
        cx={0}
        cy={-2}
        r={6}
        fill={`rgba(255,220,80,${0.75 * glow})`}
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <g transform="translate(-55, 50)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 14}, 0)`}>
            <rect x={0} y={0} width={12} height={16} rx={1} fill="#1a3a6a" stroke="#4a8ab0" strokeWidth="0.5" />
            <line x1={6} y1={0} x2={6} y2={16} stroke="#4a8ab0" strokeWidth="0.4" />
            <line x1={0} y1={8} x2={12} y2={8} stroke="#4a8ab0" strokeWidth="0.4" />
            <motion.rect
              x={0}
              y={0}
              width={12}
              height={16}
              rx={1}
              fill={`rgba(100,180,255,${0.2 * glow})`}
              animate={{ opacity: [0.2 * glow, 0.4 * glow, 0.2 * glow] }}
              transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
            />
          </g>
        ))}
      </g>
    </g>
  );
}

function CedarTree({ x, y, h, config }: { x: number; y: number; h: number; config: PhaseConfig }) {
  const tw = h * 0.35;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-2.5} y={-h * 0.22} width={5} height={h * 0.22} fill="#5a3a18" />
      <polygon points={`0,${-h} ${-tw},${-h * 0.22} ${tw},${-h * 0.22}`} fill={config.hill1} />
      <polygon points={`0,${-h * 0.72} ${-tw * 1.1},${-h * 0.28} ${tw * 1.1},${-h * 0.28}`} fill={config.hill2} />
      <polygon points={`0,${-h * 0.48} ${-tw * 1.2},${-h * 0.1} ${tw * 1.2},${-h * 0.1}`} fill={config.hill1} />
    </g>
  );
}

function WaterWheel({ x, y, config, isRich }: { x: number; y: number; config: PhaseConfig; isRich: boolean }) {
  const round = (n: number) => Math.round(n * 1000) / 1000;
  return (
    <g transform={`translate(${x},${y})`}>
      <motion.g
        animate={{ rotate: [0, 360] }}
        transition={{ duration: isRich ? 4 : 10, repeat: Infinity, ease: "linear" }}
        style={{ originX: "0px", originY: "0px" }}
      >
        <circle cx={0} cy={0} r={18} fill="none" stroke="#7a5520" strokeWidth={2.5} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          const px = round(Math.cos(rad) * 9);
          const py = round(Math.sin(rad) * 9);
          return (
            <rect
              key={i}
              x={px - 3}
              y={py - 5}
              width={8}
              height={10}
              rx={1}
              fill="#6a4818"
              transform={`rotate(${a}, ${px}, ${py})`}
            />
          );
        })}
        <circle cx={0} cy={0} r={4} fill="#5a3810" />
      </motion.g>
      <rect x={-3} y={18} width={6} height={20} fill="#5a3810" />
      <motion.circle
        cx={0}
        cy={0}
        r={22}
        fill="none"
        stroke={config.water}
        strokeWidth={1}
        animate={{ opacity: [0.3, 0.7, 0.3], r: [22, 26, 22] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
    </g>
  );
}

function CelestialBody({ phase, config }: { phase: SolarPhase; config: PhaseConfig }) {
  const isNight = phase === "night" || phase === "dusk";
  const isDawn = phase === "dawn";
  const isMidday = phase === "midday";

  const cx =
    phase === "sunrise"
      ? 100
      : phase === "morning"
        ? 200
        : phase === "midday"
          ? 400
          : phase === "afternoon"
            ? 600
            : phase === "sunset"
              ? 820
              : phase === "dusk"
                ? 950
                : 800;

  const cy = isMidday ? 35 : phase === "morning" || phase === "afternoon" ? 55 : 75;

  if (isNight || isDawn) {
    return (
      <g transform={`translate(${isDawn ? 100 : 800}, 60)`}>
        <motion.circle cx={0} cy={0} r={20} fill="#fffde7" opacity={0.9} animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 4, repeat: Infinity }} />
        <circle cx={7} cy={-5} r={16} fill={config.skyTop} opacity={0.85} />
        <circle cx={0} cy={0} r={28} fill="rgba(255,253,231,0.08)" />
      </g>
    );
  }

  const sunColor = phase === "sunrise" ? "#ff9800" : phase === "sunset" ? "#ff5722" : "#fff176";
  const sunGlow = phase === "sunrise" ? "rgba(255,152,0,0.3)" : phase === "sunset" ? "rgba(255,87,34,0.3)" : "rgba(255,241,118,0.2)";

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <motion.circle cx={0} cy={0} r={36} fill={sunGlow} animate={{ r: [36, 44, 36] }} transition={{ duration: 4, repeat: Infinity }} />
      <motion.circle cx={0} cy={0} r={22} fill={sunColor} animate={{ opacity: [0.9, 1, 0.9] }} transition={{ duration: 2, repeat: Infinity }} />
      {isMidday && <motion.circle cx={0} cy={0} r={28} fill="rgba(255,241,118,0.25)" animate={{ r: [28, 38, 28] }} transition={{ duration: 3, repeat: Infinity }} />}
    </g>
  );
}

export function LandscapeScene({ config, mode, isRich, isSilence, phase, windPower, windEffect }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // ゲージの風と「揺れチャネル」を混ぜ、林冠の動きに突風の気配だけ足す
  const effect = windEffect ?? windPower;
  const wind01 = Math.min(1, Math.max(0, (windPower * 0.55 + effect * 0.45) / 100));
  const cloudDur = 28 - wind01 * 18;
  const sway = 2 + wind01 * 6;

  const spiritCount = isSilence ? 1 : isRich ? 6 : 3;
  const frogsCount = isSilence ? 0 : isRich ? 4 : 2;

  const butterflies = [
    { x: 280, y: 160, color: "#fbbf24", accent: "#f59e0b", delay: 0 },
    { x: 430, y: 148, color: "#c084fc", accent: "#a855f7", delay: 1.8 },
    { x: 560, y: 168, color: "#6ee7b7", accent: "#10b981", delay: 0.9 },
    { x: 175, y: 188, color: "#fca5a5", accent: "#ef4444", delay: 2.5 },
    { x: 700, y: 158, color: "#93c5fd", accent: "#3b82f6", delay: 1.2 },
    { x: 820, y: 175, color: "#fde68a", accent: "#f59e0b", delay: 3.1 },
    { x: 1280, y: 162, color: "#a7f3d0", accent: "#34d399", delay: 0.4 },
    { x: 1520, y: 150, color: "#ddd6fe", accent: "#8b5cf6", delay: 2.1 },
    { x: 1780, y: 172, color: "#fecdd3", accent: "#fb7185", delay: 1.1 },
    { x: 1980, y: 155, color: "#bae6fd", accent: "#0ea5e9", delay: 2.8 },
  ];

  const frogs = [
    { x: 740, y: 282, delay: 0 },
    { x: 820, y: 284, delay: 2.5 },
    { x: 920, y: 281, delay: 1.5 },
    { x: 1050, y: 283, delay: 3.2 },
    { x: 1380, y: 280, delay: 1.2 },
    { x: 1620, y: 284, delay: 2.8 },
    { x: 1880, y: 281, delay: 0.6 },
    { x: 2050, y: 283, delay: 3.5 },
  ];

  const fireflies =
    (phase === "night" || phase === "dusk" || phase === "dawn") && isRich
      ? [
          { x: 320, y: 200, delay: 0 },
          { x: 480, y: 185, delay: 1.5 },
          { x: 650, y: 215, delay: 0.8 },
          { x: 890, y: 190, delay: 2.2 },
          { x: 1250, y: 205, delay: 0.5 },
          { x: 1580, y: 188, delay: 1.9 },
          { x: 1920, y: 208, delay: 1.1 },
        ]
      : [];

  const hillFilter = mode === "Urban" ? "saturate(0.5) hue-rotate(200deg)" : mode === "Mobility" ? "hue-rotate(20deg)" : "none";

  return (
    <div
      ref={scrollRef}
      className="landscape-scroll totoro-immersive h-full w-full overflow-x-auto overflow-y-hidden lg:overflow-x-hidden"
      style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } as CSSProperties}
    >
      <style>{`.landscape-scroll::-webkit-scrollbar { display: none; }`}</style>
      <svg
        viewBox={`0 0 ${SCENE_W} 320`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full min-w-[2200px] lg:min-w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="fogFilter" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.008" numOctaves="3" seed="5" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="fireflyGlow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softBloom" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feBlend in="SourceGraphic" in2="blur" mode="screen" />
          </filter>
          <linearGradient id="canalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={config.waterHighlight} />
            <stop offset="100%" stopColor={config.water} />
          </linearGradient>
          <radialGradient id="shrineBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={config.bloomColor} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <CelestialBody phase={phase} config={config} />

        {/* ── Wind-driven cloud layer ── */}
        <g opacity={mode === "Urban" ? 0.35 : 0.55}>
          <motion.g animate={{ x: [0, -120, 0] }} transition={{ duration: cloudDur, repeat: Infinity, ease: "linear" }}>
            <ellipse cx={420} cy={58} rx={90} ry={28} fill="white" opacity="0.45" />
            <ellipse cx={360} cy={66} rx={65} ry={24} fill="white" opacity="0.35" />
            <ellipse cx={520} cy={70} rx={55} ry={20} fill="white" opacity="0.32" />
          </motion.g>
          <motion.g animate={{ x: [0, 160, 0] }} transition={{ duration: cloudDur + 8, repeat: Infinity, ease: "linear" }}>
            <ellipse cx={1550} cy={52} rx={110} ry={32} fill="white" opacity="0.35" />
            <ellipse cx={1480} cy={60} rx={75} ry={26} fill="white" opacity="0.28" />
          </motion.g>
        </g>

        {(phase === "morning" || phase === "midday" || phase === "afternoon") && (
          <g opacity="0.55">
            <motion.g animate={{ x: [0, 30, 0] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}>
              <ellipse cx={350} cy={68} rx={55} ry={20} fill="white" opacity="0.6" />
              <ellipse cx={330} cy={72} rx={35} ry={16} fill="white" opacity="0.5" />
              <ellipse cx={380} cy={74} rx={30} ry={14} fill="white" opacity="0.5" />
            </motion.g>
            <motion.g animate={{ x: [0, -20, 0] }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}>
              <ellipse cx={800} cy={55} rx={65} ry={22} fill="white" opacity="0.5" />
              <ellipse cx={775} cy={60} rx={42} ry={17} fill="white" opacity="0.45" />
            </motion.g>
          </g>
        )}

        <g style={{ filter: hillFilter }}>
          <path
            d="M0,195 L55,135 L105,155 L175,95 L255,128 L330,90 L415,125 L490,85 L570,118 L650,78 L730,112 L810,76 L890,110 L975,80 L1055,112 L1130,82 L1200,108 L1360,92 L1520,110 L1680,85 L1840,118 L2000,96 L2200,108 L2200,320 L0,320 Z"
            fill={config.mountain1}
          />
          <path
            d="M0,238 L70,178 L138,205 L215,158 L295,190 L375,148 L460,180 L545,140 L625,172 L710,132 L790,165 L875,128 L958,164 L1040,136 L1125,170 L1200,150 L1380,168 L1560,152 L1740,172 L1920,148 L2100,165 L2200,154 L2200,320 L0,320 Z"
            fill={config.mountain2}
          />
        </g>

        <path
          d="M0,272 Q80,248 160,262 Q240,250 320,264 Q400,250 480,260 Q560,248 640,262 Q720,250 800,265 Q880,253 960,268 Q1040,255 1120,270 Q1160,264 1200,272 L1380,268 Q1580,254 1780,268 Q1980,258 2200,270 L2200,320 L0,320 Z"
          fill={config.hill1}
          style={{ filter: hillFilter }}
        />
        <rect x="0" y="298" width={SCENE_W} height="22" fill={config.ground} />

        {mode === "Rural" && (
          <g transform="translate(500, 268)">
            <rect x={0} y={0} width={185} height={20} rx={2} fill={config.water} opacity="0.45" />
            {[35, 70, 105, 140].map((ox) => (
              <line key={ox} x1={ox} y1={0} x2={ox} y2={20} stroke={config.waterHighlight} strokeWidth="0.6" opacity="0.6" />
            ))}
            <line x1={0} y1={10} x2={185} y2={10} stroke={config.waterHighlight} strokeWidth="0.5" opacity="0.5" />
            <motion.path d="M5,6 Q35,3 70,7 Q105,3 140,7 Q165,4 180,7" fill="none" stroke={config.waterHighlight} strokeWidth="1" opacity="0.65" animate={{ opacity: [0.4, 0.75, 0.4] }} transition={{ duration: 2.5, repeat: Infinity }} />
          </g>
        )}

        {mode === "Urban" && (
          <g opacity="0.65">
            {[
              { x: 80, h: 100, w: 35 },
              { x: 125, h: 75, w: 28 },
              { x: 160, h: 120, w: 40 },
              { x: 850, h: 90, w: 32 },
              { x: 895, h: 110, w: 38 },
              { x: 940, h: 65, w: 25 },
              { x: 1280, h: 88, w: 30 },
              { x: 1325, h: 105, w: 36 },
              { x: 1580, h: 72, w: 26 },
              { x: 1750, h: 95, w: 34 },
              { x: 1920, h: 118, w: 40 },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y={238 - b.h} width={b.w} height={b.h} fill={config.mountain2} />
                {Array.from({ length: Math.floor(b.h / 18) }).map((_, r) =>
                  Array.from({ length: Math.floor(b.w / 12) }).map((_, c) => (
                    <motion.rect
                      key={`${r}-${c}`}
                      x={b.x + 4 + c * 12}
                      y={238 - b.h + 8 + r * 16}
                      width={6}
                      height={8}
                      rx={1}
                      fill={config.accentColor}
                      opacity="0.5"
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 3 + r * 0.5, delay: (r + c) * 0.3, repeat: Infinity }}
                    />
                  )),
                )}
              </g>
            ))}
          </g>
        )}

        {/* Urban: balcony railing + single panel */}
        {mode === "Urban" && (
          <g>
            <rect x={0} y={270} width={SCENE_W} height={6} fill="rgba(255,255,255,0.10)" />
            {Array.from({ length: 18 }, (_, i) => (
              <rect key={i} x={40 + i * 120} y={242} width={10} height={34} fill="rgba(255,255,255,0.08)" />
            ))}
            <g transform="translate(240, 236)">
              <rect x={0} y={0} width={78} height={44} rx={4} fill="rgba(5,25,55,0.65)" stroke="rgba(120,200,255,0.35)" strokeWidth={1} />
              {[1, 2, 3].map((i) => (
                <line key={i} x1={(78 / 4) * i} y1={0} x2={(78 / 4) * i} y2={44} stroke="rgba(120,200,255,0.18)" strokeWidth={1} />
              ))}
              <motion.rect
                x={0}
                y={0}
                width={78}
                height={44}
                rx={4}
                fill={config.accentColor}
                opacity={0.08 + wind01 * 0.06}
                animate={{ opacity: [0.06, 0.14 + wind01 * 0.08, 0.06] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>
          </g>
        )}

        {/* Mobility: moving dragon vein line */}
        {mode === "Mobility" && (
          <g opacity="0.9">
            <motion.path
              d={`M0,210 C220,180 420,240 650,205 C900,165 1120,250 1420,205 C1700,165 1900,240 ${SCENE_W},205`}
              fill="none"
              stroke={config.waterHighlight}
              strokeWidth={2}
              strokeOpacity={0.35 + wind01 * 0.25}
              animate={{ strokeDashoffset: [0, -240] }}
              style={{ strokeDasharray: "14 10" }}
              transition={{ duration: 6 + (1 - wind01) * 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d={`M0,225 C240,260 520,180 760,230 C1040,290 1260,190 1540,238 C1820,285 1980,200 ${SCENE_W},235`}
              fill="none"
              stroke={config.glow}
              strokeWidth={1.4}
              strokeOpacity={0.18 + wind01 * 0.22}
              animate={{ strokeDashoffset: [0, 240] }}
              style={{ strokeDasharray: "10 12" }}
              transition={{ duration: 7 + (1 - wind01) * 10, repeat: Infinity, ease: "linear" }}
            />
          </g>
        )}

        <g>
          {[
            { x: 350, y: 265, h: 58 },
            { x: 375, y: 268, h: 50 },
            { x: 400, y: 266, h: 62 },
            { x: 430, y: 270, h: 45 },
            { x: 455, y: 267, h: 55 },
            { x: 480, y: 272, h: 42 },
          ].map((t, i) => (
            <motion.g
              key={i}
              animate={{ rotate: [-sway, sway, -sway] }}
              transition={{ duration: 3.2 + i * 0.35, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `${t.x}px ${t.y}px` }}
            >
              <CedarTree {...t} config={config} />
            </motion.g>
          ))}
        </g>

        <ToriiGate x={205} y={212} config={config} isRich={isRich} />

        {isRich && (
          <motion.ellipse cx={205} cy={250} rx={80} ry={45} fill="url(#shrineBloom)" animate={{ rx: [80, 100, 80], opacity: [0.6, 1, 0.6] }} transition={{ duration: 3, repeat: Infinity }} />
        )}

        <g>
          <path
            d={`M660,278 L${SCENE_W},278 L${SCENE_W},298 Q2050,302 1900,298 Q1750,302 1600,298 Q1450,302 1300,298 Q1150,302 1000,298 Q850,302 800,298 Q750,302 700,298 Q680,300 660,298 Z`}
            fill="url(#canalGrad)"
          />
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M665,${281 + i * 4} Q900,${278 + i * 4} 1150,${282 + i * 4} Q1400,${279 + i * 4} 1650,${282 + i * 4} Q1900,${279 + i * 4} 2150,${282 + i * 4} L${SCENE_W},${281 + i * 4}`}
              fill="none"
              stroke={config.waterHighlight}
              strokeWidth={1.2 - i * 0.3}
              opacity={0.55 - i * 0.12}
              animate={{ strokeDashoffset: [0, -80] }}
              style={{ strokeDasharray: "12 8" }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }}
            />
          ))}
          <path d={`M660,276 L${SCENE_W},276`} stroke={config.hill2} strokeWidth="2" />
          <path d={`M660,299 L${SCENE_W},299`} stroke={config.ground} strokeWidth="2" />
        </g>

        <WaterWheel x={710} y={268} config={config} isRich={isRich} />

        {butterflies.slice(0, spiritCount).map((b, i) => (
          <Butterfly key={i} x={b.x} y={b.y} color={b.color} accentColor={b.accent} delay={b.delay} hide={isSilence && i > 0} />
        ))}

        {frogs.slice(0, frogsCount).map((f, i) => (
          <Frog key={i} x={f.x} y={f.y} delay={f.delay} hide={isSilence} />
        ))}

        {fireflies.map((f, i) => (
          <Firefly key={i} {...f} />
        ))}

        {isRich && (
          <g filter="url(#softBloom)">
            {[
              { cx: 205, cy: 220, r: 8, color: "#fbbf24" },
              { cx: 400, cy: 240, r: 6, color: "#6ee7b7" },
              { cx: 710, cy: 255, r: 7, color: "#93c5fd" },
            ].map((p, i) => (
              <motion.circle
                key={i}
                cx={p.cx}
                cy={p.cy}
                r={p.r}
                fill={p.color}
                opacity="0.7"
                animate={{ r: [p.r, p.r * 1.8, p.r], opacity: [0.7, 0.3, 0.7] }}
                transition={{ duration: 2.5 + i * 0.5, repeat: Infinity }}
              />
            ))}
          </g>
        )}

        <AnimatePresence>
          {isSilence && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2 }}>
              <rect x={0} y={0} width={SCENE_W} height={320} fill={config.fogColor} filter="url(#fogFilter)" />
              <rect x={0} y={0} width={SCENE_W} height={320} fill={`rgba(200,210,220,0.18)`} />
              <motion.path
                d={`M0,290 Q400,275 800,290 Q1200,275 1600,290 Q2000,275 ${SCENE_W},290 L${SCENE_W},320 L0,320 Z`}
                fill="rgba(220,225,235,0.38)"
                animate={{
                  d: [
                    `M0,290 Q400,275 800,290 Q1200,275 1600,290 Q2000,275 ${SCENE_W},290 L${SCENE_W},320 L0,320 Z`,
                    `M0,284 Q400,295 800,284 Q1200,295 1600,284 Q2000,295 ${SCENE_W},284 L${SCENE_W},320 L0,320 Z`,
                    `M0,290 Q400,275 800,290 Q1200,275 1600,290 Q2000,275 ${SCENE_W},290 L${SCENE_W},320 L0,320 Z`,
                  ],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.g>
          )}
        </AnimatePresence>

        <motion.g transform={`translate(${SCENE_W - 30}, 290)`} opacity="0.5" animate={{ x: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <text fontSize="12" fill={config.textMuted} textAnchor="middle">
            ›
          </text>
        </motion.g>

        <text
          x={205}
          y={300}
          textAnchor="middle"
          fontSize="7.5"
          fill={config.textMuted}
          opacity="0.8"
          style={{ fontFamily: "var(--font-zen-kaku), sans-serif", letterSpacing: "0.08em" }}
        >
          ⛩ SOLAR NODE
        </text>
        <text
          x={720}
          y={312}
          textAnchor="middle"
          fontSize="7.5"
          fill={config.textMuted}
          opacity="0.8"
          style={{ fontFamily: "var(--font-zen-kaku), sans-serif", letterSpacing: "0.08em" }}
        >
          ≋ HYDRO NODE
        </text>
        <text
          x={1680}
          y={312}
          textAnchor="middle"
          fontSize="7.5"
          fill={config.textMuted}
          opacity="0.65"
          style={{ fontFamily: "var(--font-zen-kaku), sans-serif", letterSpacing: "0.08em" }}
        >
          ≋ BASIN FLOW
        </text>
      </svg>
    </div>
  );
}

