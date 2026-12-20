// Маленький роутер на History API: страницы /, /about, /programs, /events, /chapters, /get-involved.
// Внутренние ссылки вида "/about" перехватываются в App и не перезагружают страницу.
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
if (typeof window !== "undefined") window.addEventListener("popstate", emit);

export function navigate(href: string) {
  const url = new URL(href, window.location.href);
  const samePage = url.pathname === window.location.pathname;
  window.history.pushState(null, "", url.pathname + url.search + url.hash);
  if (!samePage) window.scrollTo({ top: 0, behavior: "auto" });
  emit();
  if (url.hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export function usePath() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => window.location.pathname.replace(/\/+$/, "") || "/",
  );
}
