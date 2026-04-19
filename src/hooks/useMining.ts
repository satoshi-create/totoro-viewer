"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { generateNaturePulse } from "@/src/lib/totoro/mock";
import type { MiningPayload } from "@/src/lib/totoro/types";

/** 神経伝達の平滑化に相当 — 生パルスを一度に画面へ出さず、残像のように追従させる係数 */
const LERP_FACTOR = 0.085;

/** 風土のパルスが三位一体で高まったとみなす閾値（平滑化後の表示値で判定） */
const HARMONY_SOLAR = 72;
const HARMONY_WIND = 72;
const HARMONY_HYDRO = 72;

function lerp(current: number, target: number, t: number): number {
  return current + (target - current) * t;
}

/** 将来: Supabase の最新レコードから実機ペイロードを引く接続口 */
export async function fetchMiningFromSupabase(): Promise<MiningPayload | null> {
  return null;
}

export interface UseMiningOptions {
  isDemo: boolean;
  /** 風土のパルス（生データ）を再サンプリングする周期 — 流域の鼓動間隔 */
  pulseIntervalMs: number;
}

export interface UseMiningResult {
  solarHarvest: number;
  windPower: number;
  hydroFlow: number;
  windEffect: number;
  isHarmony: boolean;
  /** 目標値が最後に更新された時刻（ms）。未取得時は null */
  lastUpdated: number | null;
}

type Targets = {
  solarHarvest: number;
  windPower: number;
  hydroFlow: number;
  windEffect: number;
};

const INITIAL_TARGETS: Targets = {
  solarHarvest: 68,
  windPower: 41,
  hydroFlow: 52,
  windEffect: 38,
};

const INITIAL_DISPLAY: UseMiningResult = {
  solarHarvest: INITIAL_TARGETS.solarHarvest,
  windPower: INITIAL_TARGETS.windPower,
  hydroFlow: INITIAL_TARGETS.hydroFlow,
  windEffect: INITIAL_TARGETS.windEffect,
  isHarmony: false,
  lastUpdated: null,
};

export function useMining(options: UseMiningOptions): UseMiningResult {
  const { isDemo, pulseIntervalMs } = options;

  /** センサー／mock から届いた「生」の目標 — まだ视网膜に直接は焼かない */
  const targetsRef = useRef<Targets>({ ...INITIAL_TARGETS });

  const [displayValues, setDisplayValues] = useState<UseMiningResult>(() => ({ ...INITIAL_DISPLAY }));

  const lastUpdatedRef = useRef<number | null>(null);

  const applyPayloadToTargets = useCallback((pulse: {
    solarHarvest: number;
    windPower: number;
    hydroFlow: number;
    windEffect: number;
  }) => {
    targetsRef.current = {
      solarHarvest: pulse.solarHarvest,
      windPower: pulse.windPower,
      hydroFlow: pulse.hydroFlow,
      windEffect: pulse.windEffect,
    };
    lastUpdatedRef.current = Date.now();
  }, []);

  // デモ: setInterval で風土のパルスを刻み、targets を更新
  useEffect(() => {
    if (!isDemo) return;

    const tick = () => {
      const now = Date.now();
      const pulse = generateNaturePulse(now, new Date(now));
      applyPayloadToTargets(pulse);
    };

    tick();
    const id = window.setInterval(tick, pulseIntervalMs);
    return () => window.clearInterval(id);
  }, [isDemo, pulseIntervalMs, applyPayloadToTargets]);

  // 実機: Supabase 取得枠（未取得時は targets を変えない）
  useEffect(() => {
    if (isDemo) return;

    let cancelled = false;

    const pull = async () => {
      const payload = await fetchMiningFromSupabase();
      if (cancelled || !payload) return;
      applyPayloadToTargets({
        solarHarvest: payload.solarHarvest,
        windPower: payload.windPower,
        hydroFlow: payload.hydroFlow,
        windEffect: payload.windPower,
      });
    };

    void pull();
    const id = window.setInterval(() => void pull(), 5000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [isDemo, applyPayloadToTargets]);

  const stepFrame = useCallback(() => {
    setDisplayValues((prev) => {
      const tg = targetsRef.current;
      const solarHarvest = lerp(prev.solarHarvest, tg.solarHarvest, LERP_FACTOR);
      const windPower = lerp(prev.windPower, tg.windPower, LERP_FACTOR);
      const hydroFlow = lerp(prev.hydroFlow, tg.hydroFlow, LERP_FACTOR);
      const windEffect = lerp(prev.windEffect, tg.windEffect, LERP_FACTOR);

      const isHarmony =
        solarHarvest >= HARMONY_SOLAR &&
        windPower >= HARMONY_WIND &&
        hydroFlow >= HARMONY_HYDRO;

      const lastUpdated = lastUpdatedRef.current;
      const settled =
        Math.abs(prev.solarHarvest - solarHarvest) < 1e-5 &&
        Math.abs(prev.windPower - windPower) < 1e-5 &&
        Math.abs(prev.hydroFlow - hydroFlow) < 1e-5 &&
        Math.abs(prev.windEffect - windEffect) < 1e-5 &&
        prev.isHarmony === isHarmony &&
        prev.lastUpdated === lastUpdated;

      if (settled) return prev;

      return {
        solarHarvest,
        windPower,
        hydroFlow,
        windEffect,
        isHarmony,
        lastUpdated,
      };
    });
  }, []);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      stepFrame();
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [stepFrame]);

  return displayValues;
}
