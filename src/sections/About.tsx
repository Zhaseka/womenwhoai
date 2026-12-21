// About: кто такие Women Who AI, простыми словами. Сверху одна фраза и фото, дальше строки «подпись — текст»:
// проблема, видение, миссия, путь участницы, для кого, ценности и команда.
// Все тексты и имена с womenwhoai.space/about, без карточек, иконок и автопрокрутки.
import { LinkedinLogo } from "@phosphor-icons/react";
import { Reveal } from "@/components/ui/reveal";
import { PageIntro, Photo, Row } from "@/components/ui/page-parts";
import { PillLink } from "@/components/ui/pill-link";
import { CHAPTERS } from "@/lib/chapters";
import { join } from "@/lib/site";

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
  { name: "Global thinking", text: "Local chapters, one worldwide movement." },
  { name: "Pay it forward", text: "Every woman who succeeds opens the door for the next." },
];

const BIG = "max-w-3xl text-2xl leading-snug tracking-[-0.02em] md:text-3xl";

export function About() {
  return (
    <section id="about" className="px-5 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <PageIntro
          title="From a first AI lesson to leading in AI"
          lead="Women Who AI is a global nonprofit. We build the whole path a girl needs, from her first contact with AI to leading in it."
        />

        <Reveal className="mt-16">
          <Photo slug="women-in-tech" alt="Two women working together at a laptop" className="aspect-[16/8]" />
        </Reveal>

        <div className="mt-20">
          <Row label="The problem">
            <p className={BIG}>
              Women remain underrepresented among those building, funding and leading AI. The barriers start early: no exposure, few
              role models, no mentors, no networks, no capital.
            </p>
          </Row>
          <Row label="Vision">
            <p className={BIG}>A world where women have equal power to shape the future of artificial intelligence.</p>
          </Row>
          <Row label="Mission">
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              To make AI opportunity accessible to women and girls globally through free education, mentorship, entrepreneurship
              support, funding, community, and leadership opportunities.
            </p>
          </Row>

          <Row label="The path">
            <ol className="max-w-3xl">
              {JOURNEY.map((s, k) => (
                <li key={s} className="flex items-baseline gap-5 border-b border-border py-3.5 last:border-0">
                  <span className="w-4 shrink-0 text-sm tabular-nums text-muted-foreground">{k + 1}</span>
                  <span className={k === JOURNEY.length - 1 ? "text-xl text-brand md:text-2xl" : "text-xl md:text-2xl"}>{s}</span>
                </li>
              ))}
            </ol>
          </Row>

          <Row label="Who it's for">
            <p className="max-w-3xl text-xl leading-relaxed md:text-2xl">
              {SERVE.join(", ")}
              <span className="text-muted-foreground">.</span>
            </p>
          </Row>

          <Row label="What we stand for">
            <dl className="grid max-w-4xl gap-x-12 gap-y-7 sm:grid-cols-2">
              {VALUES.map((v) => (
                <div key={v.name}>
                  <dt className="text-xl font-medium tracking-[-0.02em]">{v.name}</dt>
                  <dd className="mt-1 text-muted-foreground">{v.text}</dd>
                </div>
              ))}
            </dl>
          </Row>

          <Row label="The team">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                Zere Mushekbayeva<span className="text-muted-foreground">, founder</span>
              </p>
              <a
                href="https://www.linkedin.com/in/zere-mushekbayeva-b08299275"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[15px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                <LinkedinLogo size={18} weight="fill" /> LinkedIn
              </a>
            </div>
            <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTERS.map((c) => (
                <li key={c.code} className="flex items-center gap-3">
                  <img src={`https://flagcdn.com/w40/${c.code}.png`} alt="" loading="lazy" className="size-5 rounded-full object-cover" />
                  <span>
                    {c.leader} <span className="text-muted-foreground">· {c.name}</span>
                  </span>
                </li>
              ))}
              {[
                ["Amir", "Clubs"],
                ["Alikhan", "Media"],
              ].map(([n, r]) => (
                <li key={n} className="flex items-center gap-3">
                  <span className="size-5 shrink-0" />
                  <span>
                    {n} <span className="text-muted-foreground">· {r}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Row>
        </div>

        <Reveal className="flex flex-col items-start gap-8 border-t border-border pt-14 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
            Every woman who succeeds opens the door for the next.
          </p>
          <PillLink href={join("chapter")}>Get involved</PillLink>
        </Reveal>
      </div>
    </section>
  );
}
