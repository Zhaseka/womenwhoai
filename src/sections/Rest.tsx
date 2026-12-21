// Цитата, отделения на глобусе, «Get involved» с вкладками и подвал.
// Отделения: тёмная панель, линейный глобус (Wireframe Dotted Globe из 21st), список стран с лидерами слева;
// клик по стране поворачивает Землю к ней, пока никто не кликал, Земля сама облетает страны по очереди.
// Get involved: шесть вкладок как на womenwhoai.space/get-involved; ссылки вида #join-club открывают нужную вкладку.
import { PillLink } from "@/components/ui/pill-link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import { AsciiWordmark } from "@/components/ui/ascii-wordmark";



export function Quote() {
  return (
    <ScrollWordReveal
      text="Women should not only use the technologies shaping the future. They should build them, lead them, fund them, and decide how they affect society."
      accent={["build", "lead", "fund"]}
      caption="Women Who AI"
    />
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

// Get involved: слева шесть способов крупным текстом (выбранный белый, остальные приглушены),
// справа подробности выбранного: что это, что получаешь, шаги на тонкой линии и переливающаяся кнопка.
// На телефоне подробности стоят под списком. Ссылки #/join/<вкладка> со всего сайта открывают нужный способ.
const TAB_HINT: Record<TabId, string> = {
  chapter: "Lead locally",
  club: "Students",
  mentor: "Give an hour",
  mentee: "Get guidance",
  partner: "Organisations",
  contact: "Anything else",
};

export function Involved() {
  const reduce = useReducedMotion();
  const [id, setId] = useState<TabId>("chapter");

  useEffect(() => {
    const open = () => {
      const m = window.location.hash.match(/^#\/join\/(\w+)$/);
      const tab = m && TABS.find((t) => t.id === m[1]);
      if (tab) setId(tab.id);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const tab = TABS.find((t) => t.id === id)!;

  return (
    <section id="involved" className="px-5 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h1 className="max-w-4xl text-balance text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Open the door <span className="text-muted-foreground">for someone else.</span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-xl leading-snug text-muted-foreground">Six ways to get involved. Pick one, and we will take it from there.</p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div role="tablist" aria-label="Ways to get involved" className="border-t border-border">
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
                  className="group flex w-full items-center gap-4 border-b border-border py-5 text-left outline-none focus-visible:bg-accent"
                >
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm transition-colors duration-300", on ? "text-brand" : "text-muted-foreground")}>{TAB_HINT[t.id]}</span>
                    <span className={cn("mt-1 block text-2xl font-semibold tracking-[-0.035em] transition-colors duration-300 md:text-[1.9rem]", on ? "text-foreground" : "text-foreground/45 group-hover:text-foreground/80")}>
                      {t.label}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-300",
                      on ? "border-brand bg-brand text-white" : "border-border text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground",
                    )}
                  >
                    <ArrowRight size={16} weight="bold" />
                  </span>
                </button>
              );
            })}
          </div>

          <div id="involved-panel" role="tabpanel" aria-labelledby={`tab-${id}`} className="lg:sticky lg:top-24 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div key={id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
                <h2 className="text-balance text-4xl font-semibold leading-[1] tracking-[-0.045em] md:text-5xl">{tab.title}</h2>
                {tab.text && <p className="mt-5 max-w-lg text-lg leading-snug text-muted-foreground">{tab.text}</p>}

                {tab.lists?.map((l) => (
                  <div key={l.title} className="mt-9">
                    <p className="text-sm text-brand">{l.title}</p>
                    <p className="mt-2 max-w-lg text-xl leading-relaxed">{l.items.join(", ")}.</p>
                  </div>
                ))}

                {tab.steps && (
                  <div className="mt-10">
                    <p className="text-sm text-brand">How it works</p>
                    <ol className="relative mt-5 grid gap-5" style={{ gridTemplateColumns: `repeat(${tab.steps.length}, minmax(0, 1fr))` }}>
                      <motion.span
                        aria-hidden
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.9, delay: 0.1, ease }}
                        className="absolute left-1 right-1 top-[5px] h-px origin-left bg-brand/60"
                      />
                      {tab.steps.map((s, k) => (
                        <motion.li
                          key={s}
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + k * 0.12, ease }}
                          className="relative"
                        >
                          <span className={cn("block size-[11px] rounded-full", k === tab.steps!.length - 1 ? "bg-brand" : "border border-brand bg-background")} />
                          <p className="mt-3 text-[15px] leading-snug">{s}</p>
                        </motion.li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <PillLink href={mailto(`Women Who AI: ${tab.label}`)}>{tab.cta}</PillLink>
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
      { label: "About", href: "#/about" },
      { label: "Programs", href: "#/programs" },
      { label: "Events", href: "#/events" },
      { label: "Chapters", href: "#/chapters" },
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
                <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-muted transition-colors hover:bg-pink hover:text-white">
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
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
            className="group inline-flex items-center gap-1.5 self-start text-foreground/60 transition-colors hover:text-foreground sm:self-auto"
          >
            Back to top <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
      <div className="px-2 pb-10 sm:px-4 md:pb-6">
        <AsciiWordmark text="Women Who AI" />
      </div>
    </footer>
  );
}
