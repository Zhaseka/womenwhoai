import { useSyncExternalStore } from "react";

// Тема хранится классом .dark на <html>. Первый выбор делает скрипт в index.html (без вспышки),
// дальше пользователь переключает кнопкой в навбаре, выбор сохраняется в localStorage.
export type Theme = "light" | "dark";

const KEY = "wwai-theme";
const root = () => document.documentElement;
const listeners = new Set<() => void>();

function current(): Theme {
  return root().classList.contains("dark") ? "dark" : "light";
}

export function setTheme(t: Theme) {
  root().classList.toggle("dark", t === "dark");
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* приватный режим: просто не сохраняем */
  }
  listeners.forEach((l) => l());
}

export const toggleTheme = () => setTheme(current() === "dark" ? "light" : "dark");

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, current, () => "light");
}
