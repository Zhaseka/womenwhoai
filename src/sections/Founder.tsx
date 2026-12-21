// Основательница на главной: настоящее фото с womenwhoai.space/about. Тексты (видение и миссия) дословно со страницы About.
// Всё привязано к прокрутке: фото раскрывается снизу вверх и чуть отъезжает, заголовок прорисовывается по словам
// (серые слова загораются белым, «equal power» малиновым), миссия и подпись проявляются следом.
// При prefers-reduced-motion блок сразу стоит в финальном виде.
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { href } from "@/lib/router";

const HEADLINE = "A world where women have equal power to shape the future of artificial intelligence.";
const ACCENT = new Set([5, 6]); // «equal power»

function Word({ w, i, n, p, accent }: { w: string; i: number; n: number; p: MotionValue<number>; accent: boolean }) {
  const start = 0.25 + (i / n) * 0.45;
  const opacity = useTransform(p, [start, start + 0.08], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={cn(accent && "text-brand")}>
      {w}
    </motion.span>
  );
}

export function Founder() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.9", "end 0.75"] });

  const clip = useTransform(p, [0, 0.45], ["inset(100% 0% 0% 0% round 16px)", "inset(0% 0% 0% 0% round 16px)"]);
  const scale = useTransform(p, [0, 0.6], [1.18, 1]);
  const textOpacity = useTransform(p, [0.62, 0.8], [0, 1]);
  const textY = useTransform(p, [0.62, 0.85], [24, 0]);
  const footOpacity = useTransform(p, [0.75, 0.92], [0, 1]);
  const lineScale = useTransform(p, [0.75, 0.97], [0, 1]);

  const words = HEADLINE.split(" ");

  return (
    <section ref={ref} className="px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1fr] md:gap-16">
        <motion.figure style={reduce ? undefined : { clipPath: clip }} className="overflow-hidden rounded-2xl bg-surface">
          <motion.img
            src="/founder-zere.webp"
            alt="Zere Mushekbayeva, founder of Women Who AI"
            width={1412}
            height={1920}
            loading="lazy"
            style={reduce ? undefined : { scale }}
            className="aspect-square w-full object-cover object-top md:aspect-[4/5]"
          />
        </motion.figure>

        <div>
          <p
            aria-label={HEADLINE}
            className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-balance md:text-[2.75rem]"
          >
            {words.map((w, i) => (
              <span key={i} aria-hidden="true">
                {reduce ? <span className={cn(ACCENT.has(i) && "text-brand")}>{w}</span> : <Word w={w} i={i} n={words.length} p={p} accent={ACCENT.has(i)} />}
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </p>
          <motion.p
            style={reduce ? undefined : { opacity: textOpacity, y: textY }}
            className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground"
          >
            To make AI opportunity accessible to women and girls globally through free education, mentorship, entrepreneurship support,
            funding, community, and leadership opportunities.
          </motion.p>
          <motion.div style={reduce ? undefined : { opacity: footOpacity }} className="relative mt-10 pt-6">
            <motion.span
              aria-hidden
              style={reduce ? undefined : { scaleX: lineScale }}
              className="absolute left-0 right-0 top-0 h-px origin-left bg-border"
            />
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="font-semibold">Zere Mushekbayeva</p>
                <p className="text-sm text-muted-foreground">Founder, Women Who AI</p>
              </div>
              <a href={href("about")} className="group inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-brand">
                About us
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
