// Главная: разделы сайта крупным текстом, как оглавление у bluehour.vip. Никаких карточек, иконок и градиентов.
// Каждая строка: огромное название раздела и одна строка пояснения. При наведении название заливается малиновым
// слева направо, стрелка уезжает вправо. Строки выезжают снизу, когда до них доходит прокрутка.
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { href } from "@/lib/router";
import type { Page } from "@/lib/router";

const ROWS: { page: Page; title: string; text: string }[] = [
  { page: "programs", title: "Programs", text: "Seven programs for every stage, from a first AI lesson to your own AI company." },
  { page: "about", title: "About", text: "A global nonprofit closing the gender gap in AI." },
  { page: "chapters", title: "Chapters", text: "Local chapters around the world. Find yours or open one." },
  { page: "events", title: "Events", text: "Global Summit and regional forums: keynotes, founder panels, live pitches and awards." },
  { page: "join", title: "Get involved", text: "Every woman who succeeds should open the door for someone else." },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Row({ r, k }: { r: (typeof ROWS)[number]; k: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  return (
    <li ref={ref} className="border-b border-border">
      <a
        href={href(r.page)}
        className="group grid items-end gap-3 py-8 outline-none focus-visible:bg-accent md:grid-cols-[1fr_minmax(0,22rem)_auto] md:gap-10 md:py-10"
      >
        <span className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="relative block text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            initial={reduce ? false : { y: "105%" }}
            animate={inView || reduce ? { y: "0%" } : undefined}
            transition={{ duration: 0.9, delay: k * 0.05, ease }}
          >
            {/* Заливка малиновым слева направо при наведении */}
            <span className="relative inline-block">
              {r.title}
              <span
                aria-hidden="true"
                className="absolute inset-0 text-brand transition-[clip-path] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0%_0_0)] group-focus-visible:[clip-path:inset(0_0%_0_0)] motion-reduce:transition-none"
              >
                {r.title}
              </span>
            </span>
          </motion.span>
        </span>
        <motion.span
          className="max-w-md text-muted-foreground md:pb-3"
          initial={reduce ? false : { opacity: 0 }}
          animate={inView || reduce ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.25 + k * 0.05 }}
        >
          {r.text}
        </motion.span>
        <ArrowRight
          size={32}
          className="hidden text-muted-foreground transition-[transform,color] duration-300 group-hover:translate-x-2 group-hover:text-brand motion-reduce:transition-none md:mb-3 md:block"
        />
      </a>
    </li>
  );
}

export function Explore() {
  return (
    <section className="px-5 pb-24 pt-8 md:pb-36">
      <ul className="mx-auto max-w-6xl border-t border-border">
        {ROWS.map((r, k) => (
          <Row key={r.page} r={r} k={k} />
        ))}
      </ul>
    </section>
  );
}
