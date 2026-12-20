// «What we do»: все семь программ со страницы womenwhoai.space/programs.
// Сверху главная программа (Mentor Network) в пастельной панели с живой схемой подбора наставника,
// ниже бенто из шести программ разного размера и фона, в каждой своя маленькая живая схема.
// Все тексты взяты с их сайта, ничего не придумано.
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Certificate,
  CheckCircle,
  Clock,
  Coins,
  Flag,
  GraduationCap,
  Lightning,
  RocketLaunch,
  ShieldCheck,
  Stethoscope,
  Trophy,
  UserFocus,
  UsersThree,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { join } from "@/lib/site";
import { Reveal, ease } from "@/components/ui/reveal";

const MENTORS = ["Founders", "AI engineers", "Researchers", "Investors", "Executives"];
const CLINICS = ["Product", "Fundraising", "Marketing", "Legal", "Growth"];

function MatchVisual() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => v + 1), 1600);
    return () => clearInterval(t);
  }, [reduce]);
  const m = i % MENTORS.length;
  const c = i % CLINICS.length;

  return (
    <div className="w-full rounded-2xl bg-card/90 p-5 shadow-[0_10px_40px_rgb(0_0_0/.45)] backdrop-blur md:p-7">
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-3 sm:gap-5">
        <ul className="space-y-1.5">
          {MENTORS.map((r, k) => (
            <li
              key={r}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 motion-reduce:transition-none",
                k === m ? "bg-brand text-white" : "text-muted-foreground",
              )}
            >
              {r}
            </li>
          ))}
        </ul>
        <motion.span key={m} initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5, ease }} className="h-px w-8 origin-left bg-brand sm:w-14" />
        <div className="rounded-2xl border border-border bg-background px-4 py-5 text-center sm:px-6">
          <UserFocus size={26} className="mx-auto text-brand" />
          <p className="mt-2 font-semibold">You</p>
          <p className="text-xs text-muted-foreground">mentee</p>
        </div>
      </div>
      <div className="mt-6 border-t border-border pt-5">
        <p className="flex items-center gap-2 text-sm font-medium">
          <Stethoscope size={16} className="text-brand" />
          Founder clinics
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CLINICS.map((t, k) => (
            <span
              key={t}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors duration-300 motion-reduce:transition-none",
                k === c ? "border-brand bg-brand/10 text-foreground" : "border-border text-muted-foreground",
              )}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Featured() {
  const points: { icon: Icon; title: string; text: string }[] = [
    { icon: UsersThree, title: "One mentor, one mentee", text: "Personal one-to-one guidance matched to your goals." },
    { icon: Clock, title: "Office hours", text: "Drop-in sessions with experts." },
    { icon: Stethoscope, title: "Founder clinics", text: "Product, fundraising, marketing, legal, growth." },
  ];
  return (
    <Reveal>
      <div className="panel-pastel grid gap-10 overflow-hidden rounded-[28px] p-6 md:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex rounded-full bg-card/80 px-3 py-1 text-xs font-medium">Featured program</span>
          <h3 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Mentor Network</h3>
          <p className="mt-4 max-w-md text-lg text-foreground/70">
            A global network connecting women and girls with founders, AI engineers, researchers, investors and executives.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {points.map((p) => (
              <li key={p.title}>
                <p.icon size={22} className="text-brand" />
                <p className="mt-2 font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-foreground/65">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={join("mentee")} className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-medium text-white shadow-[0_8px_30px_rgb(226_24_128/.35)] transition-transform active:scale-[0.98]">
              Find a mentor <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={join("mentor")} className="inline-flex h-12 items-center rounded-full border border-white/20 bg-card/60 px-6 font-medium transition-transform active:scale-[0.98]">
              Become a mentor
            </a>
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-foreground/60">
            <ShieldCheck size={18} className="mt-px shrink-0" />
            All mentorship follows clear safeguarding and professional conduct standards.
          </p>
        </div>
        <MatchVisual />
      </div>
    </Reveal>
  );
}

type Tone = "muted" | "dark" | "pastel" | "pink";
const TONE: Record<Tone, string> = {
  muted: "bg-muted",
  dark: "panel-magenta text-white",
  pastel: "panel-pastel",
  pink: "panel-rose",
};

function Tile({ className, icon: I, title, text, tag, tone = "muted", children, delay = 0 }: { className?: string; icon: Icon; title: string; text: string; tag?: string; tone?: Tone; children?: React.ReactNode; delay?: number }) {
  const dark = tone === "dark";
  return (
    <Reveal delay={delay} className={cn("flex min-w-0", className)}>
      <article className={cn("group flex w-full flex-col justify-between gap-8 overflow-hidden rounded-[28px] p-7 md:p-8", TONE[tone])}>
        <div>
          <div className="flex items-center justify-between">
            <span className={cn("grid h-11 w-11 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none", dark ? "bg-white/15" : "bg-card")}>
              <I size={22} className={dark ? "text-white" : "text-brand"} />
            </span>
            {tag && <span className={cn("rounded-full px-3 py-1 text-xs font-medium", dark ? "bg-white text-brand" : "bg-brand text-white")}>{tag}</span>}
          </div>
          <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
          <p className={cn("mt-2 max-w-sm", dark ? "text-white/80" : tone === "muted" ? "text-muted-foreground" : "text-foreground/70")}>{text}</p>
        </div>
        {children}
      </article>
    </Reveal>
  );
}

function Weeks() {
  const reduce = useReducedMotion();
  return (
    <div>
      <div className="grid grid-cols-12 gap-1.5">
        {Array.from({ length: 12 }, (_, k) => (
          <motion.span
            key={k}
            initial={reduce ? false : { scaleY: 0.15, opacity: 0.3 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: 0.2 + k * 0.07, duration: 0.5, ease }}
            className={cn("h-16 origin-bottom rounded-md", k < 8 ? "bg-white" : "bg-white/20")}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-white/70">
        <span>week 1</span>
        <span className="max-sm:hidden">week 8</span>
        <span className="flex items-center gap-1.5 text-white">
          <Flag size={14} weight="fill" className="text-white" />
          Global Demo Day
        </span>
      </div>
    </div>
  );
}

function Track() {
  const reduce = useReducedMotion();
  const steps = ["AI foundations", "Learning tracks", "Building AI products"];
  const item = (k: number) => ({
    initial: reduce ? false : { opacity: 0, x: -10 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.8 },
    transition: { delay: 0.15 + k * 0.15, ease },
  });
  return (
    <ol className="space-y-2">
      {steps.map((s, k) => (
        <motion.li key={s} {...item(k)} className="flex items-center gap-2.5 rounded-xl bg-card px-3.5 py-2.5 text-sm">
          <CheckCircle size={18} weight="fill" className="text-brand" />
          {s}
        </motion.li>
      ))}
      <motion.li {...item(3)} className="flex items-center gap-2.5 rounded-xl border border-dashed border-brand/50 px-3.5 py-2.5 text-sm font-medium">
        <Certificate size={18} className="text-brand" />
        Certificate on completion
      </motion.li>
    </ol>
  );
}

function Places() {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-wrap gap-2">
      {["Schools", "Universities", "Hubs"].map((p, k) => (
        <motion.span
          key={p}
          initial={reduce ? false : { opacity: 0, y: 14, rotate: k % 2 ? 4 : -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: k % 2 ? 2 : -2 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ delay: 0.15 + k * 0.12, type: "spring", stiffness: 200, damping: 18 }}
          className="rounded-full bg-card px-5 py-2.5 text-sm font-medium shadow-[0_6px_20px_rgb(0_0_0/.45)]"
        >
          {p}
        </motion.span>
      ))}
    </div>
  );
}

function Bracket() {
  const reduce = useReducedMotion();
  const line = (d: number) => ({
    initial: reduce ? false : { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true, amount: 0.8 },
    transition: { delay: d, duration: 0.5, ease },
  });
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="grid gap-2">
        {["Regional", "Regional", "Regional", "Regional"].map((r, k) => (
          <span key={k} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground sm:px-4">
            {r}
          </span>
        ))}
      </div>
      <motion.span {...line(0.1)} className="h-px w-5 origin-left bg-brand sm:w-10" />
      <div className="grid gap-10">
        {[0, 1].map((k) => (
          <span key={k} className="h-8 w-12 rounded-full border border-brand/40 bg-card sm:w-20" />
        ))}
      </div>
      <motion.span {...line(0.5)} className="h-px w-5 origin-left bg-brand sm:w-10" />
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 220, damping: 18 }}
        className="rounded-2xl bg-brand px-4 py-4 text-center text-white sm:px-6"
      >
        <Trophy size={26} weight="fill" className="mx-auto text-white" />
        <p className="mt-1.5 whitespace-nowrap text-sm font-semibold">Global finals</p>
      </motion.div>
    </div>
  );
}

export function Programs() {
  return (
    <section id="programs" className="px-4 pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] md:text-6xl">What we do</h2>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">Seven programs for every stage, from a first AI lesson to your own AI company.</p>
        </Reveal>

        <div className="mt-12">
          <Featured />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6">
          <Tile className="md:col-span-4" tone="dark" icon={RocketLaunch} tag="Flagship" title="Founder Fellowship" text="8-12 weeks for women building AI ventures, ending at Global Demo Day.">
            <Weeks />
          </Tile>
          <Tile className="md:col-span-2" delay={0.06} icon={GraduationCap} title="Women Who AI Academy" text="Free learning tracks with certificates on completion.">
            <Track />
          </Tile>
          <Tile className="md:col-span-3" tone="pastel" icon={Lightning} title="Access Days" text="Free, hands-on intro AI events in schools, universities and hubs.">
            <Places />
          </Tile>
          <Tile className="md:col-span-3" delay={0.06} icon={Coins} title="Catalyst Grants" text="Non-dilutive grants at every stage.">
            <p className="font-display text-7xl font-semibold tracking-[-0.05em]">
              0%<span className="ml-3 align-middle text-base font-normal tracking-normal text-muted-foreground">equity taken</span>
            </p>
          </Tile>
          <Tile className="md:col-span-2" tone="pink" icon={Briefcase} title="Career Accelerator" text="Get hired in AI and tech.">
            <a href={join("contact")} className="group inline-flex w-fit items-center gap-1.5 font-medium">
              Ask about it <ArrowUpRight weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Tile>
          <Tile className="md:col-span-4" delay={0.06} icon={Trophy} title="Global Challenge" text="An annual competition from regional selection to global finals.">
            <Bracket />
          </Tile>
        </div>
      </div>
    </section>
  );
}
