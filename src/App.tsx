// Сайт разбит на страницы: короткая главная и отдельные About, Programs, Events, Chapters, Get involved.
// Внутренние ссылки "/..." перехватываются и меняют страницу без перезагрузки (src/lib/router.ts).
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Component as FloatingNavbar } from "@/components/ui/floating-navbar";
import { Hero } from "@/sections/Hero";
import { Programs } from "@/sections/Programs";
import { About } from "@/sections/About";
import { Events } from "@/sections/Events";
import { Explore } from "@/sections/Explore";
import { Quote, Chapters, Involved, Footer } from "@/sections/Rest";
import { navigate, usePath } from "@/lib/router";

const NAV = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "Chapters", href: "/chapters" },
];

const PAGES: Record<string, { title: string; view: () => React.ReactNode }> = {
  "/": {
    title: "Women Who AI: redesign concept",
    view: () => (
      <>
        <Hero />
        <Quote />
        <Explore />
      </>
    ),
  },
  "/about": { title: "About", view: () => <About /> },
  "/programs": { title: "Programs", view: () => <Programs /> },
  "/events": { title: "Events", view: () => <Events /> },
  "/chapters": { title: "Chapters", view: () => <Chapters /> },
  "/get-involved": { title: "Get involved", view: () => <Involved /> },
};

export default function App() {
  const path = usePath();
  const reduce = useReducedMotion();
  const page = PAGES[path] ?? PAGES["/"];

  // Внутренние ссылки открывают страницу без перезагрузки
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!a || !href || !href.startsWith("/") || a.target === "_blank") return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.title = path === "/" ? page.title : `${page.title} | Women Who AI concept`;
  }, [path, page]);

  return (
    <>
      <FloatingNavbar
        brandName="WWAI"
        brandHref="/"
        brandIcon={<span className="text-[13px] font-semibold">W</span>}
        navItems={NAV}
        activeHref={path}
        ctaLabel="Get involved"
        onCtaClick={() => navigate("/get-involved")}
      />
      <AnimatePresence mode="wait">
        <motion.main
          key={path}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {page.view()}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}
