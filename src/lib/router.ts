import { useEffect, useSyncExternalStore } from "react";

// Простой роутер на хэше (#/about): работает на любом статическом хостинге без настроек сервера.
export type Page = "home" | "about" | "programs" | "events" | "chapters" | "join";
const PAGES: Page[] = ["about", "programs", "events", "chapters", "join"];

export const href = (page: Page, sub?: string) => (page === "home" ? "#/" : `#/${page}${sub ? `/${sub}` : ""}`);

function parse(): { page: Page; sub: string | null } {
  const [, p, sub] = window.location.hash.match(/^#\/?([\w-]*)(?:\/([\w-]+))?/) ?? [];
  const page = PAGES.find((x) => x === p) ?? "home";
  return { page, sub: sub ?? null };
}

let snap = parse();
let key = window.location.hash;
function get() {
  if (window.location.hash !== key) {
    key = window.location.hash;
    snap = parse();
  }
  return snap;
}
function subscribe(l: () => void) {
  window.addEventListener("hashchange", l);
  return () => window.removeEventListener("hashchange", l);
}

const TITLES: Record<Page, string> = {
  home: "Women Who AI",
  about: "About · Women Who AI",
  programs: "Programs · Women Who AI",
  events: "Events · Women Who AI",
  chapters: "Chapters · Women Who AI",
  join: "Get involved · Women Who AI",
};

export function useRoute() {
  const route = useSyncExternalStore(subscribe, get, get);
  // Новая страница открывается сверху, с её заголовком во вкладке
  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = TITLES[route.page];
  }, [route.page]);
  return route;
}
