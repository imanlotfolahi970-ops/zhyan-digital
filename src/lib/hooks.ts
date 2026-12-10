"use client";

import { useEffect, useMemo, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
  done: boolean;
}

const EMPTY: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  total: 0,
  done: true,
};

/**
 * Live countdown that only starts ticking on the client (SSR renders a
 * neutral state to avoid hydration mismatches).
 */
export function useCountdown(target: Date | null | undefined): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(EMPTY);

  useEffect(() => {
    if (!target) return;
    const compute = (): CountdownParts => {
      const total = Math.max(0, target.getTime() - Date.now());
      return {
        days: Math.floor(total / 86_400_000),
        hours: Math.floor((total % 86_400_000) / 3_600_000),
        minutes: Math.floor((total % 3_600_000) / 60_000),
        seconds: Math.floor((total % 60_000) / 1_000),
        total,
        done: total <= 0,
      };
    };
    setParts(compute());
    const id = setInterval(() => setParts(compute()), 1000);
    return () => clearInterval(id);
  }, [target]);

  return parts;
}

/**
 * Mints (and sessionStorage-persists) a stable flash-sale deadline so a
 * page refresh doesn't restart every countdown.
 */
export function useFlashTarget(hours: number, key?: string): Date | null {
  const storageKey = `zhyan-flash-${key ?? hours}`;
  const [target, setTarget] = useState<Date | null>(null);

  useEffect(() => {
    const now = Date.now();
    let end = Number(sessionStorage.getItem(storageKey) || 0);
    if (!end || end < now) {
      end = now + hours * 3_600_000;
      sessionStorage.setItem(storageKey, String(end));
    }
    setTarget(new Date(end));
  }, [hours, storageKey]);

  return target;
}

export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);
  return isMobile;
}

export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function useDebouncedValue<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

/** Deterministic pseudo-random in [min, max) — stable across renders. */
export function useStableRandom(seed: string, min: number, max: number): number {
  return useMemo(() => {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
    const r = Math.abs(h % 10_000) / 10_000;
    return min + r * (max - min);
  }, [seed, min, max]);
}
