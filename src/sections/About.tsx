// «About» со страницы womenwhoai.space/about, собранный в один блок главной:
// путь девушки в экосистеме (их же фраза, разложенная на шаги), кого они поддерживают, проблема, видение и миссия,
// семь ценностей (переключаются сами, пока блок на экране) и команда. Все тексты и имена с их сайта.
import { SplitHeading } from "@/components/ui/split-heading";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { PillLink } from "@/components/ui/pill-link";
import { join } from "@/lib/site";
import { LinkedinLogo } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Reveal, ease } from "@/components/ui/reveal";
import { CHAPTERS, COUNTRIES } from "@/lib/chapters";

const JOURNEY = [
  "Discover AI for the first time",
  "Gain practical skills",
  "Meet a mentor",
  "Build a project or startup",
  "Receive funding",
  "Join an international network",
  "Become a mentor, founder, investor or leader",
];

const SERVE = ["Girls 13 to 18", "University students", "Early-career women", "Aspiring founders", "Existing founders", "Women from underserved communities"];

const VALUES = [
  { name: "Access", text: "Opportunity should never depend on where you were born." },
  { name: "Ambition", text: "We aim for women to lead AI, not just join it." },
  { name: "Action", text: "We build, ship and measure, not just talk." },
  { name: "Community", text: "No one rises alone; we rise together." },
  { name: "Responsibility", text: "AI must be safe, fair and accountable." },
  { name: "Global Thinking", text: "Local chapters, one worldwide movement." },
  { name: "Pay It Forward", text: "Every woman who succeeds opens the door for the next." },
];

// Путь участницы: шаги крупным текстом друг под другом. Пока прокручиваешь, розовая линия слева растёт,
// а шаги по очереди загораются из серого в белый; последний шаг загорается розовым.
function Step({ s, k, progress }: { s: string; k: number; progress: MotionValue<number> }) {
  const n = JOURNEY.length;
  const at = k / n;
  const color = useTransform(progress, [at - 0.04, at + 0.06], ["var(--color-muted-foreground)", k === n - 1 ? "var(--color-brand)" : "var(--color-foreground)"]);
  const opacity = useTransform(progress, [at - 0.04, at + 0.06], [0.35, 1]);
  return (
    <motion.li style={{ color, opacity }} className="flex items-baseline gap-5 py-3 md:py-4">
      <span className="w-6 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{k + 1}</span>
      <span className="text-balance text-[clamp(1.6rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.04em]">{s}</span>
    </motion.li>
  );
}

function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.55"] });
  const still = useMotionValue(1);
  const progress = reduce ? still : scrollYProgress;
  return (
    <div ref={ref} className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h3 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">Her path with us</h3>
        <p className="mt-4 max-w-sm text-lg text-muted-foreground">Seven steps, from the first time she meets AI to the day she opens the door for someone else.</p>
        <img src="/women/eniac-1946.jpg" alt="Two women programming the ENIAC computer, 1946" loading="lazy" className="mt-8 hidden aspect-[4/3] w-full rounded-2xl object-cover grayscale lg:block" />
      </div>
      <div className="relative pl-6">
        <span aria-hidden className="absolute bottom-3 left-0 top-3 w-px bg-border" />
        <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-3 left-0 top-3 w-px origin-top bg-brand" />
        <ol>
          {JOURNEY.map((s, k) => (
            <Step key={s} s={s} k={k} progress={progress} />
          ))}
        </ol>
      </div>
    </div>
  );
}

// Видение крупной фразой рядом с фото (как блок миссии у whop.com), ниже проблема: пять барьеров,
// которые по очереди перечёркиваются розовой линией, и миссия одним абзацем.
// Цифры только из официальных отчётов, со ссылкой на источник
const FACTS = [
  {
    value: "<2%",
    text: "of US venture capital went to startups founded only by women in 2024.",
    source: "PitchBook-NVCA Venture Monitor, Q4 2024",
    href: "https://files.pitchbook.com/website/files/pdf/Q4_2024_PitchBook-NVCA_Venture_Monitor.pdf",
  },
  {
    value: "22%",
    text: "of AI professionals worldwide are women.",
    source: "World Economic Forum, Global Gender Gap Report",
    href: "https://www.weforum.org/publications/global-gender-gap-report-2018/in-full/assessing-gender-gaps-in-artificial-intelligence/",
  },
];

const BARRIERS = ["No exposure", "Few role models", "No mentors", "No networks", "No capital"];

function Barrier({ b, k }: { b: string; k: number }) {
  const reduce = useReducedMotion();
  return (
    <li className="relative w-fit text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-[-0.04em] text-muted-foreground">
      {b}
      <motion.span
        aria-hidden
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.6, delay: 0.2 + k * 0.15, ease }}
        className="absolute left-0 right-0 top-[55%] h-[3px] origin-left rounded-full bg-brand"
      />
    </li>
  );
}

function Why() {
  return (
    <div className="space-y-24 md:space-y-32">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <p className="text-[15px] text-brand">Our vision</p>
          <p className="mt-5 text-balance text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            A world where women have equal power to shape the future of AI.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <img src="/women/rights-1970.jpg" alt="Women's liberation march in Washington, 1970" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover grayscale" />
          <p className="mt-3 text-sm text-muted-foreground">Women's liberation march, Washington, 1970.</p>
        </Reveal>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <Reveal>
          <p className="text-[15px] text-brand">The problem</p>
          <p className="mt-5 max-w-sm text-xl leading-snug">
            Women remain underrepresented among those building, funding and leading AI. The barriers start early.
          </p>
        </Reveal>
        <ul className="space-y-1">
          {BARRIERS.map((b, k) => (
            <Barrier key={b} b={b} k={k} />
          ))}
        </ul>
      </div>

      {/* Официальная статистика с источниками */}
      <div className="grid gap-px overflow-hidden border-y border-border sm:grid-cols-2">
        {FACTS.map((f, k) => (
          <Reveal key={f.value} delay={k * 0.08} className={k === 1 ? "border-t border-border sm:border-l sm:border-t-0" : ""}>
            <figure className="py-10 sm:px-8 sm:first:pl-0">
              <p className="stat-glow font-display text-7xl font-semibold leading-none tracking-[-0.05em] md:text-8xl">
                <span className="hero-shine -mx-[0.12em] inline-block px-[0.12em] py-[0.04em]">{f.value}</span>
              </p>
              <p className="mt-5 max-w-sm text-xl leading-snug">{f.text}</p>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                Source:{" "}
                <a href={f.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
                  {f.source}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal className="grid gap-10 border-t border-border pt-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <p className="text-[15px] text-brand">Our mission</p>
        <div>
          <p className="max-w-2xl text-2xl leading-snug tracking-[-0.02em] md:text-3xl">
            Make AI opportunity accessible to women and girls everywhere: free education, mentorship, founder support, funding, community and leadership.
          </p>
          <PillLink href={join("chapter")} className="mt-10">
            Get involved
          </PillLink>
        </div>
      </Reveal>
    </div>
  );
}

// Для кого: шесть групп крупным текстом в сетке с тонкими линиями вместо таблеток
function Audience() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
      <Reveal>
        <h3 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">Built for every stage</h3>
        <p className="mt-4 max-w-sm text-lg text-muted-foreground">Wherever she is right now, there is a place to start.</p>
      </Reveal>
      <ul className="grid border-t border-border sm:grid-cols-2">
        {SERVE.map((s, k) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: (k % 2) * 0.08, ease }}
            className="border-b border-border py-6 text-2xl font-medium tracking-[-0.03em] sm:odd:pr-8 sm:even:border-l sm:even:pl-8 md:text-[1.75rem]"
          >
            {s}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function Values() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % VALUES.length), 3200);
    return () => clearInterval(t);
  }, [auto, inView, reduce]);

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div>
        <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-5xl">What we stand for</h3>
        <ul className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:gap-0.5">
          {VALUES.map((v, k) => (
            <li key={v.name}>
              <button
                onClick={() => {
                  setI(k);
                  setAuto(false);
                }}
                aria-pressed={k === i}
                className={cn(
                  "relative rounded-full px-4 py-2 text-left font-medium transition-colors lg:px-0 lg:py-1.5 lg:text-3xl lg:tracking-[-0.03em]",
                  k === i ? "bg-pink text-white lg:bg-transparent lg:text-brand" : "bg-muted text-muted-foreground hover:text-foreground lg:bg-transparent lg:text-foreground/25",
                )}
              >
                {v.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel-pastel relative grid min-h-[300px] place-items-center overflow-hidden rounded-2xl p-8 md:p-14">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease }}
            className="max-w-md text-center font-display text-3xl font-semibold leading-[1.15] tracking-[-0.035em] md:text-[2.6rem]"
          >
            {VALUES[i].text}
          </motion.p>
        </AnimatePresence>
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
          {VALUES.map((v, k) => (
            <span key={v.name} className={cn("h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none", k === i ? "w-6 bg-brand" : "w-1.5 bg-foreground/20")} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Фото основательницы с womenwhoai.space/about лежит в public/team/zere.jpg. Лидеры без фото: флаг, имя и LinkedIn.
// Ссылки на LinkedIn лидеров на сайте организации не опубликованы: добавить в LINKEDIN по стране (или роли), и кнопка появится.
const LINKEDIN: Record<string, string> = {};

type Member = { name: string; role: string; country: string | null; code: string | null; linkedin?: string };
const TEAM: Member[] = [
  ...CHAPTERS.map((c) => ({ name: c.leader as string, role: "Chapter Leader", country: c.name as string, code: c.code as string })),
  { name: "Amir", role: "Clubs Leader", country: null, code: null },
  { name: "Alikhan", role: "Media Leader", country: null, code: null },
].map((m) => ({ ...m, linkedin: LINKEDIN[m.country ?? m.role] }));

// Команда: основательница крупно с фото, ниже лидеры списком с флагами, именами и ссылками на LinkedIn.
function Team() {
  const reduce = useReducedMotion();
  return (
    <div>
      <Reveal>
        <h3 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">The people building it</h3>
      </Reveal>

      <Reveal className="mt-10 grid items-end gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] md:gap-14">
        <img src="/team/zere.jpg" alt="Zere Mushekbayeva, founder of Women Who AI" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        <div className="pb-2">
          <p className="text-[15px] text-brand">Founder</p>
          <p className="mt-3 text-balance text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">Zere Mushekbayeva</p>
          <p className="mt-5 max-w-md text-lg leading-snug text-muted-foreground">
            Founded Women Who AI, now represented in {COUNTRIES} countries.
          </p>
          <a
            href="https://www.linkedin.com/in/zere-mushekbayeva-b08299275"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-[15px] underline-offset-4 hover:underline"
          >
            <LinkedinLogo size={18} weight="fill" /> LinkedIn
          </a>
        </div>
      </Reveal>

      <ul className="mt-16 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
        {TEAM.map((p, k) => (
          <motion.li
            key={`${p.name}-${p.country ?? p.role}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: (k % 3) * 0.05, duration: 0.5, ease }}
            className="flex items-center gap-4 border-b border-border py-5"
          >
            {p.code ? (
              <img src={`https://flagcdn.com/w80/${p.code}.png`} alt="" loading="lazy" className="size-9 shrink-0 rounded-full object-cover" />
            ) : (
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-sm text-muted-foreground">{p.name[0]}</span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-medium tracking-[-0.02em]">{p.name}</span>
              <span className="block text-sm text-muted-foreground">{p.country ? `${p.country} chapter` : p.role}</span>
            </span>
            {p.linkedin && (
              <a
                href={p.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.name} on LinkedIn`}
                className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand hover:text-foreground"
              >
                <LinkedinLogo size={16} weight="fill" />
              </a>
            )}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SplitHeading text="Who we are" className="text-4xl tracking-[-0.04em] md:text-6xl" />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A global nonprofit creating an ecosystem where a girl can go all the way from her first contact with AI to leading in it.
          </p>
        </Reveal>
        <div className="mt-20 md:mt-28">
          <Why />
        </div>

        <div className="mt-28 md:mt-40">
          <Journey />
        </div>

        <div className="mt-28 md:mt-40">
          <Audience />
        </div>

        <div className="mt-24">
          <Values />
        </div>

        <div className="mt-24">
          <Team />
        </div>
      </div>
    </section>
  );
}
