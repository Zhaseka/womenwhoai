// Главная: оглавление сайта, как в редакционных журналах. Строка: номер, название, одна строка пояснения, стрелка.
// При наведении на строку за курсором плывёт чёрно-белое фото этого раздела (пружина, чтобы фото догоняло мышь),
// название сдвигается вправо, номер и стрелка загораются малиновым. На телефоне фото нет, только список.
import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { href } from "@/lib/router";
import type { Page } from "@/lib/router";

const ROWS: { page: Page; title: string; text: string; photo: string }[] = [
  { page: "programs", title: "Programs", text: "Seven programs for every stage, from a first AI lesson to your own AI company.", photo: "women-in-tech" },
  { page: "about", title: "About", text: "A global nonprofit closing the gender gap in AI.", photo: "rights-1970" },
  { page: "chapters", title: "Chapters", text: "Local chapters around the world. Find yours or open one.", photo: "suffrage-1913" },
  { page: "events", title: "Events", text: "Global Summit and regional forums: keynotes, founder panels, live pitches and awards.", photo: "timeline-cover" },
  { page: "join", title: "Get involved", text: "Every woman who succeeds should open the door for someone else.", photo: "eniac-1946" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Row({ r, k, onHover }: { r: (typeof ROWS)[number]; k: number; onHover: (k: number | null) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  return (
    <motion.li
      ref={ref}
      className="border-b border-border"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, delay: k * 0.06, ease }}
    >
      <a
        href={href(r.page)}
        onPointerEnter={() => onHover(k)}
        onPointerLeave={() => onHover(null)}
        className="group grid grid-cols-[2rem_1fr_auto] items-center gap-x-4 gap-y-2 py-7 outline-none focus-visible:bg-accent md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,20rem)_auto] md:gap-x-8 md:py-9"
      >
        <span className="font-mono text-xs text-muted-foreground transition-colors duration-300 group-hover:text-brand">
          {String(k + 1).padStart(2, "0")}
        </span>
        <span className="text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.045em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 motion-reduce:transition-none">
          {r.title}
        </span>
        <span className="col-start-2 text-[15px] leading-snug text-muted-foreground md:col-start-3 md:row-start-1">{r.text}</span>
        <span className="col-start-3 row-start-1 grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-[background-color,color,border-color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white md:col-start-4">
          <ArrowUpRight size={18} />
        </span>
      </a>
    </motion.li>
  );
}

export function Explore() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const move = (e: React.PointerEvent<HTMLElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - b.left);
    y.set(e.clientY - b.top);
  };

  return (
    <section className="px-5 pb-24 pt-8 md:pb-36">
      <div onPointerMove={move} className="relative mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Explore</p>
        <ul className="border-t border-border">
          {ROWS.map((r, k) => (
            <Row key={r.page} r={r} k={k} onHover={setHover} />
          ))}
        </ul>

        {/* Фото за курсором, только для мыши */}
        {!reduce && (
          <motion.div
            aria-hidden
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(hover:hover)]:block"
          >
            <AnimatePresence>
              {hover !== null && (
                <motion.img
                  key={ROWS[hover].photo}
                  src={`/women/${ROWS[hover].photo}.jpg`}
                  alt=""
                  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -2 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute -left-28 -top-36 h-48 w-56 max-w-none rounded-lg object-cover grayscale shadow-[0_20px_60px_rgb(0_0_0/.5)]"
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
