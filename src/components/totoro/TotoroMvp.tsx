"use client";

import { useEffect, useMemo, useState } from "react";
import { BasinHeader } from "./BasinHeader";
import { LandscapeScene } from "./LandscapeScene";
import { MiningDashboard } from "./MiningDashboard";
import { NarrativeBox } from "./NarrativeBox";
import { VesselGauge } from "./VesselGauge";
import { PHASES } from "@/src/lib/totoro/phases";
import { getSolarPhase } from "@/src/lib/totoro/solar";
import type { Mode } from "@/src/lib/totoro/types";

export function TotoroMvp() {
  const [energyLevel, setEnergyLevel] = useState(72);
  const [mode, setMode] = useState<Mode>("Rural");
  const [time, setTime] = useState(() => new Date());
  const [tokenCount, setTokenCount] = useState(1247.83);
  const [solarHarvest, setSolarHarvest] = useState(68);
  const [hydroFlow, setHydroFlow] = useState(52);

  const phase = getSolarPhase(time.getHours());
  const config = PHASES[phase];
  const isRich = energyLevel > 85;
  const isSilence = energyLevel < 20;

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setTokenCount((p) => parseFloat((p + Math.random() * 0.09 * (energyLevel / 100)).toFixed(2)));
      setSolarHarvest((p) => Math.min(100, Math.max(0, p + (Math.random() - 0.47) * 2.5)));
      setHydroFlow((p) => Math.min(100, Math.max(0, p + (Math.random() - 0.5) * 1.8)));
    }, 3500);
    return () => clearInterval(t);
  }, [energyLevel]);

  const bgStyle = useMemo(
    () => ({
      background: `linear-gradient(170deg, ${config.skyTop} 0%, ${config.skyMid} 45%, ${config.skyBottom} 100%)`,
      transition: "background 3s ease-in-out",
      fontFamily: "var(--font-zen-kaku), sans-serif",
    }),
    [config.skyBottom, config.skyMid, config.skyTop],
  );

  return (
    <div className="flex justify-center items-center w-full min-h-screen" style={{ background: "#000" }}>
      <div className="relative flex flex-col overflow-hidden w-full" style={{ ...bgStyle, maxWidth: "430px", height: "100dvh", minHeight: "667px", maxHeight: "932px" }}>
        {config.starOpacity > 0 && (
          <div className="absolute inset-0 pointer-events-none z-0" style={{ opacity: config.starOpacity }}>
            <StarField />
          </div>
        )}

        <BasinHeader config={config} time={time} mode={mode} phase={phase} />

        <div className="relative flex-1 overflow-hidden">
          <VesselGauge energyLevel={energyLevel} config={config} isRich={isRich} isSilence={isSilence} />
          <LandscapeScene config={config} mode={mode} isRich={isRich} isSilence={isSilence} phase={phase} />
          <NarrativeBox config={config} energyLevel={energyLevel} isRich={isRich} isSilence={isSilence} />
        </div>

        <MiningDashboard
          config={config}
          mode={mode}
          setMode={setMode}
          tokenCount={tokenCount}
          solarHarvest={solarHarvest}
          hydroFlow={hydroFlow}
          energyLevel={energyLevel}
          setEnergyLevel={setEnergyLevel}
          isRich={isRich}
          isSilence={isSilence}
        />
      </div>
    </div>
  );
}

function StarField() {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 55,
        r: Math.random() * 1.5 + 0.4,
        animDelay: Math.random() * 4,
      })),
    [],
  );

  return (
    <svg width="100%" height="100%" className="absolute inset-0" aria-hidden="true">
      <defs>
        <style>{`
          @keyframes twinkle {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 1; }
          }
        `}</style>
      </defs>
      {stars.map((s) => (
        <circle
          key={s.id}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="white"
          style={{
            animation: `twinkle ${2 + s.animDelay}s ease-in-out infinite`,
            animationDelay: `${s.animDelay}s`,
          }}
        />
      ))}
    </svg>
  );
}

