// Основательница на главной: настоящее фото с womenwhoai.space/about вместо абстрактной графики.
// Тексты (видение и миссия) дословно со страницы About. Раскладка: фото слева, текст справа, на телефоне столбиком.
import { ArrowUpRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/ui/reveal";
import { href } from "@/lib/router";

export function Founder() {
  return (
    <section className="px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1fr] md:gap-16">
        <Reveal>
          <figure className="overflow-hidden rounded-2xl bg-surface">
            <img
              src="/founder-zere.webp"
              alt="Zere Mushekbayeva, founder of Women Who AI"
              width={1412}
              height={1920}
              loading="lazy"
              className="aspect-square w-full object-cover object-top md:aspect-[4/5]"
            />
          </figure>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-balance md:text-[2.75rem]">
            A world where women have <span className="text-brand">equal power</span> to shape the future of artificial intelligence.
          </p>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            To make AI opportunity accessible to women and girls globally through free education, mentorship, entrepreneurship support,
            funding, community, and leadership opportunities.
          </p>
          <div className="mt-10 flex items-center justify-between gap-6 border-t border-border pt-6">
            <div>
              <p className="font-semibold">Zere Mushekbayeva</p>
              <p className="text-sm text-muted-foreground">Founder, Women Who AI</p>
            </div>
            <a
              href={href("about")}
              className="group inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-brand"
            >
              About us
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
