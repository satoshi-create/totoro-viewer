"use client";

import { useEffect, useMemo, useState } from "react";
import type { UseMiningOptions } from "@/src/hooks/useMining";
import { BasinHeader } from "./BasinHeader";
import { LandscapeScene } from "./LandscapeScene";
import { MiningDashboard } from "./MiningDashboard";
import { NarrativeBox } from "./NarrativeBox";
import { VesselGauge } from "./VesselGauge";
import { useMining } from "@/src/hooks/useMining";
import { PHASES } from "@/src/lib/totoro/phases";
import { getSolarPhase } from "@/src/lib/totoro/solar";
import type { Mode } from "@/src/lib/totoro/types";

/** デモ時 true。false にすると Supabase 実機取得パス（未取得時は初期値を維持） */
const IS_DEMO_MINING = true;

export function TotoroMvp() {
  const [energyLevel, setEnergyLevel] = useState(72);
  const [mode, setMode] = useState<Mode>("Rural");
  /** SSR/初回ペイントとクライアントでズレないよう、マウント後にだけ実時刻を入れる */
  const [time, setTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);
  const [tokenCount, setTokenCount] = useState(1247.83);

  const miningOptions = useMemo<UseMiningOptions>(
    () => ({
      isDemo: IS_DEMO_MINING,
      pulseIntervalMs: 1000,
    }),
    [],
  );

  const { solarHarvest, hydroFlow, windPower, windEffect, isHarmony, lastUpdated } = useMining(miningOptions);

  const phase = getSolarPhase(time?.getHours() ?? 12);
  const config = PHASES[phase];
  const isRich = energyLevel > 85;
  const isSilence = energyLevel < 20;

  useEffect(() => {
    setMounted(true);
    setTime(new Date());
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setTokenCount((p) => parseFloat((p + Math.random() * 0.09 * (energyLevel / 100)).toFixed(2)));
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
    <div className="totoro-immersive flex min-h-dvh w-full flex-col items-stretch justify-stretch bg-black text-foreground">
      <div
        className="relative flex min-h-dvh w-full max-w-none flex-1 flex-col overflow-hidden"
        style={bgStyle}
      >
        {config.starOpacity > 0 && (
          <div
            className="pointer-events-none absolute inset-y-0 left-0 right-0 z-0"
            style={{ opacity: config.starOpacity }}
            aria-hidden
          >
            {/* Math.random をSSRと揃えないため、マウント後のみ描画 */}
            {mounted && <StarField />}
          </div>
        )}

        {/* 風景エリア（モバイルは全幅縦積み / デスクトップは左・中央で横に広がる） */}
        <div className="relative z-[1] flex min-h-0 min-w-0 flex-1 flex-col lg:z-[2]">
          {/* Headerは読みやすさ優先で中央寄せ */}
          <div className="relative z-30 mx-auto w-full max-w-none shrink-0 px-0 lg:max-w-screen-xl lg:px-4">
            <BasinHeader config={config} time={time} mode={mode} phase={phase} />
          </div>

          {/* 風景はデスクトップで全幅（フルブリード） */}
          <div className="relative z-[1] flex min-h-0 w-full max-w-none flex-1 flex-col lg:px-0">
            <div className="relative min-h-[260px] w-full flex-1 overflow-hidden">
              {/* 風景(canvas/SVG)は枠いっぱいに敷く */}
              <div className="absolute inset-0 z-0">
                <LandscapeScene
                  config={config}
                  mode={mode}
                  isRich={isRich}
                  isSilence={isSilence}
                  phase={phase}
                  windPower={windPower}
                  windEffect={windEffect}
                />
              </div>

              {/* UIオーバーレイは崩れないよう中央“覗き窓”に固定 */}
              <div className="pointer-events-none absolute inset-0 z-10 mx-auto w-full max-w-none lg:max-w-screen-xl lg:px-4">
                <VesselGauge energyLevel={energyLevel} config={config} isRich={isRich} isSilence={isSilence} />
                <NarrativeBox
                  config={config}
                  energyLevel={energyLevel}
                  isRich={isRich}
                  isSilence={isSilence}
                  isHarmony={isHarmony}
                />
              </div>
            </div>
          </div>
        </div>

        {/* マイニング：モバイルはボトムシート / lg は右サイドバー */}
        <MiningDashboard
          config={config}
          mode={mode}
          setMode={setMode}
          tokenCount={tokenCount}
          solarHarvest={solarHarvest}
          hydroFlow={hydroFlow}
          windPower={windPower}
          windEffect={windEffect}
          lastUpdated={lastUpdated}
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

