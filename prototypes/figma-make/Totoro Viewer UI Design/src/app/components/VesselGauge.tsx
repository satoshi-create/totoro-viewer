import { motion } from 'motion/react';
import type { PhaseConfig } from '../App';

interface Props {
  energyLevel: number;
  config: PhaseConfig;
  isRich: boolean;
  isSilence: boolean;
}

export function VesselGauge({ energyLevel, config, isRich, isSilence }: Props) {
  const fillColor = isSilence
    ? '#f97316'
    : isRich
    ? '#34d399'
    : config.accentColor;

  const glowColor = isSilence ? '#f97316' : isRich ? '#10b981' : config.glow;
  const fillPercent = energyLevel / 100;
  // Vessel is 72px tall inside, fill goes from bottom up
  const vesselInnerH = 62;
  const fillH = vesselInnerH * fillPercent;
  const fillY = 88 - fillH; // bottom of vessel interior at ~88

  return (
    <motion.div
      className="absolute top-3 right-3 z-20 flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {/* Pulsing glow ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '54px',
          height: '54px',
          top: '14px',
          background: 'transparent',
          border: `2px solid ${glowColor}`,
          boxShadow: `0 0 18px ${glowColor}60, 0 0 36px ${glowColor}30`,
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: isRich ? 1.2 : 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Vessel SVG */}
      <svg width="54" height="108" viewBox="0 0 54 108">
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
            {/* Vessel shape clip */}
            <path d="M18,8 L18,22 C10,28 6,38 6,50 L6,90 C6,93 9,96 12,96 L42,96 C45,96 48,93 48,90 L48,50 C48,38 44,28 36,22 L36,8 Z" />
          </clipPath>
          <filter id="liquidBlur">
            <feTurbulence type="fractalNoise" baseFrequency="0.06 0.04" numOctaves="2" seed="2" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>

        {/* Vessel neck */}
        <rect x="18" y="4" width="18" height="20" rx="3" fill="transparent" stroke={`${config.glassBorder}`} strokeWidth="1.2" />

        {/* Vessel body outline */}
        <path
          d="M18,8 L18,22 C10,28 6,38 6,50 L6,90 C6,93 9,96 12,96 L42,96 C45,96 48,93 48,90 L48,50 C48,38 44,28 36,22 L36,8 Z"
          fill={config.glass}
          stroke={config.glassBorder}
          strokeWidth="1.2"
        />

        {/* Liquid fill */}
        <motion.rect
          x="6"
          width="42"
          y={fillY}
          height={fillH}
          fill="url(#vesselFill)"
          clipPath="url(#vesselClip)"
          animate={{ y: fillY, height: fillH }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />

        {/* Liquid surface wave */}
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
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Glass sheen */}
        <path
          d="M18,8 L18,22 C10,28 6,38 6,50 L6,90 C6,93 9,96 12,96 L42,96 C45,96 48,93 48,90 L48,50 C48,38 44,28 36,22 L36,8 Z"
          fill="url(#vesselGlass)"
        />

        {/* Cap / stopper */}
        <rect x="16" y="2" width="22" height="8" rx="2.5"
          fill={config.glass}
          stroke={config.glassBorder}
          strokeWidth="1.2"
        />
        <rect x="20" y="0" width="14" height="4" rx="2"
          fill={glowColor}
          opacity="0.75"
        />

        {/* Glow sheen on fill */}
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

        {/* Tick marks */}
        {[0.25, 0.5, 0.75].map(tick => {
          const ty = 90 - tick * vesselInnerH;
          return <line key={tick} x1="7" y1={ty} x2="10" y2={ty} stroke={config.glassBorder} strokeWidth="0.8" />;
        })}
      </svg>

      {/* Percentage label */}
      <motion.div
        className="mt-1 px-1.5 py-0.5 rounded text-center"
        style={{
          background: config.glass,
          border: `1px solid ${config.glassBorder}`,
          backdropFilter: 'blur(8px)',
        }}
      >
        <span
          className="tabular-nums"
          style={{
            color: glowColor,
            fontFamily: "'Zen Kaku Gothic New', sans-serif",
            fontSize: '11px',
            fontWeight: 500,
            textShadow: `0 0 8px ${glowColor}`,
          }}
        >
          {Math.round(energyLevel)}%
        </span>
      </motion.div>

      {/* Label */}
      <span style={{ color: config.textMuted, fontSize: '8px', marginTop: '2px', letterSpacing: '0.08em' }}>
        VESSEL
      </span>
    </motion.div>
  );
}
