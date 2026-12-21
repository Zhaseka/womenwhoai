// Заголовок страниц: слова по очереди выезжают снизу из-под маски, когда заголовок попадает в экран.
// Видимость проверяется по самому заголовку: спрятанные под маской слова наблюдатель не видит.
// Слова из accent красятся малиновым. При prefers-reduced-motion заголовок стоит сразу.
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function SplitHeading({ text, accent = [], className }: { text: string; accent?: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const clean = (w: string) => w.replace(/[^\p{L}]/gu, "").toLowerCase();
  return (
    <h2 ref={ref} aria-label={text} className={cn("font-display font-semibold", className)}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={cn("inline-block overflow-hidden pb-[0.12em] align-top", i < words.length - 1 && "mr-[0.26em]")}
        >
          <motion.span
            className={cn("inline-block", accent.includes(clean(w)) && "text-brand")}
            initial={reduce ? false : { y: "110%" }}
            animate={inView || reduce ? { y: "0%" } : undefined}
            transition={{ duration: 0.8, delay: i * 0.06, ease }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
