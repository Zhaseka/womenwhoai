// Главная: карточки-входы на страницы сайта. Сетка та же (бенто), но без AI-признаков:
// никаких градиентов, звёзд, иконок в квадратиках и круглых стрелок. В каждой карточке настоящая начинка
// с womenwhoai.space: названия семи программ, семь ценностей, флаги десяти отделений, четыре способа участвовать.
// Референсы: athenaa.xyz (плоские тёмные панели, тонкие рамки, крупный гротеск), curriculaguide.com (живые списки вместо иконок).
import { ArrowUpRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { href } from "@/lib/router";
import type { Page } from "@/lib/router";
import { Reveal } from "@/components/ui/reveal";
import { CHAPTERS } from "@/sections/Hero";

const PROGRAMS = [
  "Mentor Network",
  "Access Days",
  "Women Who AI Academy",
  "Founder Fellowship",
  "Catalyst Grants",
  "Global Challenge",
  "Career Accelerator",
];

const VALUES = ["Access", "Ambition", "Action", "Community", "Responsibility", "Global Thinking", "Pay It Forward"];

const WAYS = ["Open a chapter", "Open a club", "Become a mentor", "Partner with us"];

function Card({
  page,
  title,
  text,
  className,
  children,
  accent,
}: {
  page: Page;
  title: string;
  text: string;
  className?: string;
  children?: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <a
      href={href(page)}
      className={cn(
        "group relative flex h-full w-full flex-col justify-between gap-10 rounded-2xl border p-7 outline-none transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8",
        accent
          ? "border-transparent bg-pink text-white hover:bg-[#cc1574]"
          : "border-border bg-surface hover:border-brand/60",
        className,
      )}
    >
      <div>{children}</div>
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{title}</h3>
          <p className={cn("mt-2 max-w-md leading-relaxed", accent ? "text-white/80" : "text-muted-foreground")}>{text}</p>
        </div>
        <ArrowUpRight
          size={28}
          className={cn(
            "shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none",
            accent ? "text-white" : "text-brand",
          )}
        />
      </div>
    </a>
  );
}

export function Explore() {
  return (
    <section className="px-4 pb-24 md:pb-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <Card page="programs" title="What we do" text="Seven programs for every stage, from a first AI lesson to your own AI company.">
            <ol className="grid gap-x-8 sm:grid-cols-2">
              {PROGRAMS.map((p, k) => (
                <li key={p} className="flex items-baseline gap-3 border-b border-border py-2.5 text-[15px]">
                  <span className="w-5 shrink-0 font-mono text-xs text-brand">{k + 1}</span>
                  <span className="text-foreground/90">{p}</span>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>

        <Reveal delay={0.05} className="md:col-span-2">
          <Card
            page="about"
            title="Who we are"
            text="A global nonprofit creating an ecosystem where a girl can go all the way from her first contact with AI to leading in it."
          >
            <ul className="flex flex-wrap gap-2">
              {VALUES.map((v) => (
                <li key={v} className="rounded-full border border-border px-3 py-1 text-sm text-foreground/80">
                  {v}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <Card page="chapters" title="One global movement" text="Local chapters around the world. Pick a country to meet its leader.">
            <ul className="grid grid-cols-5 gap-2" aria-label={`${CHAPTERS.length} country chapters`}>
              {CHAPTERS.map((c) => (
                <li key={c.code} title={c.name}>
                  <img
                    src={`https://flagcdn.com/w80/${c.code}.png`}
                    alt={c.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md object-cover ring-1 ring-border"
                  />
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <Card page="events" title="Events" text="Global Summit and regional forums: keynotes, founder panels, live pitches and awards.">
            <p className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.05em]">
              Global <span className="text-brand">Summit</span>
            </p>
          </Card>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-2">
          <Card page="join" accent title="Get involved" text="Every woman who succeeds should open the door for someone else.">
            <ul className="grid gap-1.5">
              {WAYS.map((w) => (
                <li key={w} className="border-b border-white/25 pb-1.5 text-[15px] font-medium">
                  {w}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
