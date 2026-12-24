// Цифры, привязанные к прокрутке: пока блок въезжает в экран, числа растут от нуля,
// а слово «Global» собирается по буквам. Прокрутишь назад, и числа отмотаются.
// Число стран из lib/chapters.ts, 11K+ подписчиков по профилю @womenwhoaiglobally. Цифры гротеском Geist,
// светлые с медленным бликом и мягким розовым свечением; между колонками тонкие линии.
import { COUNTRIES } from "@/lib/chapters";
import { useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";

const NUM = "stat-glow font-display text-6xl font-semibold leading-none tracking-[-0.05em] md:text-7xl";
const DL = "grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0";

const fmt = (n: number) => Intl.NumberFormat("en-US").format(Math.round(n));

function Count({ progress, to, from = 0, suffix = "" }: { progress: MotionValue<number>; to: number; from?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const v = useTransform(progress, [0, 1], [from, to]);
  useMotionValueEvent(v, "change", (n) => {
    if (ref.current) ref.current.textContent = fmt(n) + suffix;
  });
  return (
    <span ref={ref} className="tabular-nums">
      {fmt(from) + suffix}
    </span>
  );
}

function Letter({ ch, progress, i, n }: { ch: string; progress: MotionValue<number>; i: number; n: number }) {
  const start = 0.15 + (i / n) * 0.7;
  const opacity = useTransform(progress, [start, start + 0.15], [0, 1]);
  const y = useTransform(progress, [start, start + 0.15], ["0.5em", "0em"]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {ch}
    </motion.span>
  );
}

function Stat({ progress, label, children, k }: { progress: MotionValue<number>; label: string; children: React.ReactNode; k: number }) {
  const opacity = useTransform(progress, [0.05 * k, 0.35 + 0.05 * k], [0, 1]);
  const y = useTransform(progress, [0.05 * k, 0.45 + 0.05 * k], [40, 0]);
  return (
    <motion.div style={{ opacity, y }} className="flex flex-col-reverse py-6 sm:px-6">
      <dt className="mt-3 text-[15px] text-muted-foreground">{label}</dt>
      <dd className={NUM}>
        <span className="hero-shine -mx-[0.12em] inline-block px-[0.12em] py-[0.04em]">{children}</span>
      </dd>
    </motion.div>
  );
}

export function ScrollStats() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.5"] });

  if (reduce) {
    return (
      <section ref={ref} className="mx-auto max-w-5xl px-5 py-20 text-center md:py-28">
        <dl className={DL}>
          {[
            [String(COUNTRIES), "Country chapters"],
            ["11K+", "Followers"],
            ["Global", "AI partnerships"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse py-6 sm:px-6">
              <dt className="mt-3 text-[15px] text-muted-foreground">{l}</dt>
              <dd className={NUM}>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  const word = "Global";
  return (
    <section ref={ref} className="mx-auto max-w-5xl px-5 py-20 text-center md:py-28">
      <dl className={DL}>
        <Stat progress={scrollYProgress} label="Country chapters" k={0}>
          <Count progress={scrollYProgress} to={COUNTRIES} />
        </Stat>
        <Stat progress={scrollYProgress} label="Followers" k={1}>
          <Count progress={scrollYProgress} to={11} suffix="K+" />
        </Stat>
        <Stat progress={scrollYProgress} label="AI partnerships" k={2}>
          <span aria-label={word}>
            {word.split("").map((ch, i) => (
              <Letter key={i} ch={ch} progress={scrollYProgress} i={i} n={word.length} />
            ))}
          </span>
        </Stat>
      </dl>
    </section>
  );
}
