// Scroll word reveal из 21st.dev (официальный пример Motion): https://21st.dev/@motiondotdev/components/motion-scroll-word-reveal
// Взято: расчёт окна для каждого слова, прозрачность слова от прогресса прокрутки, полоса прогресса слева.
// Изменено: прокрутка страницы вместо внутреннего контейнера (секция высотой 220vh с липкой сценой),
// текст и подпись через пропсы, слова из `accent` красятся цветом бренда, стили на токенах проекта.
import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/lib/theme";

const REST = 0.14;
const SPAN = 0.8;
const WINDOW = 0.2;

// Как печатающаяся строка на bluehour.vip: слово в момент появления вспыхивает розовым со свечением,
// потом остывает до белого (слова из accent остаются малиновыми). Свечение живёт чуть дольше, чем проявление.
const GLOW = "#FF4FA3";
const GLOW_TAIL = 0.12;

function Word({ children, progress, index, count, on, reduce }: { children: string; progress: MotionValue<number>; index: number; count: number; on: boolean; reduce: boolean }) {
  const start = count <= 1 ? 0 : (index / (count - 1)) * SPAN;
  const end = Math.min(1, start + WINDOW);
  const peak = start + (end - start) * 0.6;
  const cool = Math.min(1, end + GLOW_TAIL);
  const opacity = useTransform(progress, (p) => (p <= start ? REST : p >= end ? 1 : REST + (1 - REST) * ((p - start) / (end - start))));
  const ink = useTheme() === "dark" ? "#F4F4F2" : "#111113";
  const settled = on ? "#E21880" : ink;
  const color = useTransform(progress, [start, peak, cool], [ink, GLOW, settled]);
  const textShadow = useTransform(
    progress,
    [start, peak, cool],
    ["0 0 0px rgba(255,79,163,0)", "0 0 22px rgba(255,79,163,0.65)", on ? "0 0 14px rgba(226,24,128,0.25)" : "0 0 0px rgba(255,79,163,0)"],
  );
  return (
    <motion.span aria-hidden="true" style={reduce ? undefined : { opacity, color, textShadow }} className={cn(on && "text-brand")}>
      {children}
    </motion.span>
  );
}

export function ScrollWordReveal({ text, accent = [], caption, className }: { text: string; accent?: string[]; caption?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = text.split(" ");
  const clean = (w: string) => w.replace(/[^\p{L}]/gu, "").toLowerCase();

  return (
    <section ref={ref} className={cn("relative", reduce ? "" : "h-[220vh]", className)}>
      <div className={cn("flex items-center px-5", reduce ? "py-28" : "sticky top-0 h-[100dvh]")}>
        <div className="mx-auto flex w-full max-w-5xl gap-6 md:gap-10">
          <div aria-hidden className="relative w-px shrink-0 bg-foreground/10">
            <motion.span style={{ scaleY: reduce ? 1 : scrollYProgress }} className="absolute inset-0 origin-top bg-brand" />
          </div>
          <figure>
            <blockquote aria-label={text} className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-balance md:text-5xl lg:text-6xl">
              {words.map((w, i) => (
                <Fragment key={`${w}-${i}`}>
                  <Word progress={scrollYProgress} index={i} count={words.length} on={accent.includes(clean(w))} reduce={reduce}>
                    {w}
                  </Word>
                  {i < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </blockquote>
            {caption && <figcaption className="mt-8 text-muted-foreground">{caption}</figcaption>}
          </figure>
        </div>
      </div>
    </section>
  );
}
