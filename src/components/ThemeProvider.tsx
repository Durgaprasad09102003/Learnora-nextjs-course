"use client";
import { createContext, useEffect, useState } from "react";
export const Preferences = createContext({
  dark: false,
  done: [] as number[],
  toggle: (id: number) => {
    void id;
  },
});
export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [prefs, set] = useState<number[]>([]);
  useEffect(() => {
    const stored = localStorage.getItem("learnora");
    if (stored)
      try {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids)) queueMicrotask(() => set(ids));
      } catch {}
  }, []);
  function toggle(id: number) {
    const next = prefs.includes(id)
      ? prefs.filter((x) => x !== id)
      : [...prefs, id];
    set(next);
    localStorage.setItem("learnora", JSON.stringify(next));
  }
  const dark = prefs.includes(-1);
  return (
    <Preferences.Provider
      value={{ dark, done: prefs.filter((x) => x >= 0), toggle }}
    >
      <div className={dark ? "dark shell" : "shell"}>{children}</div>
    </Preferences.Provider>
  );
}
