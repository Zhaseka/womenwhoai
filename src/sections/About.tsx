// «About» со страницы womenwhoai.space/about, собранный в один блок главной:
// путь девушки в экосистеме (их же фраза, разложенная на шаги), кого они поддерживают, проблема, видение и миссия,
// семь ценностей (переключаются сами, пока блок на экране) и команда. Все тексты и имена с их сайта.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Eye, LinkedinLogo, Target, WarningCircle } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Reveal, ease } from "@/components/ui/reveal";
import { CHAPTERS } from "@/sections/Hero";

const JOURNEY = [
  "Discover AI for the first time",
  "Gain practical skills",
  "Meet a mentor",
  "Build a project or startup",
  "Receive funding",
  "Join an international network",
  "Become a mentor, founder, investor or leader",
];

const SERVE = ["Girls 13-18", "University students", "Early-career women", "Aspiring founders", "Existing founders", "Women from underserved communities"];

const VALUES = [
  { name: "Access", text: "Opportunity should never depend on where you were born." },
  { name: "Ambition", text: "We aim for women to lead AI, not just join it." },
  { name: "Action", text: "We build, ship and measure, not just talk." },
  { name: "Community", text: "No one rises alone; we rise together." },
  { name: "Responsibility", text: "AI must be safe, fair and accountable." },
  { name: "Global Thinking", text: "Local chapters, one worldwide movement." },
  { name: "Pay It Forward", text: "Every woman who succeeds opens the door for the next." },
];

function Journey() {
  const reduce = useReducedMotion();
  return (
    <ol className="relative mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-7 lg:gap-2">
      <motion.span
        aria-hidden
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.6, ease }}
        className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-brand lg:block"
      />
      {JOURNEY.map((s, k) => (
        <motion.li
          key={s}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.1 + k * 0.16, duration: 0.6, ease }}
          className="relative flex items-center gap-4 lg:flex-col lg:items-start lg:gap-5"
        >
          <span
            className={cn(
              "relative grid h-11 w-11 shrink-0 place-items-center rounded-full border text-sm font-semibold",
              k === JOURNEY.length - 1 ? "border-brand bg-brand text-white" : "border-border bg-white",
            )}
          >
            {k + 1}
          </span>
          <span className="text-[15px] font-medium leading-snug lg:pr-2">{s}</span>
        </motion.li>
      ))}
    </ol>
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
                  k === i ? "bg-foreground text-background lg:bg-transparent lg:text-foreground" : "bg-muted text-muted-foreground hover:text-foreground lg:bg-transparent lg:text-foreground/25",
                )}
              >
                {v.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel-pastel relative grid min-h-[300px] place-items-center overflow-hidden rounded-[28px] p-8 md:p-14">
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
            <span key={v.name} className={cn("h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none", k === i ? "w-6 bg-foreground" : "w-1.5 bg-foreground/20")} />
          ))}
        </div>
      </div>
    </div>
  );
}

const TEAM = [
  ...CHAPTERS.map((c) => ({ name: c.leader, role: "Chapter Leader", country: c.name, code: c.code as string | null })),
  { name: "Amir", role: "Clubs Leader", country: null, code: null },
  { name: "Alikhan", role: "Media Leader", country: null, code: null },
];

function Team() {
  const reduce = useReducedMotion();
  return (
    <div>
      <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-5xl">The people building it</h3>
      <div className="mt-8 grid gap-3 lg:grid-cols-[1fr_2fr]">
        <Reveal className="flex">
          <div className="flex w-full flex-col justify-between gap-10 rounded-[28px] bg-foreground p-7 text-background md:p-8">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-brand text-2xl font-semibold text-white">ZM</span>
            <div>
              <p className="text-sm text-white/55">Founder</p>
              <p className="mt-1 text-2xl font-semibold tracking-[-0.03em]">Zere Mushekbayeva</p>
              <a
                href="https://www.linkedin.com/in/zere-mushekbayeva-b08299275"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium transition-colors hover:bg-white/15"
              >
                <LinkedinLogo size={18} weight="fill" /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {TEAM.map((p, k) => (
            <motion.li
              key={p.name}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: (k % 4) * 0.05, duration: 0.6, ease }}
              className="flex items-center gap-3 rounded-2xl bg-muted p-3 pr-4"
            >
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold">
                  {p.name[0]}
                  {p.code && (
                    <img src={`https://flagcdn.com/w40/${p.code}.png`} alt="" className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full object-cover ring-2 ring-muted" loading="lazy" />
                  )}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate font-medium">{p.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{p.country ?? p.role}</span>
                </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Who we are</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A global nonprofit creating an ecosystem where a girl can go all the way from her first contact with AI to leading in it.
          </p>
        </Reveal>
        <Journey />

        <div className="mt-16 grid gap-3 md:grid-cols-3">
          {[
            { icon: WarningCircle, title: "The problem: an access gap", text: "Women remain underrepresented among those building, funding and leading AI. Barriers start early: no exposure, few role models, no mentors, no networks, no capital." },
            { icon: Eye, title: "Vision", text: "A world where women have equal power to shape the future of artificial intelligence." },
            { icon: Target, title: "Mission", text: "To make AI opportunity accessible to women and girls globally through free education, mentorship, entrepreneurship support, funding, community, and leadership opportunities." },
          ].map((c, k) => (
            <Reveal key={c.title} delay={k * 0.06} className="flex">
              <div className={cn("w-full rounded-[28px] p-7 md:p-8", k === 0 ? "bg-[linear-gradient(160deg,#FCE4EF_0%,#F7C4DC_100%)]" : "bg-muted")}>
                <c.icon size={26} className="text-brand" />
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                <p className={cn("mt-3 leading-relaxed", k === 0 ? "text-foreground/75" : "text-muted-foreground")}>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">Every stage of the journey</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {SERVE.map((s) => (
              <li key={s} className="rounded-full border border-border px-5 py-2.5 text-[15px]">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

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
