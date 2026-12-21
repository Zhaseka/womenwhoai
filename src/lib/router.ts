import { useEffect, useSyncExternalStore } from "react";

// Простой роутер на хэше (#/about): работает на любом статическом хостинге без настроек сервера.
export type Page = "home" | "about" | "programs" | "events" | "join";
const PAGES: Page[] = ["about", "programs", "events", "join"];

// Отдельной страницы отделений нет: #/chapters открывает главную и прокручивает к глобусу
export const CHAPTERS_HREF = "#/chapters";

export const href = (page: Page, sub?: string) => (page === "home" ? "#/" : `#/${page}${sub ? `/${sub}` : ""}`);

function parse(): { page: Page; sub: string | null } {
  const [, p, sub] = window.location.hash.match(/^#\/?([\w-]*)(?:\/([\w-]+))?/) ?? [];
  if (p === "chapters") return { page: "home" as Page, sub: "chapters" };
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
  join: "Get involved · Women Who AI",
};

export function useRoute() {
  const route = useSyncExternalStore(subscribe, get, get);
  // Новая страница открывается сверху, с её заголовком во вкладке
  useEffect(() => {
    document.title = TITLES[route.page];
    if (route.sub === "chapters") {
      // Ждём, пока главная отрисуется, потом едем к глобусу
      requestAnimationFrame(() => document.getElementById("chapters")?.scrollIntoView({ block: "start" }));
    } else window.scrollTo({ top: 0 });
  }, [route.page, route.sub]);
  return route;
}
