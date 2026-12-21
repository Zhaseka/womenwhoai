// Events: что бывает у Women Who AI и что сейчас в планах. Объявленных событий на womenwhoai.space нет,
// поэтому сверху честная строка «скоро» со ссылками, где их объявят. Дальше Global Summit крупно,
// региональные форумы списком и форматы отделений. Фильтры убраны: фильтровать пока нечего.
import { ArrowUpRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/ui/reveal";
import { PageIntro, Photo, Row } from "@/components/ui/page-parts";
import { PillLink } from "@/components/ui/pill-link";
import { SOCIALS, join } from "@/lib/site";

const FORUMS = ["Central Asia", "Europe", "MENA", "Southeast Asia", "Africa", "Latin America"];
const FORMATS = ["Access Days", "Workshops", "Buildathons", "Webinars", "Hackathons"];
const SUMMIT = ["Keynotes", "Founder panels", "Live pitches", "Awards"];

function Social({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-lg underline-offset-4 hover:underline">
      {label}
      <ArrowUpRight size={16} className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function Events() {
  return (
    <section id="events" className="px-5 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <PageIntro title="Where the movement meets" lead="One Global Summit a year, regional forums, and local events run by chapters in 40 countries." />

        <div className="mt-20">
          <Row label="Upcoming">
            <p className="text-2xl leading-snug tracking-[-0.02em] md:text-3xl">New events are being announced soon.</p>
            <p className="mt-3 text-muted-foreground">They appear first on our channels.</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              <Social href={SOCIALS.instagram} label="Instagram" />
              <Social href={SOCIALS.telegram} label="Telegram" />
              <Social href={SOCIALS.linkedin} label="LinkedIn" />
            </div>
          </Row>
        </div>

        <Reveal className="mt-10 grid items-end gap-10 border-t border-border pt-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <Photo slug="timeline-cover" alt="Women working as human computers at NASA, 1949" className="aspect-[4/3]" />
          <div>
            <p className="text-[15px] text-muted-foreground">Once a year</p>
            <h2 className="mt-3 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">Global Summit</h2>
            <p className="mt-5 max-w-md text-lg leading-snug text-muted-foreground">The whole movement in one room.</p>
            <ul className="mt-8 border-t border-border">
              {SUMMIT.map((s) => (
                <li key={s} className="border-b border-border py-3 text-xl">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-20">
          <Row label="Regional forums">
            <ul className="grid max-w-3xl gap-x-10 gap-y-3 text-2xl tracking-[-0.02em] sm:grid-cols-2 md:text-3xl">
              {FORUMS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Row>
          <Row label="In your city">
            <p className="max-w-3xl text-xl leading-relaxed md:text-2xl">
              {FORMATS.join(", ")}
              <span className="text-muted-foreground">. Run by local chapters and clubs.</span>
            </p>
          </Row>
        </div>

        <Reveal className="flex flex-col items-start gap-8 border-t border-border pt-14 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">Want an event in your city? Open a chapter.</p>
          <PillLink href={join("chapter")}>Open a chapter</PillLink>
        </Reveal>
      </div>
    </section>
  );
}
