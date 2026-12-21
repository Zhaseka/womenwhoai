// Карта отделений для первого экрана: слева глобус, справа все страны списком, без панели и градиента.
// Пока никто ничего не выбрал, Земля сама облетает страны по очереди; клик по стране в списке
// или по точке на глобусе поворачивает Землю к ней и показывает лидера отделения.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { WireGlobe } from "@/components/ui/wire-globe";
import { ALL_CHAPTERS as CHAPTERS, HIGHLIGHT, MARKERS, PLUM } from "@/lib/chapters";
import { join } from "@/lib/site";

const GLOBE = { ...PLUM, sphere: "#120A0F" };

function useGlobeSize() {
  const [s, setS] = useState(520);
  useEffect(() => {
    const on = () => setS(window.innerWidth < 640 ? Math.min(window.innerWidth - 40, 380) : window.innerWidth < 1024 ? 500 : 560);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return s;
}

export function ChapterMap({ countries }: { countries: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState<number | null>(null);
  const [tour, setTour] = useState(true);
  const size = useGlobeSize();

  useEffect(() => {
    if (!tour || !inView || reduce) return;
    const first = setTimeout(() => setActive((v) => (v === null ? 0 : v)), 900);
    const t = setInterval(() => setActive((v) => ((v ?? -1) + 1) % CHAPTERS.length), 3200);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [tour, inView, reduce]);

  const pick = (i: number) => {
    setActive(i);
    setTour(false);
  };
  const c = active === null ? null : CHAPTERS[active];

  return (
    <div ref={ref} className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16">
      <div className="relative mx-auto">
        <WireGlobe size={size} theme={GLOBE} markers={MARKERS} highlight={HIGHLIGHT} active={active} onPick={pick} start={[50, 38]} />
        <div className="absolute -bottom-2 left-1/2 h-14 -translate-x-1/2">
          <AnimatePresence mode="wait">
            {c && (
              <motion.p
                key={c.code}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-black/60 py-1.5 pl-1.5 pr-4 text-sm text-white backdrop-blur"
              >
                <img src={`https://flagcdn.com/w80/${c.code}.png`} alt="" className="size-7 rounded-full object-cover" />
                <span>
                  {c.name}
                  {c.leader && <span className="text-white/50"> · {c.leader}, Chapter Leader</span>}
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">Local chapters</p>
        <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1] tracking-[-0.045em] md:text-5xl">
          {countries} countries. <span className="text-muted-foreground">Find yours.</span>
        </h2>
        <ul className="mt-8 grid grid-cols-2 border-t border-border sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {CHAPTERS.map((ch, k) => (
            <li key={ch.code} className="border-b border-border">
              <button
                type="button"
                onClick={() => pick(k)}
                aria-pressed={k === active}
                className={cn(
                  "group flex w-full items-center gap-3 py-3 text-left text-[15px] transition-colors duration-200",
                  k === active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200", k === active ? "bg-brand" : "bg-white/15 group-hover:bg-white/40")} />
                {ch.name}
              </button>
            </li>
          ))}
        </ul>
        <a href={join("chapter")} className="group mt-6 inline-flex items-center gap-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground">
          Your country isn't here? Open a chapter
          <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}
