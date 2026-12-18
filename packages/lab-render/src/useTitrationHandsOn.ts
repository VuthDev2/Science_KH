// Hands-on titration: the burette volume leads, the flask pH follows after swirling.

import { useEffect, useRef, useState } from "react";
import { advanceMixedVolume } from "@lab-engines/chemistry/src/titration";

export interface UseTitrationHandsOnOptions {
  volumeAddedMl: number;
  setVolumeAddedMl: (ml: number) => void;
  disabled?: boolean;
  maxMl?: number;
}

export function useTitrationHandsOn({
  volumeAddedMl,
  setVolumeAddedMl,
  disabled = false,
  maxMl = 50,
}: UseTitrationHandsOnOptions) {
  const exactRef = useRef(volumeAddedMl);
  const publishedRef = useRef(volumeAddedMl);
  const setRef = useRef(setVolumeAddedMl);
  const disabledRef = useRef(disabled);
  const maxRef = useRef(maxMl);
  const swirlRef = useRef(0);

  publishedRef.current = volumeAddedMl;
  setRef.current = setVolumeAddedMl;
  disabledRef.current = disabled;
  maxRef.current = maxMl;

  const [swirl, setSwirl] = useState(0);
  const [mixedMl, setMixedMl] = useState(volumeAddedMl);

  useEffect(() => {
    if (volumeAddedMl === 0 && exactRef.current !== 0) {
      exactRef.current = 0;
      setMixedMl(0);
      swirlRef.current = 0;
      setSwirl(0);
    }
  }, [volumeAddedMl]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const nextSwirl = swirlRef.current <= 0.01 ? 0 : swirlRef.current * Math.exp(-dt * 1.6);
      swirlRef.current = nextSwirl;
      setSwirl((current) => (Math.abs(current - nextSwirl) < 0.015 ? current : nextSwirl));
      setMixedMl((mixed) => {
        const next = advanceMixedVolume(mixed, exactRef.current, nextSwirl, dt);
        return Math.abs(next - mixed) < 0.0008 ? mixed : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onDispense = (deltaMl: number) => {
    if (disabledRef.current || deltaMl <= 0) return;
    const next = Math.min(maxRef.current, exactRef.current + deltaMl);
    if (next === exactRef.current) return;
    exactRef.current = next;
    const published = Number(next.toFixed(3));
    if (published === publishedRef.current) return;
    setRef.current(published);
  };

  const onSwirl = (intensity: number) => {
    swirlRef.current = Math.min(1, Math.max(swirlRef.current, intensity));
  };

  const mixGapMl = Math.max(0, exactRef.current - mixedMl);

  return { swirl, mixedMl, mixGapMl, onDispense, onSwirl };
}
