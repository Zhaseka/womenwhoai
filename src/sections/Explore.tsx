// Главная теперь короткая: первый экран, цитата и эти плитки, каждая ведёт на свою страницу.
// Пять плиток разного размера и фона: Programs крупно и малиновым, Chapters ночным небом, остальные тише.
import { ArrowUpRight, CalendarBlank, GlobeHemisphereEast, HandHeart, RocketLaunch, UsersThree } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type Item = { href: string; icon: Icon; title: string; text: string; tone: string; span: string; dark?: boolean };

const ITEMS: Item[] = [
  { href: "/programs", icon: RocketLaunch, title: "Programs", text: "Seven programs, from a first AI lesson to your own AI company.", tone: "panel-magenta text-white", span: "md:col-span-4 md:min-h-[300px]", dark: true },
  { href: "/about", icon: UsersThree, title: "About", text: "Our mission, values and the team.", tone: "bg-card ring-1 ring-white/8", span: "md:col-span-2" },
  { href: "/chapters", icon: GlobeHemisphereEast, title: "Chapters", text: "Ten countries and growing.", tone: "panel-night ring-1 ring-white/10", span: "md:col-span-2" },
  { href: "/events", icon: CalendarBlank, title: "Events", text: "Access Days, forums and the Global Summit.", tone: "bg-card ring-1 ring-white/8", span: "md:col-span-2" },
  { href: "/get-involved", icon: HandHeart, title: "Get involved", text: "Mentor, open a club or partner with us.", tone: "panel-rose ring-1 ring-brand/25", span: "md:col-span-2" },
];

export function Explore() {
  return (
    <section className="px-4 pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
            Start <span className="text-brand">here</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
          {ITEMS.map((it, k) => (
            <Reveal key={it.href} delay={(k % 3) * 0.06} className={cn("flex", it.span)}>
              <a
                href={it.href}
                className={cn(
                  "group relative flex w-full flex-col justify-between gap-10 overflow-hidden rounded-[28px] p-7 outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] md:p-8",
                  it.tone,
                )}
              >
                {it.href === "/chapters" && <span aria-hidden className="stars absolute inset-0 opacity-60" />}
                <div className="relative flex items-center justify-between">
                  <span className={cn("grid h-11 w-11 place-items-center rounded-xl", it.dark ? "bg-white/15" : "bg-brand/15")}>
                    <it.icon size={22} className={it.dark ? "text-white" : "text-brand"} />
                  </span>
                  <ArrowUpRight size={22} weight="bold" className="opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </div>
                <div className="relative">
                  <h3 className={cn("font-semibold tracking-[-0.03em]", it.dark ? "text-4xl md:text-5xl" : "text-2xl")}>{it.title}</h3>
                  <p className={cn("mt-2 max-w-sm", it.dark ? "text-white/85" : "text-muted-foreground")}>{it.text}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
