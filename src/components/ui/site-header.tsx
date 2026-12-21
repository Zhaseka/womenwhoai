// Шапка сайта на всю ширину, как у bluehour.vip и оригинального womenwhoai.space:
// слева надпись WWAI, по центру разделы, справа одна кнопка Join Us. Без аватарки-кружка.
// При прокрутке под шапкой появляется тёмная подложка и тонкая линия. На телефоне разделы прячутся в меню.
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { List, Moon, Sun, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { toggleTheme, useTheme } from "@/lib/theme";

type Item = { label: string; href: string };

export function SiteHeader({ items, active, home, cta }: { items: Item[]; active: string; home: string; cta: Item }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dark = useTheme() === "dark";
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    const s = document.createElement("div");
    s.style.cssText = "position:absolute;top:0;height:24px;width:1px";
    document.body.prepend(s);
    io.observe(s);
    return () => {
      io.disconnect();
      s.remove();
    };
  }, []);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled || open ? "border-b border-border bg-background/85 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <a href={home} aria-label="Women Who AI, home" className="font-wide text-xl font-black tracking-[0.02em] [font-stretch:125%]">
          WWAI
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {items.map((i) => (
            <a
              key={i.href}
              href={i.href}
              aria-current={active === i.href ? "page" : undefined}
              className={cn("text-sm transition-colors hover:text-foreground", active === i.href ? "text-brand" : "text-muted-foreground")}
            >
              {i.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href={cta.href} className="hidden h-10 items-center rounded-full bg-pink px-5 text-sm font-medium text-white transition-transform active:scale-[0.98] md:inline-flex">
            {cta.label}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full md:hidden"
          >
            {open ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-border px-5 pb-6 pt-2 md:hidden"
          >
            {items.map((i) => (
              <a key={i.href} href={i.href} className="block border-b border-border py-4 text-2xl font-semibold tracking-[-0.03em]">
                {i.label}
              </a>
            ))}
            <a href={cta.href} className="mt-6 flex h-12 items-center justify-center rounded-full bg-pink font-medium text-white">
              {cta.label}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
