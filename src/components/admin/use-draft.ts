"use client";

import { useEffect, useState } from "react";

export function useDraftGuard(dirty: boolean) {
  useEffect(() => {
    const onLeave = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);
}

export function useLocalDraft<T>(key: string, value: T, dirty: boolean) {
  const [draft, setDraft] = useState<T | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { value?: T };
      if (parsed.value) setDraft(parsed.value);
    } catch {
      /* bản nháp hỏng thì bỏ qua */
    }
  }, [key]);

  useEffect(() => {
    if (!dirty) return;
    const timer = window.setTimeout(() => {
      localStorage.setItem(key, JSON.stringify({ at: Date.now(), value }));
    }, 800);
    return () => window.clearTimeout(timer);
  }, [key, value, dirty]);

  function clearDraft() {
    localStorage.removeItem(key);
    setDraft(null);
  }

  return { draft, clearDraft };
}
