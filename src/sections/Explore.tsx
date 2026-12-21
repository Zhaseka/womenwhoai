// Главная v4: разделы сайта списком, как оглавление (референс athena: номера, тонкие линии, крупный гротеск).
// Без карточек, градиентов и иконок в квадратиках. Строка подсвечивается малиновым при наведении.
import { ArrowUpRight } from "@phosphor-icons/react";
import { href } from "@/lib/router";
import type { Page } from "@/lib/router";
import { Reveal } from "@/components/ui/reveal";

const ROWS: { page: Page; title: string; text: string }[] = [
  { page: "programs", title: "What we do", text: "Seven programs for every stage, from a first AI lesson to your own AI company." },
  {
    page: "about",
    title: "Who we are",
    text: "A global nonprofit creating an ecosystem where a girl can go all the way from her first contact with AI to leading in it.",
  },
  { page: "chapters", title: "One global movement", text: "Local chapters around the world. Pick a country to meet its leader." },
  { page: "events", title: "Events", text: "Global Summit and regional forums: keynotes, founder panels, live pitches and awards." },
  { page: "join", title: "Get involved", text: "Every woman who succeeds should open the door for someone else." },
];

export function Explore() {
  return (
    <section className="px-5 pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
          Everything we do, <span className="text-brand">in one place.</span>
        </h2>
        <ol className="mt-10 border-t border-border md:mt-14">
          {ROWS.map((r, k) => (
            <Reveal key={r.page} delay={k * 0.04}>
              <li className="border-b border-border">
                <a
                  href={href(r.page)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-3 py-7 outline-none focus-visible:bg-accent md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:items-center md:gap-x-8 md:py-9"
                >
                  <span className="pt-1 font-mono text-sm text-muted-foreground transition-colors group-hover:text-brand md:pt-0">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span className="text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-brand md:text-4xl">
                    {r.title}
                  </span>
                  <span className="col-start-2 mt-2 max-w-md text-muted-foreground md:col-start-auto md:mt-0">{r.text}</span>
                  <ArrowUpRight
                    size={26}
                    className="col-start-3 row-start-1 mt-1 text-muted-foreground transition-[transform,color] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand motion-reduce:transition-none md:col-start-auto md:row-start-auto md:mt-0"
                  />
                </a>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
