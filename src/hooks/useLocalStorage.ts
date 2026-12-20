"use client";

import { useCallback, useEffect, useState } from "react";

const SYNC_EVENT = "igikoni:storage";

/**
 * useLocalStorage (Week 11 hook, hardened for SSR).
 * - Starts with `initial` on server and first client render, so hydration matches.
 * - Reads localStorage after mount and reports `ready`.
 * - Keeps every component using the same key in sync (same tab and other tabs).
 */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        const raw = window.localStorage.getItem(key);
        setValue(raw === null ? initial : (JSON.parse(raw) as T));
      } catch {
        setValue(initial);
      }
    };
    read();
    setReady(true);

    const onSync = (e: Event) => {
      if ((e as CustomEvent<string>).detail === key) read();
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) read();
    };
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onStorage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      try {
        const prevRaw = window.localStorage.getItem(key);
        const prev = prevRaw === null ? initial : (JSON.parse(prevRaw) as T);
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        window.localStorage.setItem(key, JSON.stringify(resolved));
        window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }));
      } catch {
        /* storage unavailable (private mode, quota): ignore */
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );

  return [value, update, ready] as const;
}
