"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PhaseConfig } from "@/src/lib/totoro/types";

const NARRATIVES = {
  rich: [
    "The spirits dance joyfully in the solar bloom — Fudo-Tokens pour like golden rivers from the ridge.",
    "A thousand butterflies herald the great harvest. The Shrine Node burns with sacred light.",
    "The frogs chorus at the canal's edge. All nodes align. The watershed overflows with electric grace.",
    "Hinoharu sings. The spirits are free. Energy cascades from the heavens, unbound.",
    "The Solar Node roars with life. The water wheel turns endlessly — the epoch of abundance is now.",
  ],
  normal: [
    "The spirits rest in cedar shade. The ridge keeps its covenant, steady as the mountain's breath.",
    "The canal murmurs faithfully. Tokens gather like morning dew on ancient, moss-covered stone.",
    "A lone butterfly circles the shrine. The basin breathes its measured rhythm, patient and true.",
    "Mist rises slowly from the paddies. The Solar Node stirs — the watershed wakens with purpose.",
    "The frogs sing at the water's edge. Hinoharu flows between silence and light.",
  ],
  silence: [
    "Fog rolls heavy through the valley. The spirits retreat into the Shrine, awaiting the dawn.",
    "The ridge grows still. Only the faint echo of the canal persists through the heavy mist.",
    "Silence falls on Hinoharu. The spirits sleep within the Torii, dreaming of light.",
    "The energy whispers, barely a breath. The watershed waits, patient, in the deep fog.",
    "Heavy clouds shroud the Solar Node. The frogs submerge. The basin enters its sacred silence.",
  ],
} satisfies Record<string, string[]>;

const HARMONY_LINE = "流域のすべての力が重なり合っています";

interface Props {
  config: PhaseConfig;
  energyLevel: number;
  isRich: boolean;
  isSilence: boolean;
  /** 太陽・風・水が同時に高まったときのナラティブ */
  isHarmony?: boolean;
}

export function NarrativeBox({ config, isRich, isSilence, isHarmony = false }: Props) {
  const key = isHarmony ? "harmony" : isRich ? "rich" : isSilence ? "silence" : "normal";
  const lines = isHarmony
    ? [HARMONY_LINE]
    : isRich
      ? NARRATIVES.rich
      : isSilence
        ? NARRATIVES.silence
        : NARRATIVES.normal;
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setIdx(0);
  }, [key]);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((prev) => (prev + 1) % lines.length);
        setVisible(true);
      }, 800);
    }, 9000);
    return () => clearInterval(t);
  }, [key, lines.length]);

  const glowIntensity = isRich ? "0 0 30px" : isSilence ? "0 0 10px" : "0 0 18px";

  return (
    <div className="pointer-events-none absolute bottom-3 left-3 right-16 z-10 sm:bottom-4 sm:left-4 sm:right-20 lg:bottom-6 lg:left-1/2 lg:right-auto lg:z-20 lg:max-w-xl lg:-translate-x-1/2 lg:px-2">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={`${key}-${idx}`}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              background: config.glass,
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: `1px solid ${config.glassBorder}`,
              borderRadius: "12px",
              padding: "10px 14px",
              boxShadow: `${glowIntensity} ${config.glow}40, inset 0 1px 0 rgba(255,255,255,0.1)`,
            }}
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <motion.div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${config.glow}80, transparent)` }} />
              <span style={{ color: config.accentColor, fontSize: "8px", letterSpacing: "0.14em" }}>
                {isHarmony
                  ? "✦ BASIN HARMONY"
                  : isRich
                    ? "◆ SPIRIT BLOOM"
                    : isSilence
                      ? "◇ SILENCE VEIL"
                      : "◈ STATUS"}
              </span>
              <motion.div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${config.glow}80, transparent)` }} />
            </div>

            <p
              style={{
                color: config.text,
                fontFamily: "var(--font-zen-antique-soft), serif",
                fontSize: "12.5px",
                lineHeight: "1.65",
                textShadow: `0 1px 8px ${config.glow}50`,
                opacity: isSilence ? 0.75 : 1,
              }}
            >
              {lines[idx]}
            </p>

            <div className="flex justify-center gap-1 mt-2">
              {lines.map((_, i) => (
                <motion.div
                  key={i}
                  className="rounded-full"
                  style={{
                    width: i === idx ? "14px" : "4px",
                    height: "4px",
                    background: i === idx ? config.accentColor : config.glassBorder,
                    transition: "all 0.4s ease",
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

