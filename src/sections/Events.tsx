// «Events» со страницы womenwhoai.space/events: вкладки Upcoming и Past, фильтры по стране и типу,
// пустое состояние их же фразой, ежегодный Global Summit и региональные форумы.
// Событий у них сейчас нет, поэтому список честно пустой, фильтры при этом работают и меняют подпись.
import { SplitHeading } from "@/components/ui/split-heading";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarBlank, CaretDown, GlobeHemisphereEast, InstagramLogo, LinkedinLogo, Microphone, TelegramLogo } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { SOCIALS } from "@/lib/site";
import { Reveal, ease } from "@/components/ui/reveal";
import { CHAPTERS } from "@/sections/Hero";

const TYPES = ["Access Day", "Workshop", "Buildathon", "Forum", "Webinar", "Summit"];
const FORUMS = ["Central Asia", "Europe", "MENA", "Southeast Asia", "Africa", "Latin America"];

function Select({ label, value, onChange, options, all }: { label: string; value: string; onChange: (v: string) => void; options: string[]; all: string }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 appearance-none rounded-full border border-border bg-card pl-4 pr-10 text-sm font-medium outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring"
      >
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <CaretDown size={14} weight="bold" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
    </label>
  );
}

export function Events() {
  const reduce = useReducedMotion();
  const [when, setWhen] = useState<"Upcoming" | "Past">("Upcoming");
  const [country, setCountry] = useState("");
  const [type, setType] = useState("");

  const filtered = country || type;
  const what = [type ? `${type.toLowerCase()} events` : "events", country && `in ${country}`].filter(Boolean).join(" ");
  const message =
    when === "Upcoming"
      ? filtered
        ? `No upcoming ${what} are listed right now.`
        : "New events are being announced soon."
      : filtered
        ? `No past ${what} are listed.`
        : "Past events will be listed here.";

  return (
    <section id="events" className="bg-muted px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SplitHeading text="Events" className="text-4xl tracking-[-0.04em] md:text-6xl" />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="flex">
            <div className="flex w-full flex-col rounded-2xl bg-card p-5 md:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <div role="tablist" aria-label="When" className="flex rounded-full bg-muted p-1">
                  {(["Upcoming", "Past"] as const).map((w) => (
                    <button key={w} role="tab" aria-selected={w === when} onClick={() => setWhen(w)} className={cn("relative rounded-full px-4 py-2 text-sm font-medium transition-colors", w === when ? "text-foreground" : "text-muted-foreground")}>
                      {w === when && <motion.span layoutId="events-when" className="absolute inset-0 rounded-full bg-card shadow-[0_1px_3px_rgb(17_17_19/.12)]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                      <span className="relative">{w}</span>
                    </button>
                  ))}
                </div>
                <Select label="Filter by country" value={country} onChange={setCountry} options={CHAPTERS.map((c) => c.name)} all="All countries" />
                <Select label="Filter by type" value={type} onChange={setType} options={TYPES} all="All types" />
              </div>

              <div className="mt-5 grid flex-1 place-items-center rounded-2xl border border-dashed border-foreground/15 px-6 py-16 text-center">
                <AnimatePresence mode="wait">
                  <motion.div key={message} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
                    <CalendarBlank size={32} className="mx-auto text-muted-foreground" />
                    <p className="mt-4 font-medium">{message}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Follow Women Who AI to see them first.</p>
                    <div className="mt-5 flex justify-center gap-2">
                      {[
                        { href: SOCIALS.instagram, icon: InstagramLogo, label: "Instagram" },
                        { href: SOCIALS.telegram, icon: TelegramLogo, label: "Telegram" },
                        { href: SOCIALS.linkedin, icon: LinkedinLogo, label: "LinkedIn" },
                      ].map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-muted transition-colors hover:bg-pink hover:text-white">
                          <s.icon size={18} />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.06} className="flex">
              <div className="panel-night relative w-full overflow-hidden rounded-2xl p-7 text-white md:p-8">
                <div aria-hidden className="stars absolute inset-0 opacity-70" />
                <div className="relative">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium">Annual flagship</span>
                  <Microphone size={28} className="mt-8 text-brand" />
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">Global Summit</h3>
                  <p className="mt-3 max-w-sm text-white/70">Keynotes, founder panels, live pitches and awards. The whole movement in one room.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="flex">
              <div className="w-full rounded-2xl bg-card p-7 md:p-8">
                <p className="flex items-center gap-2 font-semibold">
                  <GlobeHemisphereEast size={20} className="text-brand" />
                  Regional forums
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {FORUMS.map((f) => (
                    <li key={f} className="rounded-full bg-muted px-4 py-2 text-sm">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
