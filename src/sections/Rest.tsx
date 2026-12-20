// Цитата, отделения на глобусе, «Get involved» с вкладками и подвал.
// Отделения: тёмная панель, линейный глобус (Wireframe Dotted Globe из 21st), список стран с лидерами слева;
// клик по стране поворачивает Землю к ней, пока никто не кликал, Земля сама облетает страны по очереди.
// Get involved: шесть вкладок как на womenwhoai.space/get-involved; ссылки вида #join-club открывают нужную вкладку.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Buildings,
  ChalkboardTeacher,
  EnvelopeSimple,
  Handshake,
  InstagramLogo,
  LinkedinLogo,
  MagnifyingGlass,
  Student,
  TelegramLogo,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { EMAIL, SOCIALS, join, mailto } from "@/lib/site";
import { Reveal, ease } from "@/components/ui/reveal";
import { ScrollWordReveal } from "@/components/ui/scroll-word-reveal";
import { Wordmark } from "@/components/ui/footer-wordmark";
import { WireGlobe } from "@/components/ui/wire-globe";
import type { GlobeTheme } from "@/components/ui/wire-globe";
import { CHAPTERS, HIGHLIGHT, MARKERS } from "@/sections/Hero";

// Тёмная версия глобуса, как блок с Землёй у trytetsu: белые линии на почти чёрном
const DARK: GlobeTheme = {
  sphere: "#100A10",
  line: "#FFFFFF",
  grid: "rgb(255 255 255 / .14)",
  dot: "rgb(255 255 255 / .42)",
  brand: "#FF4FA3",
  label: "#FFFFFF",
  labelText: "#111113",
};

export function Quote() {
  return (
    <ScrollWordReveal
      text="Women should not only use the technologies shaping the future. They should build them, lead them, fund them, and decide how they affect society."
      accent={["build", "lead", "fund"]}
      caption="Women Who AI"
    />
  );
}

function useEarthSize() {
  const [s, setS] = useState(520);
  useEffect(() => {
    const on = () => setS(window.innerWidth < 640 ? Math.min(window.innerWidth - 56, 360) : window.innerWidth < 1024 ? 480 : 540);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return s;
}

export function Chapters() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState<number | null>(null);
  const [tour, setTour] = useState(true);
  const size = useEarthSize();

  // Облёт стран по очереди, пока блок на экране и никто не выбрал страну сам
  useEffect(() => {
    if (!tour || !inView || reduce) return;
    const first = setTimeout(() => setActive((v) => (v === null ? 0 : v)), 900);
    const t = setInterval(() => setActive((v) => ((v ?? -1) + 1) % CHAPTERS.length), 3600);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [tour, inView, reduce]);

  const pick = (i: number) => {
    setActive(i);
    setTour(false);
  };
  const c = active === null ? null : CHAPTERS[active];

  return (
    <section id="chapters" className="px-4 pb-24 pt-32 md:pb-32 md:pt-40">
      <Reveal>
        <div ref={ref} className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[28px] panel-night ring-1 ring-white/10 px-6 py-12 text-white md:px-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="relative">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] md:text-6xl">One global movement</h2>
            <p className="mt-4 max-w-sm text-lg text-white/65">Local chapters around the world. Pick a country to meet its leader.</p>

            <ul className="mt-10 grid max-w-md grid-cols-2 gap-1">
              {CHAPTERS.map((ch, k) => (
                <li key={ch.code}>
                  <button
                    onClick={() => pick(k)}
                    aria-pressed={k === active}
                    className={cn(
                      "relative flex w-full items-center gap-3 rounded-full py-2 pl-2 pr-4 text-left text-sm transition-colors",
                      k === active ? "text-white" : "text-white/60 hover:text-white",
                    )}
                  >
                    {k === active && (
                      <motion.span layoutId="chapter-pill" className="absolute inset-0 rounded-full bg-white/12 ring-1 ring-white/15" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <img src={`https://flagcdn.com/w80/${ch.code}.png`} alt="" width={26} height={26} className="relative h-[26px] w-[26px] rounded-full object-cover" loading="lazy" />
                    <span className="relative">{ch.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto">
            <WireGlobe size={size} theme={DARK} markers={MARKERS} highlight={HIGHLIGHT} active={active} onPick={pick} start={[40, 30]} />
            <div className="absolute -bottom-4 left-1/2 h-16 -translate-x-1/2">
              <AnimatePresence mode="wait">
                {c && (
                  <motion.div
                    key={c.code}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3 whitespace-nowrap rounded-full bg-card py-2 pl-2 pr-2 text-foreground shadow-[0_10px_40px_rgb(0_0_0/.35)]"
                  >
                    <img src={`https://flagcdn.com/w80/${c.code}.png`} alt="" className="h-9 w-9 rounded-full object-cover" />
                    <span className="pr-2 leading-tight">
                      <span className="block text-xs text-muted-foreground">{c.name} chapter</span>
                      <span className="block text-sm font-medium">{c.leader}, Chapter Leader</span>
                    </span>
                    <a
                      href={mailto(`Women Who AI ${c.name} chapter`)}
                      aria-label={`Contact the ${c.name} chapter`}
                      className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white transition-transform active:scale-95"
                    >
                      <EnvelopeSimple size={16} />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-4 grid max-w-6xl gap-4 md:grid-cols-[1.25fr_1fr]">
        <Reveal className="flex">
          <div className="flex w-full flex-col rounded-[28px] bg-muted p-8 md:p-10">
            <Buildings size={28} className="text-brand" />
            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">Your country isn't here?</h3>
            <p className="mt-3 max-w-md text-muted-foreground">Lead Women Who AI locally with our playbooks, curriculum and global speakers.</p>
            <a href={join("chapter")} className="group mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-brand px-6 font-medium text-white shadow-[0_8px_30px_rgb(226_24_128/.35)] transition-transform active:scale-[0.98]">
              Open a chapter <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
        <Reveal className="flex" delay={0.08}>
          <div className="panel-pastel flex w-full flex-col rounded-[28px] p-8 md:p-10">
            <Student size={28} className="text-brand" />
            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">Open a club at your school or university</h3>
            <p className="mt-3 text-foreground/70">Bring AI education to your campus. Run by students, for students.</p>
            <a href={join("club")} className="group mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-brand px-6 font-medium text-white transition-transform active:scale-[0.98]">
              Open a club <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type TabId = "chapter" | "club" | "mentor" | "mentee" | "partner" | "contact";
type Tab = {
  id: TabId;
  label: string;
  icon: Icon;
  title: string;
  text?: string;
  lists?: { title: string; items: string[] }[];
  steps?: string[];
  cta: string;
};

const TABS: Tab[] = [
  {
    id: "chapter",
    label: "Open a Chapter",
    icon: Buildings,
    title: "Open a chapter in your country",
    lists: [
      { title: "What chapters do", items: ["Workshops", "School programs", "AI bootcamps", "Hackathons", "Webinars", "Mentorship", "Regional forums"] },
      { title: "What you receive", items: ["Brand guidelines", "Event playbooks", "Curriculum", "Training", "Partnership materials", "Access to global speakers"] },
    ],
    steps: ["Apply", "Interview", "Chapter Leader Training", "Launch"],
    cta: "Apply to open a chapter",
  },
  {
    id: "club",
    label: "Open a Club",
    icon: Student,
    title: "Open a club in your school or university",
    text: "Clubs bring AI education into schools and universities, run by students, for students. Led by Amir, Clubs Leader.",
    lists: [{ title: "Clubs receive", items: ["Starter kit", "Curriculum", "Event ideas", "Brand materials", "Access to mentors and speakers"] }],
    steps: ["Apply", "Get your starter kit", "Host your first meeting"],
    cta: "Apply to open a club",
  },
  { id: "mentor", label: "Become a Mentor", icon: ChalkboardTeacher, title: "Become a mentor", text: "Guide women and girls one to one through the Mentor Network.", cta: "Become a mentor" },
  { id: "mentee", label: "Find a Mentor", icon: MagnifyingGlass, title: "Find a mentor", text: "Get personal one-to-one guidance matched to your goals.", cta: "Find a mentor" },
  {
    id: "partner",
    label: "Partner With Us",
    icon: Handshake,
    title: "Partner with us",
    text: "We partner with technology companies, universities, foundations, VC funds, schools, governments and media.",
    cta: "Partner with us",
  },
  { id: "contact", label: "Contact", icon: EnvelopeSimple, title: "Get in touch", text: "Reach out to the Women Who AI team.", cta: "Write to us" },
];

export function Involved() {
  const reduce = useReducedMotion();
  const [id, setId] = useState<TabId>("chapter");
  const section = useRef<HTMLElement>(null);

  // Ссылки #join-<вкладка> со всей страницы открывают нужную вкладку и прокручивают сюда
  useEffect(() => {
    const open = () => {
      const m = window.location.hash.match(/^#join-(\w+)$/);
      const tab = m && TABS.find((t) => t.id === m[1]);
      if (!tab) return;
      setId(tab.id);
      section.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [reduce]);

  const tab = TABS.find((t) => t.id === id)!;

  return (
    <section ref={section} id="involved" className="scroll-mt-4 px-4 pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.045em] md:text-6xl">
            Every woman who succeeds should <span className="text-brand">open the door</span> for someone else.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-[280px_1fr]">
          <div role="tablist" aria-label="Ways to get involved" className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {TABS.map((t) => {
              const on = t.id === id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls="involved-panel"
                  onClick={() => setId(t.id)}
                  className={cn("relative flex shrink-0 items-center gap-3 rounded-full px-4 py-3 text-left text-sm font-medium transition-colors lg:rounded-2xl lg:text-base", on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {on && <motion.span layoutId="involved-tab" className="absolute inset-0 rounded-full bg-brand/15 ring-1 ring-brand/40 lg:rounded-2xl" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <t.icon size={20} className={cn("relative", on && "text-brand")} />
                  <span className="relative whitespace-nowrap">{t.label}</span>
                </button>
              );
            })}
          </div>

          <div id="involved-panel" role="tabpanel" aria-labelledby={`tab-${id}`} className="min-h-[420px] rounded-[28px] bg-card p-6 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={id} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
                <h3 className="text-3xl font-semibold tracking-[-0.035em] md:text-4xl">{tab.title}</h3>
                {tab.text && <p className="mt-3 max-w-xl text-lg text-muted-foreground">{tab.text}</p>}

                {tab.lists && (
                  <div className={cn("mt-8 grid gap-8", tab.lists.length > 1 && "md:grid-cols-2")}>
                    {tab.lists.map((l) => (
                      <div key={l.title}>
                        <p className="font-medium">{l.title}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {l.items.map((it) => (
                            <li key={it} className="rounded-full bg-muted px-3.5 py-1.5 text-sm">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {tab.steps && (
                  <ol className={cn("mt-10 grid gap-3", tab.steps.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3")}>
                    {tab.steps.map((s, k) => (
                      <motion.li
                        key={s}
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + k * 0.1, ease }}
                        className="rounded-2xl border border-border p-4"
                      >
                        <span className={cn("grid h-8 w-8 place-items-center rounded-full text-sm font-semibold", k === tab.steps!.length - 1 ? "bg-brand text-white" : "bg-muted")}>{k + 1}</span>
                        <p className="mt-3 font-medium leading-snug">{s}</p>
                      </motion.li>
                    ))}
                  </ol>
                )}

                <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a href={mailto(`Women Who AI: ${tab.label}`)} className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-medium text-white shadow-[0_8px_30px_rgb(226_24_128/.35)] transition-transform active:scale-[0.98]">
                    {tab.cta} <ArrowUpRight weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <span className="text-sm text-muted-foreground">Opens an email to {EMAIL}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

// Подвал: колонки ссылок над словом во всю ширину (Footer Wordmark из 21st, Prestige UI)
const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Events", href: "/events" },
      { label: "Chapters", href: "/chapters" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Open a chapter", href: join("chapter") },
      { label: "Open a club", href: join("club") },
      { label: "Become a mentor", href: join("mentor") },
      { label: "Partner with us", href: join("partner") },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Instagram", href: SOCIALS.instagram, external: true },
      { label: "LinkedIn", href: SOCIALS.linkedin, external: true },
      { label: "Telegram", href: SOCIALS.telegram, external: true },
    ],
  },
];

export function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="max-w-sm font-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em]">
              Women should not only be included in the future. <span className="text-brand">Women should build it.</span>
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { href: SOCIALS.instagram, icon: InstagramLogo, label: "Instagram" },
                { href: SOCIALS.linkedin, icon: LinkedinLogo, label: "LinkedIn" },
                { href: SOCIALS.telegram, icon: TelegramLogo, label: "Telegram" },
                { href: `mailto:${EMAIL}`, icon: EnvelopeSimple, label: "Email" },
              ].map((s) => (
                <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-muted transition-colors hover:bg-brand hover:text-white">
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {FOOTER_GROUPS.map((g) => (
              <div key={g.title}>
                <p className="text-sm font-medium">{g.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...("external" in l ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="group inline-flex items-center gap-1 text-[15px] text-foreground/60 transition-colors hover:text-foreground"
                      >
                        {l.label}
                        {"external" in l && <ArrowUpRight size={12} className="opacity-50 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border py-5 text-[13px] text-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Women Who AI. Global nonprofit.</p>
          <p className="sm:text-center">
            Redesign concept made for a design tutorial. Not the official site: visit{" "}
            <a href="https://womenwhoai.space/" className="underline underline-offset-2 hover:text-foreground">
              womenwhoai.space
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
            className="group inline-flex items-center gap-1.5 self-start text-foreground/60 transition-colors hover:text-foreground sm:self-auto"
          >
            Back to top <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
      <div className="px-2 sm:px-4">
        <Wordmark text="Women Who AI" />
      </div>
    </footer>
  );
}
