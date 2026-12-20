// Главная короткая: вместо длинной ленты здесь карточки, которые ведут на отдельные страницы.
import { ArrowRight, CalendarBlank, GlobeHemisphereWest, HandHeart, RocketLaunch, UsersThree } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { href } from "@/lib/router";
import type { Page } from "@/lib/router";
import { Reveal } from "@/components/ui/reveal";

type Card = { page: Page; icon: Icon; title: string; text: string; span: string; tone: string; dark?: boolean };

const CARDS: Card[] = [
  {
    page: "programs",
    icon: RocketLaunch,
    title: "What we do",
    text: "Seven programs for every stage, from a first AI lesson to your own AI company.",
    span: "md:col-span-4",
    tone: "panel-pastel",
  },
  {
    page: "about",
    icon: UsersThree,
    title: "Who we are",
    text: "A global nonprofit creating an ecosystem where a girl can go all the way from her first contact with AI to leading in it.",
    span: "md:col-span-2",
    tone: "bg-muted",
  },
  {
    page: "chapters",
    icon: GlobeHemisphereWest,
    title: "One global movement",
    text: "Local chapters around the world. Pick a country to meet its leader.",
    span: "md:col-span-2",
    tone: "panel-night text-white",
    dark: true,
  },
  {
    page: "events",
    icon: CalendarBlank,
    title: "Events",
    text: "Global Summit and regional forums: keynotes, founder panels, live pitches and awards.",
    span: "md:col-span-2",
    tone: "bg-muted",
  },
  {
    page: "join",
    icon: HandHeart,
    title: "Get involved",
    text: "Every woman who succeeds should open the door for someone else.",
    span: "md:col-span-2",
    tone: "panel-pink",
  },
];

export function Explore() {
  return (
    <section className="px-4 pb-24 md:pb-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 md:grid-cols-6">
        {CARDS.map((c, k) => (
          <Reveal key={c.page} delay={k * 0.05} className={cn("flex", c.span)}>
            <a
              href={href(c.page)}
              className={cn(
                "group relative flex min-h-[240px] w-full cursor-pointer flex-col justify-between gap-10 rounded-[28px] p-7 outline-none transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:scale-[1.03] hover:shadow-[0_24px_60px_-12px_rgb(226_24_128/.35)] focus-visible:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring active:scale-[1.01] motion-reduce:transition-none motion-reduce:hover:scale-100 md:p-8",
                c.tone,
              )}
            >
              {c.dark && <span aria-hidden="true" className="stars pointer-events-none absolute inset-0 rounded-[28px] opacity-70" />}
              <span className="relative flex items-center justify-between">
                <span className={cn("grid h-11 w-11 place-items-center rounded-xl", c.dark ? "bg-white/10" : "bg-card")}>
                  <c.icon size={22} className="text-brand" />
                </span>
                <span
                  className={cn(
                    "grid h-10 w-10 place-items-center rounded-full transition-transform duration-300 group-hover:-rotate-45 group-hover:scale-125 motion-reduce:transition-none",
                    c.dark ? "bg-white text-[#111113]" : "bg-pink text-white",
                  )}
                >
                  <ArrowRight size={18} weight="bold" />
                </span>
              </span>
              <span className="relative">
                <span className="block text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{c.title}</span>
                <span className={cn("mt-2 block max-w-md", c.dark ? "text-white/65" : "text-foreground/70")}>{c.text}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
