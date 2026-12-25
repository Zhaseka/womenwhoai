import { useEffect, useSyncExternalStore } from "react";

// Простой роутер на обычных адресах (/about, /join/mentor). Сервер на любой адрес отдаёт index.html (vercel.json).
// Старые ссылки вида /#/about сами превращаются в /about.
export type Page = "home" | "about" | "programs" | "events" | "join";
const PAGES: Page[] = ["about", "programs", "events", "join"];

// Отдельной страницы отделений нет: /chapters открывает главную и прокручивает к глобусу
export const CHAPTERS_HREF = "/chapters";

export const href = (page: Page, sub?: string) => (page === "home" ? "/" : `/${page}${sub ? `/${sub}` : ""}`);

type Route = { page: Page; sub: string | null };

function parse(): Route {
  const [, p, sub] = window.location.pathname.match(/^\/([\w-]*)(?:\/([\w-]+))?/) ?? [];
  if (p === "chapters") return { page: "home", sub: "chapters" };
  const page = PAGES.find((x) => x === p) ?? "home";
  return { page, sub: sub ?? null };
}

function upgradeHash() {
  const { hash, search } = window.location;
  if (hash.startsWith("#/")) window.history.replaceState(null, "", hash.slice(1) + search);
}

upgradeHash();
let snap = parse();
const listeners = new Set<() => void>();

// Каждый переход даёт новый объект, поэтому повторный клик по той же ссылке снова прокручивает страницу
function update() {
  upgradeHash();
  snap = parse();
  listeners.forEach((l) => l());
}

export const currentRoute = () => snap;
export function subscribeRoute(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

window.addEventListener("popstate", update);
window.addEventListener("hashchange", update);

// Обычные ссылки внутри сайта открываются без перезагрузки; новая вкладка, внешние ссылки и файлы работают как всегда
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target instanceof Element ? e.target.closest("a") : null;
  if (!a || a.target || a.hasAttribute("download") || a.origin !== window.location.origin || a.pathname.includes(".")) return;
  e.preventDefault();
  if (a.href !== window.location.href) window.history.pushState(null, "", a.href);
  update();
});

const TITLES: Record<Page, string> = {
  home: "Women Who AI",
  about: "About · Women Who AI",
  programs: "Programs · Women Who AI",
  events: "Events · Women Who AI",
  join: "Get involved · Women Who AI",
};

// Главный адрес страницы для поисковиков: у каждой страницы свой, вкладки /join/... считаются одной страницей
function setCanonical(page: Page) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.append(link);
  }
  link.href = `https://www.womenwhoai.space${href(page)}`;
}

export function useRoute() {
  const route = useSyncExternalStore(subscribeRoute, currentRoute);
  // Новая страница открывается сверху, с её заголовком во вкладке
  useEffect(() => {
    document.title = TITLES[route.page];
    setCanonical(route.page);
    if (route.sub === "chapters") {
      // Ждём, пока главная отрисуется, потом едем к глобусу
      requestAnimationFrame(() => document.getElementById("chapters")?.scrollIntoView({ block: "start" }));
    } else window.scrollTo({ top: 0 });
  }, [route]);
  return route;
}
