import { useState, useEffect, useMemo } from 'react';
import { BasinHeader } from './components/BasinHeader';
import { VesselGauge } from './components/VesselGauge';
import { LandscapeScene } from './components/LandscapeScene';
import { NarrativeBox } from './components/NarrativeBox';
import { MiningDashboard } from './components/MiningDashboard';

export type Mode = 'Urban' | 'Rural' | 'Mobility';
export type SolarPhase = 'dawn' | 'sunrise' | 'morning' | 'midday' | 'afternoon' | 'sunset' | 'dusk' | 'night';

export interface PhaseConfig {
  skyTop: string; skyMid: string; skyBottom: string;
  mountain1: string; mountain2: string;
  hill1: string; hill2: string; ground: string;
  water: string; waterHighlight: string;
  text: string; textMuted: string;
  glass: string; glassBorder: string;
  glow: string; accentColor: string;
  fogColor: string; bloomColor: string;
  starOpacity: number;
}

export const PHASES: Record<SolarPhase, PhaseConfig> = {
  dawn: {
    skyTop: '#0d0520', skyMid: '#3d1060', skyBottom: '#8a3a7a',
    mountain1: 'rgba(55,18,90,0.75)', mountain2: 'rgba(35,10,60,0.92)',
    hill1: '#241e3a', hill2: '#181228', ground: '#12100e',
    water: 'rgba(80,40,130,0.82)', waterHighlight: 'rgba(180,120,255,0.4)',
    text: '#ead8ff', textMuted: '#b090d0',
    glass: 'rgba(25,8,55,0.6)', glassBorder: 'rgba(160,100,220,0.3)',
    glow: '#a855f7', accentColor: '#d8b4fe', fogColor: 'rgba(160,120,200,0.38)', bloomColor: 'rgba(168,85,247,0.2)',
    starOpacity: 0.9,
  },
  sunrise: {
    skyTop: '#7c1d0a', skyMid: '#c2440a', skyBottom: '#f5a623',
    mountain1: 'rgba(110,40,20,0.65)', mountain2: 'rgba(70,22,8,0.85)',
    hill1: '#2f4a10', hill2: '#1e3008', ground: '#141e06',
    water: 'rgba(70,140,200,0.72)', waterHighlight: 'rgba(255,200,100,0.45)',
    text: '#fff0d4', textMuted: '#ffcc80',
    glass: 'rgba(180,60,10,0.22)', glassBorder: 'rgba(255,170,40,0.42)',
    glow: '#f97316', accentColor: '#fbbf24', fogColor: 'rgba(255,180,100,0.28)', bloomColor: 'rgba(251,191,36,0.22)',
    starOpacity: 0.1,
  },
  morning: {
    skyTop: '#0d4fa8', skyMid: '#3b93da', skyBottom: '#d4eeff',
    mountain1: 'rgba(45,80,135,0.5)', mountain2: 'rgba(28,58,100,0.72)',
    hill1: '#236b28', hill2: '#154a1a', ground: '#0f3212',
    water: 'rgba(20,155,220,0.78)', waterHighlight: 'rgba(120,220,255,0.45)',
    text: '#0a1820', textMuted: '#1e5480',
    glass: 'rgba(200,235,255,0.22)', glassBorder: 'rgba(60,155,235,0.38)',
    glow: '#38bdf8', accentColor: '#7dd3fc', fogColor: 'rgba(190,220,255,0.32)', bloomColor: 'rgba(56,189,248,0.2)',
    starOpacity: 0,
  },
  midday: {
    skyTop: '#024f8c', skyMid: '#0284c7', skyBottom: '#bae6fd',
    mountain1: 'rgba(20,75,130,0.48)', mountain2: 'rgba(10,50,95,0.7)',
    hill1: '#155724', hill2: '#0a3d16', ground: '#072810',
    water: 'rgba(0,130,200,0.82)', waterHighlight: 'rgba(100,210,255,0.5)',
    text: '#010a14', textMuted: '#0a3a60',
    glass: 'rgba(175,225,255,0.18)', glassBorder: 'rgba(0,175,255,0.32)',
    glow: '#06b6d4', accentColor: '#67e8f9', fogColor: 'rgba(170,220,255,0.28)', bloomColor: 'rgba(6,182,212,0.2)',
    starOpacity: 0,
  },
  afternoon: {
    skyTop: '#0e5fa0', skyMid: '#4ba3d8', skyBottom: '#fcd68a',
    mountain1: 'rgba(72,60,38,0.52)', mountain2: 'rgba(50,38,20,0.75)',
    hill1: '#256b2a', hill2: '#164818', ground: '#0f2e0e',
    water: 'rgba(28,165,232,0.72)', waterHighlight: 'rgba(150,230,255,0.42)',
    text: '#0a1218', textMuted: '#1e3c5a',
    glass: 'rgba(200,230,255,0.2)', glassBorder: 'rgba(90,165,240,0.36)',
    glow: '#f59e0b', accentColor: '#fde68a', fogColor: 'rgba(200,225,255,0.28)', bloomColor: 'rgba(245,158,11,0.18)',
    starOpacity: 0,
  },
  sunset: {
    skyTop: '#7f1d1d', skyMid: '#6d1d88', skyBottom: '#1a083a',
    mountain1: 'rgba(90,12,105,0.72)', mountain2: 'rgba(55,5,70,0.92)',
    hill1: '#1a4420', hill2: '#0e2c12', ground: '#080f07',
    water: 'rgba(105,5,148,0.72)', waterHighlight: 'rgba(230,80,255,0.38)',
    text: '#fce7f3', textMuted: '#f0abce',
    glass: 'rgba(110,5,130,0.3)', glassBorder: 'rgba(230,60,230,0.42)',
    glow: '#d946ef', accentColor: '#f0abcf', fogColor: 'rgba(180,60,210,0.32)', bloomColor: 'rgba(217,70,239,0.2)',
    starOpacity: 0.2,
  },
  dusk: {
    skyTop: '#13053a', skyMid: '#280a5e', skyBottom: '#0a0318',
    mountain1: 'rgba(35,8,70,0.85)', mountain2: 'rgba(18,4,40,0.95)',
    hill1: '#0e2812', hill2: '#060f08', ground: '#040804',
    water: 'rgba(58,0,105,0.75)', waterHighlight: 'rgba(140,60,255,0.35)',
    text: '#d4b8ff', textMuted: '#9270d8',
    glass: 'rgba(45,10,90,0.55)', glassBorder: 'rgba(120,70,210,0.38)',
    glow: '#7c3aed', accentColor: '#c4b5fd', fogColor: 'rgba(100,60,180,0.38)', bloomColor: 'rgba(124,58,237,0.2)',
    starOpacity: 0.7,
  },
  night: {
    skyTop: '#010306', skyMid: '#040c1e', skyBottom: '#08122a',
    mountain1: 'rgba(8,18,45,0.92)', mountain2: 'rgba(4,9,26,0.98)',
    hill1: '#050c06', hill2: '#030604', ground: '#020404',
    water: 'rgba(8,28,58,0.88)', waterHighlight: 'rgba(60,110,200,0.3)',
    text: '#93c5fd', textMuted: '#4a72a8',
    glass: 'rgba(4,14,42,0.62)', glassBorder: 'rgba(50,95,200,0.3)',
    glow: '#3b82f6', accentColor: '#93c5fd', fogColor: 'rgba(30,65,130,0.38)', bloomColor: 'rgba(59,130,246,0.15)',
    starOpacity: 1.0,
  },
};

function getSolarPhase(hour: number): SolarPhase {
  if (hour >= 4 && hour < 6) return 'dawn';
  if (hour >= 6 && hour < 8) return 'sunrise';
  if (hour >= 8 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 15) return 'midday';
  if (hour >= 15 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 19) return 'sunset';
  if (hour >= 19 && hour < 21) return 'dusk';
  return 'night';
}

export default function App() {
  const [energyLevel, setEnergyLevel] = useState(72);
  const [mode, setMode] = useState<Mode>('Rural');
  const [time, setTime] = useState(new Date());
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
      setTokenCount(p => parseFloat((p + Math.random() * 0.09 * (energyLevel / 100)).toFixed(2)));
      setSolarHarvest(p => Math.min(100, Math.max(0, p + (Math.random() - 0.47) * 2.5)));
      setHydroFlow(p => Math.min(100, Math.max(0, p + (Math.random() - 0.5) * 1.8)));
    }, 3500);
    return () => clearInterval(t);
  }, [energyLevel]);

  const bgStyle = {
    background: `linear-gradient(170deg, ${config.skyTop} 0%, ${config.skyMid} 45%, ${config.skyBottom} 100%)`,
    transition: 'background 3s ease-in-out',
    fontFamily: "'Zen Kaku Gothic New', sans-serif",
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen" style={{ background: '#000' }}>
      <div
        className="relative flex flex-col overflow-hidden w-full"
        style={{ ...bgStyle, maxWidth: '430px', height: '100dvh', minHeight: '667px', maxHeight: '932px' }}
      >
        {/* Starfield overlay for night/dawn/dusk */}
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
  const stars = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 55,
    r: Math.random() * 1.5 + 0.4,
    opacity: Math.random() * 0.7 + 0.3,
    animDelay: Math.random() * 4,
  })), []);
  return (
    <svg width="100%" height="100%" className="absolute inset-0">
      <defs>
        <style>{`
          @keyframes twinkle {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 1; }
          }
        `}</style>
      </defs>
      {stars.map(s => (
        <circle
          key={s.id}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="white"
          style={{ animation: `twinkle ${2 + s.animDelay}s ease-in-out infinite`, animationDelay: `${s.animDelay}s` }}
        />
      ))}
    </svg>
  );
}