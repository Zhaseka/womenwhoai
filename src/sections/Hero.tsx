// Первый экран как у bluehour.vip: название по центру, одна фраза, переливающаяся кнопка.
// Название целиком курсивом с засечками (Instrument Serif): «Women who» светлым, «AI» малиновым, по обоим медленно проходит блик.
// Сразу под ним отделения: большой глобус, который при прокрутке уменьшается и показывает все страны с флагами.
import { motion, useReducedMotion } from "framer-motion";
import { PillLink } from "@/components/ui/pill-link";
import { ChapterCtas, ChapterMap, ChapterScroll } from "@/components/ui/chapter-map";
import { useEffect, useState } from "react";
import { ScrollStats } from "@/components/ui/scroll-stats";
import { COUNTRIES } from "@/lib/chapters";

const ease = [0.16, 1, 0.3, 1] as const;

// Глобус с прокруткой только на широком экране: на телефоне список стран не помещается рядом с глобусом
function useWide() {
  const q = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

export function Hero() {
  const reduce = useReducedMotion();
  const wide = useWide();
  const rise = (d: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } };

  return (
    <>
      <section className="px-4 pt-32 md:pt-40">
        <div className="mx-auto max-w-5xl text-center">
          <motion.p {...rise(0)} className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
              <span className="relative size-1.5 rounded-full bg-brand" />
            </span>
            Global nonprofit · {COUNTRIES} countries
          </motion.p>
          <motion.h1
            {...rise(0.04)}
            className="hero-glow mt-6 text-balance font-serif text-[clamp(4rem,14vw,12rem)] font-normal italic leading-[0.9] tracking-[-0.02em]"
          >
            <span className="hero-shine -mx-[0.15em] inline-block px-[0.15em] py-[0.06em]">Women who</span>{" "}
            <span className="hero-who -mx-[0.15em] inline-block px-[0.15em] py-[0.06em]">AI</span>
          </motion.h1>
          <motion.p {...rise(0.1)} className="mx-auto mt-8 max-w-xl text-balance text-xl leading-snug text-muted-foreground md:text-2xl">
            Talent is universal. <span className="text-foreground">Opportunity is not.</span> Free AI education, mentors, founder
            support and funding for women and girls.
          </motion.p>
          <motion.div {...rise(0.16)} className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <PillLink href="#/join">Join us</PillLink>
            <a href="#/programs" className="text-[15px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">
              Our programs
            </a>
          </motion.div>
        </div>

      </section>

      {/* Отделения: на компьютере глобус с прокруткой, на телефоне обычный блок */}
      {wide ? (
        <ChapterScroll />
      ) : (
        <section id="chapters" className="scroll-mt-16 px-4 pt-24">
          <ChapterMap />
        </section>
      )}
      <section className="px-4 pb-8">
        <ChapterCtas />
      </section>

      <ScrollStats />
    </>
  );
}
