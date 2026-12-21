// Events: в том же языке, что Programs и About. Сверху крупный заголовок и строка статуса с мигающей точкой:
// объявленных событий на womenwhoai.space пока нет, поэтому честно «скоро» и ссылки, где их объявят.
// Дальше прошедшие события, Global Summit как постер на фото (четыре части саммита внизу), региональные форумы крупным списком,
// где строка под курсором загорается розовым, и форматы событий в отделениях. Фильтры убраны: фильтровать нечего.
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Reveal, ease } from "@/components/ui/reveal";
import { PillLink } from "@/components/ui/pill-link";
import { SOCIALS, join } from "@/lib/site";
import { COUNTRIES } from "@/lib/chapters";

// Прошедшие события, тексты со страницы события на womenwhoai.space
const PAST = [
  {
    type: "Buildathon",
    title: "Women Who AI Buildathon",
    date: "15 November 2026",
    place: "Narxoz University, Almaty",
    text: "A one-day event where teams went from idea to a working product using AI. No coding experience needed.",
    facts: ["$346,000 in prizes and grants", "3 workshops by industry speakers", "3 hours of building with mentors", "Pitches in front of judges"],
    image: "/events/buildathon-almaty-2026.jpg",
    href: "https://womenwhoai.space/events/buildathon-almaty-2026",
  },
];

const SUMMIT = ["Keynotes", "Founder panels", "Live pitches", "Awards"];
const FORUMS = ["Central Asia", "South Asia", "Southeast Asia", "East Asia", "MENA", "Europe", "Africa", "North America", "Latin America", "Oceania"];
const FORMATS = ["Access Days", "Workshops", "Buildathons", "Hackathons", "Webinars"];
const CHANNELS = [
  { label: "Instagram", href: SOCIALS.instagram },
  { label: "Telegram", href: SOCIALS.telegram },
  { label: "LinkedIn", href: SOCIALS.linkedin },
];

export function Events() {
  const reduce = useReducedMotion();
  return (
    <section id="events" className="px-5 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h1 className="max-w-4xl text-balance text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Where the movement <span className="text-muted-foreground">meets.</span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-xl leading-snug text-muted-foreground">
            A Global Summit six times a year on six continents, regional forums, and local events run by chapters in {COUNTRIES} countries.
          </p>
        </Reveal>

        <Reveal className="mt-12 flex flex-col gap-4 border-y border-border py-6 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-3 text-lg">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-brand" />
            </span>
            New events are being announced soon.
          </p>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-muted-foreground">
            See them first on
            {CHANNELS.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-foreground underline-offset-4 hover:underline">
                {c.label}
                <ArrowUpRight size={14} className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </p>
        </Reveal>

        {/* Прошедшие события с womenwhoai.space/events (вкладка Past) */}
        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">Past events</h2>
            <p className="mt-4 max-w-sm text-lg text-muted-foreground">What we have already built together.</p>
          </Reveal>
          <ul className="border-t border-border">
            {PAST.map((e) => (
              <motion.li
                key={e.href}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease }}
                className="grid gap-6 border-b border-border py-8 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-8"
              >
                  <a href={e.href} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-xl">
                    <img src={e.image} alt={`${e.title} poster`} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                  </a>
                  <div>
                    <p className="text-[15px] text-brand">
                      {e.type} · {e.date} · {e.place}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{e.title}</h3>
                    <p className="mt-3 max-w-lg text-lg leading-snug text-muted-foreground">{e.text}</p>
                    <ul className="mt-5 grid gap-x-8 gap-y-1.5 text-[15px] sm:grid-cols-2">
                      {e.facts.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a href={e.href} target="_blank" rel="noreferrer" className="group mt-6 inline-flex items-center gap-1 text-[15px] underline-offset-4 hover:underline">
                      Event details
                      <ArrowUpRight size={14} className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Global Summit как постер */}
        <Reveal className="mt-16 md:mt-24">
          <figure>
            <div className="relative overflow-hidden rounded-2xl">
              <img src="/women/womencourage.jpg" alt="Women at the womENcourage conference, 2017" loading="lazy" className="aspect-[4/5] w-full object-cover grayscale sm:aspect-[16/10] lg:aspect-[16/8]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
                <p className="text-[15px] text-brand">Six times a year, on six continents</p>
                <h2 className="mt-2 text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">Global Summit</h2>
                <p className="mt-4 max-w-md text-lg text-white/75">The whole movement in one room.</p>
                <ul className="mt-8 grid grid-cols-2 border-t border-white/20 md:grid-cols-4">
                  {SUMMIT.map((s, k) => (
                    <motion.li
                      key={s}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 0.5, delay: 0.15 + k * 0.08, ease }}
                      className="pt-4 text-lg md:text-xl"
                    >
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">womENcourage conference, 2017.</figcaption>
          </figure>
        </Reveal>

        {/* Региональные форумы */}
        <div className="mt-24 grid gap-10 md:mt-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">Regional forums</h2>
            <p className="mt-4 max-w-sm text-lg text-muted-foreground">Smaller gatherings that bring chapters of one region together, on every continent.</p>
          </Reveal>
          <ul className="border-t border-border">
            {FORUMS.map((f, k) => (
              <motion.li
                key={f}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: k * 0.04, ease }}
                className="group flex items-baseline justify-between border-b border-border py-4"
              >
                <span className="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-none tracking-[-0.045em] text-foreground/60 transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-foreground motion-reduce:transition-none">
                  {f}
                </span>
                <span className="size-2 rounded-full bg-border transition-colors duration-300 group-hover:bg-brand" />
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Форматы в отделениях */}
        <div className="mt-24 grid gap-10 md:mt-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">In your city</h2>
            <p className="mt-4 max-w-sm text-lg text-muted-foreground">Run by local chapters and school or university clubs.</p>
          </Reveal>
          <Reveal>
            <p className="text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.04em]">
              {FORMATS.map((f, k) => (
                <span key={f}>
                  {f}
                  {k < FORMATS.length - 1 && <span className="text-brand"> / </span>}
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-24 flex flex-col items-start gap-8 border-t border-border pt-14 md:mt-32 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">Want an event in your city? Open a chapter.</p>
          <PillLink href={join("chapter")}>Open a chapter</PillLink>
        </Reveal>
      </div>
    </section>
  );
}
