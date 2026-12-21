// Общие куски внутренних страниц (About, Programs, Events): крупный заголовок страницы с одной фразой
// и строка «подпись слева, текст справа». Никаких карточек и иконок: текст, воздух и тонкие линии.
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function PageIntro({ title, lead, children }: { title: React.ReactNode; lead: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <h1 className="max-w-4xl text-balance text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">{title}</h1>
      <p className="mt-8 max-w-2xl text-balance text-xl leading-snug text-muted-foreground md:text-2xl">{lead}</p>
      {children}
    </Reveal>
  );
}

export function Row({ label, children, className }: { label: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <Reveal>
      <div className={cn("grid gap-3 border-t border-border py-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-12 md:py-14", className)}>
        <h2 className="text-[15px] text-muted-foreground">{label}</h2>
        <div>{children}</div>
      </div>
    </Reveal>
  );
}

export function Photo({ slug, alt, className }: { slug: string; alt: string; className?: string }) {
  return <img src={`/women/${slug}.jpg`} alt={alt} loading="lazy" className={cn("w-full rounded-2xl object-cover grayscale", className)} />;
}
