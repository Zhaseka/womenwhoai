// История женщин в технологиях по схеме «A History of the Internet» с bluehour.vip:
// слева большое фото и заголовок, дальше горизонтальная линия, события по очереди сверху и снизу от неё,
// у каждого вертикальная ножка, год, короткий текст и маленькое фото. Блок закрепляется,
// вертикальная прокрутка двигает ленту вбок, линия заливается малиновым. Фото: public/women/<slug>.jpg.
// На телефоне и при prefers-reduced-motion это вертикальный список.
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { PhotoSlot } from "@/components/ui/photo-slot";

const EVENTS = [
  { year: "1843", slug: "ada-lovelace", who: "Ada Lovelace", text: "Ada Lovelace publishes the first algorithm written for a machine." },
  { year: "1893", slug: "suffrage-1893", who: "Women voting", text: "New Zealand becomes the first self-governing country where women can vote." },
  { year: "1920", slug: "suffrage-1920", who: "Suffragists", text: "The 19th Amendment gives American women the right to vote." },
  { year: "1946", slug: "eniac-1946", who: "ENIAC programmers", text: "Six women program ENIAC, one of the first general-purpose electronic computers." },
  { year: "1963", slug: "valentina-tereshkova", who: "Valentina Tereshkova", text: "Valentina Tereshkova becomes the first woman to fly into space." },
  { year: "1969", slug: "margaret-hamilton", who: "Margaret Hamilton", text: "Margaret Hamilton's team writes the onboard flight software for Apollo 11." },
  { year: "2014", slug: "maryam-mirzakhani", who: "Maryam Mirzakhani", text: "Maryam Mirzakhani becomes the first woman to win the Fields Medal." },
  { year: "2020", slug: "jennifer-doudna", who: "Jennifer Doudna", text: "Jennifer Doudna and Emmanuelle Charpentier win the Nobel Prize for CRISPR." },
  { year: "Today", slug: "women-who-ai", who: "Women Who AI", text: "Women don't just use AI. They build it, lead it and fund it.", now: true },
];

const STEP = 380;

function useWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 900px)").matches);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 900px)");
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

function Stacked() {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <PhotoSlot slug="timeline-cover" label="Women in technology" className="aspect-[4/3] w-full rounded-2xl" />
        <h2 className="mt-8 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em]">
          A history of women <span className="text-brand">in technology</span>
        </h2>
        <p className="mt-3 text-muted-foreground">1843 to today</p>
        <ol className="relative mt-10 border-l border-border pl-6">
          {EVENTS.map((e) => (
            <li key={e.year} className="relative pb-10 last:pb-0">
              <span className={cn("absolute -left-[29px] top-3 h-2.5 w-2.5 rounded-full", e.now ? "bg-brand" : "bg-foreground/40")} />
              <p className={cn("font-display text-3xl font-semibold tracking-[-0.03em]", e.now && "text-brand")}>{e.year}</p>
              <p className="mt-2 max-w-md text-muted-foreground">{e.text}</p>
              <PhotoSlot slug={e.slug} label={e.who} className="mt-4 h-24 w-36 rounded-lg" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Timeline() {
  const reduce = useReducedMotion();
  const wide = useWide();
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const measure = () => setDist(Math.max(0, t.scrollWidth - window.innerWidth + 80));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    return () => ro.disconnect();
  }, [wide]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (reduce || !wide) return <Stacked />;

  return (
    <section ref={wrap} style={{ height: `${EVENTS.length * 50}vh` }} className="relative">
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex h-[640px] w-max items-stretch">
          {/* Обложка и заголовок, как у bluehour */}
          <div className="flex shrink-0 items-center gap-16 pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] pr-16">
            <PhotoSlot slug="timeline-cover" label="Women in technology" className="h-[520px] w-[400px] rounded-[18px]" />
            <div className="w-[420px]">
              <h2 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em]">
                A history of women <span className="text-brand">in technology</span>
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">1843 to today</p>
            </div>
          </div>

          {/* Лента событий: линия посередине, события сверху и снизу */}
          <div className="relative shrink-0 pr-[20vw]" style={{ width: EVENTS.length * STEP + 200 }}>
            <div className="absolute left-0 right-[20vw] top-1/2 h-px bg-border" />
            <motion.div style={{ scaleX: fill }} className="absolute left-0 right-[20vw] top-1/2 h-px origin-left bg-brand" />
            {EVENTS.map((e, k) => {
              const up = k % 2 === 0;
              return (
                <div key={e.year} className="absolute top-0 h-full" style={{ left: k * STEP + 40, width: STEP - 20 }}>
                  {/* Ножка от линии к событию */}
                  <span className={cn("absolute left-0 w-px bg-brand/50", up ? "bottom-1/2 top-[8%]" : "bottom-[8%] top-1/2")} />
                  <span className={cn("absolute -left-[5px] h-[11px] w-[11px] rounded-full", e.now ? "bg-brand" : "bg-brand/70", up ? "top-[8%]" : "bottom-[8%]")} />
                  <div className={cn("absolute left-8 right-4", up ? "top-[6%]" : "bottom-[6%]")}>
                    {!up && <PhotoSlot slug={e.slug} label={e.who} className="mb-5 h-[100px] w-[150px] rounded-lg" />}
                    <p className={cn("font-display text-4xl font-medium tracking-[-0.03em]", e.now && "text-brand")}>{e.year}</p>
                    <p className="mt-3 max-w-[18rem] text-[17px] leading-relaxed text-muted-foreground">{e.text}</p>
                    {up && <PhotoSlot slug={e.slug} label={e.who} className="mt-5 h-[100px] w-[150px] rounded-lg" />}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
