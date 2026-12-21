// Первый экран как у bluehour.vip: название по центру, одна фраза, переливающаяся кнопка.
// В названии «who» набрано курсивом с засечками и залито розовым, чтобы заголовок не выглядел шаблонным гротеском.
// Сразу под ним карта отделений: глобус и все страны списком, чтобы было видно, где работает WWAI.
import { motion, useReducedMotion } from "framer-motion";
import { PillLink } from "@/components/ui/pill-link";
import { ChapterMap } from "@/components/ui/chapter-map";
import { ScrollStats } from "@/components/ui/scroll-stats";
import { COUNTRIES } from "@/lib/chapters";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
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
            className="mt-6 text-balance text-[clamp(3.4rem,12vw,10rem)] font-semibold leading-[0.88] tracking-[-0.055em]"
          >
            Women{" "}
            <span className="hero-who font-serif font-normal italic tracking-[-0.03em]">who</span> AI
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

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="mt-24 md:mt-32"
        >
          <ChapterMap countries={COUNTRIES} />
        </motion.div>
      </section>

      <ScrollStats />
    </>
  );
}
