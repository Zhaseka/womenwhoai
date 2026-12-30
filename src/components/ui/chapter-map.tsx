// Отделения на глобусе. Два вида:
// ChapterScroll — главная на компьютере: сначала большой глобус, поднимающийся снизу экрана, как раньше в панели
//   «Where WWAI has local chapters». При прокрутке он уменьшается и уезжает вправо, слева проявляется список с флагами,
//   а страны на глобусе загораются по одной сами, без прокрутки. Потом Земля сама облетает страны.
// ChapterMap — то же без прокрутки, для телефона.
// Клик по стране в списке или по точке на глобусе поворачивает Землю к ней и показывает карточку с лидером.
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EnvelopeSimple, GlobeSimple, LinkedinLogo } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { WireGlobe } from "@/components/ui/wire-globe";
import { PillLink } from "@/components/ui/pill-link";
import { ALL_CHAPTERS, COUNTRIES, MARKERS, PLUM, firstName } from "@/lib/chapters";
import type { Chapter } from "@/lib/chapters";
import { join, mailto } from "@/lib/site";

const GLOBE = { ...PLUM, sphere: "#120A0F" };
const flag = (code: string) => `https://flagcdn.com/w80/${code}.png`;

// Порядок, в котором страны загораются при прокрутке: с запада на восток, чтобы Земля крутилась в одну сторону
const REVEAL = ALL_CHAPTERS.map((_, i) => i).sort((a, b) => ALL_CHAPTERS[a].lng - ALL_CHAPTERS[b].lng);

function useWidth() {
  const [w, setW] = useState(() => (typeof window === "undefined" ? 1280 : window.innerWidth));
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return w;
}

// Облёт стран по очереди, пока никто не выбрал страну сам
function useTour(on: boolean, set: React.Dispatch<React.SetStateAction<number | null>>) {
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => set((v) => ((v ?? -1) + 1) % ALL_CHAPTERS.length), 3200);
    return () => clearInterval(t);
  }, [on, set]);
}

function LeaderCard({ c, className }: { c: Chapter | null; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("absolute left-1/2 h-16 -translate-x-1/2", className)}>
      <AnimatePresence mode="wait">
        {c && (
          <motion.div
            key={c.code}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex w-max max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full bg-white py-2 pl-2 pr-2 text-[#111113] shadow-[0_10px_40px_rgb(0_0_0/.35)]"
          >
            <img src={flag(c.code)} alt="" className="size-10 shrink-0 rounded-full object-cover" />
            <span className="min-w-0 pr-2 leading-tight">
              <span className="block text-xs text-[#66656C]">{c.leader ? `${c.name} chapter leader` : `${c.name} chapter`}</span>
              <span className="block text-sm font-medium">{c.leader ?? `Women Who AI ${c.name}`}</span>
            </span>
            {(c.linkedin ?? c.site) && (
              <a
                href={c.linkedin ?? c.site}
                target="_blank"
                rel="noreferrer"
                aria-label={c.linkedin ? `${c.leader} on LinkedIn` : `${c.leader}, website`}
                className="-mr-1.5 grid size-10 shrink-0 place-items-center rounded-full bg-pink text-white transition-transform active:scale-95"
              >
                {c.linkedin ? <LinkedinLogo size={17} weight="fill" /> : <GlobeSimple size={17} />}
              </a>
            )}
            <a
              href={mailto(`Women Who AI ${c.name} chapter`)}
              aria-label={`Contact the ${c.name} chapter`}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-[#111113] text-white transition-transform active:scale-95"
            >
              <EnvelopeSimple size={17} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CountryList({ active, onPick }: { active: number | null; onPick: (i: number) => void }) {
  return (
    <ul className="grid grid-cols-2 gap-x-0 gap-y-0.5 sm:grid-cols-3 sm:gap-x-2 [@media(min-width:768px)_and_(max-height:740px)]:gap-y-0">
      {ALL_CHAPTERS.map((ch, k) => (
        <li key={ch.code}>
          <button
            type="button"
            onClick={() => onPick(k)}
            aria-pressed={k === active}
            className={cn(
              "relative flex w-full items-center gap-2 rounded-full py-1.5 pl-1.5 pr-1 text-left text-[13px] transition-colors max-sm:gap-1.5 max-sm:pr-0 max-sm:text-xs max-sm:tracking-tight md:py-1 [@media(min-width:768px)_and_(max-height:820px)]:py-0.5 duration-200",
              k === active ? "text-white" : "text-white/55 hover:text-white",
            )}
          >
            {k === active && (
              <motion.span layoutId="chapter-pill" className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <img src={flag(ch.code)} alt="" width={22} height={22} loading="lazy" className="relative size-[22px] shrink-0 rounded-full object-cover" />
            <span className="relative min-w-0 truncate">
              {ch.name.replace("Bosnia and Herzegovina", "Bosnia & Herz.")}
              {ch.leader && <span className="text-brand/90"> · {firstName(ch.leader)}</span>}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Heading() {
  return (
    <>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">Local chapters</p>
      <h2 className="mt-4 text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.045em] lg:text-6xl">One global movement</h2>
      <p className="mt-4 max-w-sm text-lg leading-snug text-white/60 md:max-w-none">
        {COUNTRIES} countries and counting. Pick a country to meet its chapter.
      </p>
    </>
  );
}

// Без прокрутки: телефон и страница Chapters
export function ChapterMap() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [tour, setTour] = useState(true);
  const w = useWidth();
  const size = w < 640 ? Math.min(w - 40, 380) : w < 1024 ? 500 : 560;
  useTour(tour && inView && !reduce, setActive);
  const pick = (i: number) => {
    setActive(i);
    setTour(false);
  };
  const c = active === null ? null : ALL_CHAPTERS[active];

  return (
    <div ref={ref} className="mx-auto grid max-w-6xl items-center gap-12 text-white lg:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <Heading />
        <div className="mt-8">
          <CountryList active={active} onPick={pick} />
        </div>
      </div>
      <div className="relative order-first mx-auto mb-6 lg:order-none lg:mb-0">
        <WireGlobe size={size} theme={GLOBE} markers={MARKERS} highlight={ALL_CHAPTERS.map((x) => x.iso)} active={active} onPick={pick} start={[50, 38]} />
        <LeaderCard c={c} className="-bottom-6" />
      </div>
    </div>
  );
}

// С прокруткой: главная на компьютере
export function ChapterScroll() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const w = useWidth();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // На телефоне глобус не уходит вбок, а просто отдаляется и остаётся по центру; список стран идёт под ним
  const compact = w < 768;
  const size = compact ? Math.min(760, Math.round(w * 1.8)) : Math.min(1040, Math.round(w * 0.72));
  const end = compact ? (w - 32) / size : 0.54;
  const endY = compact ? -4 : 0;

  // Большой глобус снизу экрана → маленький (справа на компьютере, по центру на телефоне). Прокрутка двигает
  // только глобус и список, страны дальше загораются сами, чтобы не пролистывать их все
  const scale = useTransform(p, [0, 0.6], [1, end]);
  const x = useTransform(p, [0, 0.6], ["0vw", compact ? "0vw" : "21vw"]);
  const y = useTransform(p, [0, 0.6], [compact ? "40vh" : "46vh", `${endY}vh`]);
  const introOpacity = useTransform(p, [0, 0.25], [1, 0]);
  const listOpacity = useTransform(p, [0.4, 0.7], [0, 1]);
  const listX = useTransform(p, [0.4, 0.7], [-40, 0]);

  // Сколько стран уже загорелось
  const [n, setN] = useState(reduce ? ALL_CHAPTERS.length : 0);
  const [picked, setPicked] = useState<number | null>(null);
  const [tourAt, setTourAt] = useState<number | null>(null);
  const [listOn, setListOn] = useState(false);
  useMotionValueEvent(p, "change", (v) => setListOn(v > 0.45));
  // Как только глобус ушёл вправо, страны загораются по одной сами, потом начинается облёт
  useEffect(() => {
    if (!listOn || reduce) return;
    const t = setInterval(() => setN((k) => (k >= ALL_CHAPTERS.length ? k : k + 1)), 70);
    return () => clearInterval(t);
  }, [listOn, reduce]);
  const done = n >= ALL_CHAPTERS.length;
  useTour(done && picked === null && !reduce, setTourAt);

  const shown = useMemo(() => REVEAL.slice(0, n), [n]);
  const markers = useMemo(() => shown.map((i) => MARKERS[i]), [shown]);
  const highlight = useMemo(() => shown.map((i) => ALL_CHAPTERS[i].iso), [shown]);
  // Пока страны загораются, Земля крутится сама; после этого облёт с первой страны или выбранная страна
  const current = picked ?? (done ? (tourAt ?? REVEAL[ALL_CHAPTERS.length - 1]) : null);
  const active = current === null ? null : shown.indexOf(current);
  // На телефоне список под глобусом: после выбора возвращаемся к глобусу, чтобы была видна карточка лидера
  const pick = (i: number) => {
    setPicked(i);
    const el = ref.current;
    if (compact && el) window.scrollTo({ top: el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight, behavior: reduce ? "auto" : "smooth" });
  };
  const pickMarker = (m: number) => setPicked(shown[m]);

  return (
    <>
    <section ref={ref} id="chapters" aria-label="Women Who AI chapters" className={compact ? "relative h-[190vh]" : "relative h-[220vh]"}>
      <div className="sticky top-0 h-screen overflow-hidden text-white">
        <motion.p
          style={{ opacity: introOpacity }}
          className="absolute left-5 top-20 text-2xl font-semibold tracking-[-0.02em] md:left-[max(2rem,calc(50%-36rem))] md:top-24 md:text-3xl"
        >
          Where WWAI has <span className="text-brand">local chapters:</span>
        </motion.p>

        <motion.div
          style={{ x, y, scale, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
          className="absolute left-1/2 top-1/2 will-change-transform"
        >
          <WireGlobe size={size} theme={GLOBE} markers={markers} highlight={highlight} active={active === -1 ? null : active} onPick={pickMarker} start={[20, 48]} tilt={40} drag={false} />
        </motion.div>

        {!compact && (
          <motion.div
            style={{ opacity: listOpacity, x: listX }}
            className={cn("absolute left-[max(2rem,calc(50%-36rem))] top-[calc(50%+2rem)] w-[min(36rem,46vw)] -translate-y-1/2", !listOn && "pointer-events-none")}
          >
            <Heading />
            <div className="mt-5">
              <CountryList active={current} onPick={pick} />
            </div>
          </motion.div>
        )}

        {/* Карточка лидера под маленьким глобусом: центр глобуса на 50% + 21vw (на телефоне по центру), радиус size * end / 2 */}
        <motion.div
          style={{ opacity: listOpacity, left: compact ? "50%" : "calc(50% + 21vw)", top: `calc(50% + ${endY}vh + ${Math.round((size * end) / 2)}px)` }}
          className="absolute"
        >
          <LeaderCard c={listOn && current !== null ? ALL_CHAPTERS[current] : null} className="-top-4" />
        </motion.div>
      </div>
    </section>
    {compact && (
      <div className="px-5 pt-16 text-white">
        <Heading />
        <div className="mt-8">
          <CountryList active={current} onPick={pick} />
        </div>
      </div>
    )}
    </>
  );
}

// Под глобусом: открыть отделение или клуб. Одна полоса с тонкими линиями, две половины, маленькие кнопки
export function ChapterCtas() {
  return (
    <div className="mx-auto mt-16 grid max-w-6xl border-y border-border md:grid-cols-2">
      {[
        { title: "Your country isn't here?", text: "Lead Women Who AI locally with our playbooks, curriculum and global speakers.", cta: "Open a chapter", href: join("chapter") },
        { title: "Start a club at your school", text: "Bring AI education to your campus. Run by students, for students.", cta: "Open a club", href: join("club") },
      ].map((b, k) => (
        <div
          key={b.cta}
          className={cn("flex flex-col items-start gap-6 py-10 sm:flex-row sm:items-end sm:justify-between md:py-12", k === 0 ? "md:pr-10" : "border-t border-border md:border-l md:border-t-0 md:pl-10")}
        >
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.03em]">{b.title}</h3>
            <p className="mt-2 max-w-sm text-[15px] leading-snug text-muted-foreground">{b.text}</p>
          </div>
          <PillLink href={b.href} small className="shrink-0">
            {b.cta}
          </PillLink>
        </div>
      ))}
    </div>
  );
}
