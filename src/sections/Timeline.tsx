// История женщин в технологиях, как «A History of the Internet» у bluehour.vip:
// блок закрепляется на экране, а вертикальная прокрутка двигает ленту событий вбок.
// Розовая линия заполняется по мере прокрутки, текущий год подсвечивается.
// Только проверяемые факты. Фото реальных людей не используем: их права нужно согласовать отдельно.
// На телефоне и при prefers-reduced-motion лента становится обычным вертикальным списком.
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const EVENTS = [
  { year: "1843", title: "The first algorithm", text: "Ada Lovelace publishes the first algorithm written for a machine." },
  { year: "1893", title: "The first vote", text: "New Zealand becomes the first self-governing country where women can vote." },
  { year: "1920", title: "Women vote in the US", text: "The 19th Amendment gives American women the right to vote." },
  { year: "1946", title: "The first programmers", text: "Six women program ENIAC, one of the first general-purpose electronic computers." },
  { year: "1963", title: "A woman in space", text: "Valentina Tereshkova becomes the first woman to fly into space." },
  { year: "1969", title: "Code to the Moon", text: "Margaret Hamilton's team writes the onboard flight software for Apollo 11." },
  { year: "2014", title: "The Fields Medal", text: "Maryam Mirzakhani becomes the first woman to win mathematics' highest prize." },
  { year: "2020", title: "Rewriting DNA", text: "Jennifer Doudna and Emmanuelle Charpentier win the Nobel Prize in Chemistry for CRISPR." },
  { year: "Today", title: "Women build AI", text: "Women should not only use AI. They should build it, lead it and fund it.", now: true },
];

function useWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

function Heading() {
  return (
    <div className="max-w-xl">
      <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] md:text-6xl">
        From the right to vote <span className="text-brand">to building AI.</span>
      </h2>
      <p className="mt-4 text-muted-foreground">1843 to today</p>
    </div>
  );
}

function Stacked() {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Heading />
        <ol className="relative mt-12 border-l border-border pl-6">
          {EVENTS.map((e) => (
            <li key={e.year} className="relative pb-10 last:pb-0">
              <span className={cn("absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full", e.now ? "bg-brand" : "bg-foreground/40")} />
              <p className={cn("font-display text-4xl font-semibold tracking-[-0.04em]", e.now && "text-brand")}>{e.year}</p>
              <p className="mt-2 font-medium">{e.title}</p>
              <p className="mt-1 max-w-md text-muted-foreground">{e.text}</p>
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
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const measure = () => setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [wide]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(EVENTS.length - 1, Math.floor(p * EVENTS.length))));

  if (reduce || !wide) return <Stacked />;

  return (
    <section ref={wrap} style={{ height: `${EVENTS.length * 55}vh` }} className="relative">
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5">
          <Heading />
        </div>
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-border" />
          <motion.div style={{ scaleX: line }} className="absolute left-0 right-0 top-[7px] h-px origin-left bg-brand" />
          <motion.div ref={track} style={{ x }} className="relative flex w-max gap-8 pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] pr-[30vw]">
            {EVENTS.map((e, k) => {
              const on = k <= active;
              return (
                <article key={e.year} className="w-[320px] shrink-0">
                  <span
                    className={cn(
                      "block h-[15px] w-[15px] rounded-full border-2 transition-colors duration-500",
                      on ? "border-brand bg-brand" : "border-foreground/30 bg-background",
                    )}
                  />
                  <div
                    className={cn(
                      "mt-8 rounded-2xl border p-6 transition-[border-color,background-color,opacity] duration-500",
                      k === active ? "border-brand/60 bg-brand/[0.07]" : "border-border bg-surface",
                      on ? "opacity-100" : "opacity-40",
                    )}
                  >
                    <p className={cn("font-display text-5xl font-semibold tracking-[-0.05em]", e.now && "text-brand")}>{e.year}</p>
                    <p className="mt-4 text-lg font-semibold tracking-[-0.02em]">{e.title}</p>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{e.text}</p>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
