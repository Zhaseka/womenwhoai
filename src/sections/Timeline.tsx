// История женщин: от отсутствия прав до AI-основательниц, перенесена с bluehour.vip (их «A History of the Internet»).
// Как у них: секция прилипает к экрану, и прокрутка двигает ленту вбок (GSAP ScrollTrigger). Слева большое фото,
// дальше линия; события чередуются сверху и снизу линии, у каждого ножка, точка, год, текст и фото.
// Линия заливается цветом по мере прокрутки, ножки и точки вырастают, а текст поднимается построчно (SplitText).
// Цвет у них синий, у нас малиновый. Фото кладутся в public/women/<slug>.jpg (PHOTOS.md).
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "framer-motion";
import { PhotoSlot } from "@/components/ui/photo-slot";

gsap.registerPlugin(ScrollTrigger, SplitText);

// pos: какая часть фото видна в миниатюре (по умолчанию верх, чтобы на портретах были лица)
type Item = { id: string; year: string; month?: string; content: string; slug?: string; label?: string; pos?: string; highlight?: boolean };

// Сюжет: сначала у женщин нет прав, потом они их получают, потом строят технологии, сегодня основывают AI-компании.
const ITEMS: Item[] = [
  { id: "y1843", year: "1843", content: "Ada Lovelace writes the first computer program. No woman on Earth can vote.", slug: "ada-lovelace", label: "Ada Lovelace" },
  { id: "y1893", year: "1893", month: "September", content: "New Zealand becomes the first country where women can vote.", slug: "kate-sheppard", label: "Kate Sheppard" },
  { id: "y1913", year: "1913", month: "March", content: "Thousands of women march on Washington for the right to vote.", slug: "suffrage-1913", label: "Suffrage procession, 1913" },
  { id: "y1946", year: "1946", month: "February", content: "Six women program ENIAC, the first electronic computer. Nobody credits them for forty years.", slug: "eniac-1946", label: "Women programming ENIAC" },
  { id: "y1963", year: "1963", month: "June", content: "Valentina Tereshkova becomes the first woman in space.", slug: "valentina-tereshkova", label: "Valentina Tereshkova" },
  { id: "y1969", year: "1969", month: "July", content: "Margaret Hamilton's code lands Apollo 11 on the Moon.", slug: "apollo-code", label: "Margaret Hamilton with the Apollo code", pos: "50% 8%" },
  { id: "y1974", year: "1974", month: "October", content: "In the US, a woman can finally get a credit card without a man's signature.", slug: "rights-1970", label: "Women's liberation march, 1970" },
  { id: "y2009", year: "2009", month: "June", content: "Fei-Fei Li releases ImageNet. Computers learn to see, and modern AI takes off.", slug: "fei-fei-li", label: "Fei-Fei Li" },
  { id: "y2020", year: "2020", month: "October", content: "Jennifer Doudna and Emmanuelle Charpentier win the Nobel Prize for CRISPR.", slug: "jennifer-doudna", label: "Jennifer Doudna" },
  { id: "y2025", year: "2025", month: "February", content: "Mira Murati, who led the launch of ChatGPT, starts her own AI lab.", slug: "mira-murati", label: "Mira Murati" },
  { id: "today", year: "Today", content: "We went from not having a vote to founding AI startups. Women Who AI helps the next thousand start.", slug: "women-in-tech", label: "Women in tech", highlight: true },
];

// Размеры дорожки в vw, как у bluehour: десктоп и телефон (< 600px).
const DESK = { pad: 5, image: 30, gap: 5, titleCol: 39, step: 45, topW: 30, bottomW: 30 };
const MOB = { pad: 7, image: 85, gap: 5, titleCol: 75, step: 110, topW: 70, bottomW: 70 };
const SCROLL_PER_VW = 0.286;
function track(t: typeof DESK, top: number, bottom: number) {
  const bottomStart = t.titleCol + t.step / 2;
  const line = Math.max(t.titleCol + top * t.step - (t.step - t.topW), bottomStart + bottom * t.step - (t.step - t.bottomW)) + 20;
  return { line, track: t.pad * 2 + t.image + t.gap + line, bottomStart };
}

const ACTIVE = "#E21880";
const DURATION = 1.4;

function Thumb({ it }: { it: Item }) {
  if (!it.slug) return null;
  return (
    <div className={`ji-img-${it.id} h-[6vw] w-[9vw] overflow-hidden rounded-[.4vw] max-[600px]:h-[30vw] max-[600px]:w-[46vw] max-[600px]:rounded-[2vw]`}>
      <PhotoSlot slug={it.slug} label={it.label ?? it.year} position={it.pos ?? "50% 18%"} className="h-full w-full" />
    </div>
  );
}

export function Timeline() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [fonts, setFonts] = useState(false);

  useEffect(() => {
    let on = true;
    document.fonts.ready.then(() => on && setFonts(true));
    return () => {
      on = false;
    };
  }, []);

  const top = ITEMS.filter((_, i) => i % 2 === 0);
  const bottom = ITEMS.filter((_, i) => i % 2 === 1);
  const d = track(DESK, top.length, bottom.length);
  const m = track(MOB, top.length, bottom.length);
  const vars = {
    "--tl-h": `calc(${(d.track - 100) * SCROLL_PER_VW}vw + 100vh)`,
    "--tl-h-m": `calc(${(m.track - 100) * SCROLL_PER_VW}vw + 100vh)`,
    "--tl-track": `${d.track}vw`,
    "--tl-track-m": `${m.track}vw`,
    "--tl-bottom": `${d.bottomStart - 7}vw`,
    "--tl-bottom-m": `${m.bottomStart - 7}vw`,
  } as React.CSSProperties;
  const fill = { backgroundColor: ACTIVE };
  const muted = { color: "var(--color-muted-foreground)" };
  const hl = {
    backgroundColor: `color-mix(in srgb, ${ACTIVE} 22%, transparent)`,
    boxShadow: `0 0 0 1px ${ACTIVE}, 0 0 2.5vw color-mix(in srgb, ${ACTIVE} 45%, transparent)`,
  };
  const textStyle = (it: Item) => (it.highlight ? undefined : muted);
  const ping = (it: Item) => (it.highlight ? <span className="absolute inset-0 animate-ping rounded-full" style={fill} /> : null);

  useLayoutEffect(() => {
    const N = root.current;
    const U = strip.current;
    if (!N || !U || !fonts) return;
    const ctx = gsap.context(() => {
      const small = window.innerWidth < 600;
      const pan = gsap.to(U, {
        x: () => -(U.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: { trigger: N, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      });

      const line = N.querySelector<HTMLElement>(".journey-line");
      const wrap = line?.parentElement;
      if (reduce) gsap.set(".journey-line", { width: "98%" });
      else if (line && wrap) {
        const k = small ? 0.85 : 0.75;
        const grow = (p: number, s: number, e: number) => {
          const te = N.offsetHeight - window.innerHeight;
          const ke = e - s - te;
          const se = p * (e - s);
          const a = gsap.utils.clamp(0, 1, se / Math.max(ke, 1));
          const b = gsap.utils.clamp(0, 1, (se - ke) / Math.max(te, 1));
          const ye = U.scrollWidth - window.innerWidth;
          const lt = wrap.getBoundingClientRect().left - U.getBoundingClientRect().left;
          const w = a * (window.innerWidth * k + ye * b - lt);
          gsap.set(line, { width: gsap.utils.clamp(0, wrap.clientWidth * 0.98, w) });
        };
        ScrollTrigger.create({
          trigger: N,
          start: "top bottom",
          end: "bottom bottom",
          onUpdate: (t) => grow(t.progress, t.start, t.end),
          onRefresh: (t) => grow(t.progress, t.start, t.end),
        });
      }

      if (reduce) {
        ITEMS.forEach((it) => {
          gsap.set(`.jl-${it.id}`, { scaleY: 1 });
          gsap.set(`.jd-${it.id}`, { scale: 1 });
          gsap.set(`.ji-img-${it.id}`, { opacity: 1 });
        });
        return;
      }
      ITEMS.forEach((it) => {
        gsap.set(`.jl-${it.id}`, { scaleY: 0 });
        gsap.set(`.jd-${it.id}`, { scale: 0 });
        gsap.set(`.ji-img-${it.id}`, { opacity: 0 });
      });
      const titles: Record<string, SplitText> = {};
      const texts: Record<string, SplitText> = {};
      ITEMS.forEach((it) => {
        titles[it.id] = new SplitText(`.title-${it.id}`, { type: "chars, words, lines", mask: "lines" });
        texts[it.id] = new SplitText(`.description-${it.id}`, { type: "chars, words, lines", mask: "lines" });
      });
      const isTop = new Set(top.map((t) => t.id));
      ITEMS.forEach((it) => {
        const el = N.querySelector(`.ji-${it.id}`);
        if (!el) return;
        gsap.set(`.jl-${it.id}`, { transformOrigin: isTop.has(it.id) ? "bottom" : "top" });
        gsap
          .timeline({ scrollTrigger: { trigger: el, containerAnimation: pan, start: "left 90%", end: "left 55%", scrub: true } })
          .to(`.jl-${it.id}`, { scaleY: 1, duration: DURATION * 0.4 })
          .to(`.jd-${it.id}`, { scale: 1, duration: DURATION * 0.4 }, "<")
          .fromTo(titles[it.id].lines, { y: 100 }, { y: 0, delay: -0.8 * DURATION, duration: DURATION, stagger: 0.02, ease: "power2.out" })
          .fromTo(texts[it.id].lines, { y: 100 }, { y: 0, duration: DURATION, stagger: 0.02, ease: "power2.out" }, "<")
          .to(`.ji-img-${it.id}`, { opacity: 1, duration: DURATION, ease: "power2.out" }, "<");
      });
    }, N);
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fonts, reduce]);

  return (
    <section
      ref={root}
      id="journey"
      aria-label="A history of women in technology"
      className="relative h-[var(--tl-h)] w-full max-[600px]:h-[var(--tl-h-m)]"
      style={vars}
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <div
          ref={strip}
          className="flex h-[40vw] w-[var(--tl-track)] shrink-0 items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[var(--tl-track-m)] max-[600px]:px-[7vw]"
        >
          <div className="h-full w-[30vw] shrink-0 overflow-hidden rounded-[1vw] max-[600px]:h-[65vw] max-[600px]:w-[85vw] max-[600px]:rounded-[5vw]">
            <PhotoSlot slug="timeline-cover" label="Women in technology" className="h-full w-full" />
          </div>
          <div className="relative h-full min-w-0 flex-1">
            <div className="absolute left-0 top-[49%] flex h-fit w-full items-center">
              <div className="size-[.8vw] shrink-0 rounded-full max-[600px]:size-[2vw]" style={fill} />
              <div className="journey-line h-px w-0 rounded-full" style={fill} />
              <div className="size-[.8vw] shrink-0 rounded-full max-[600px]:size-[2vw]" style={fill} />
            </div>

            <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[39vw] shrink-0 pt-[2vw] max-[600px]:h-fit max-[600px]:w-[75vw] max-[600px]:self-start max-[600px]:pt-[5vw]">
                <h2 className="w-[65%] text-[3vw] font-semibold leading-[0.95] tracking-[-0.02em] max-[600px]:text-[8.5vw]">
                  From no vote to AI founders
                </h2>
              </div>
              <div className="flex h-full gap-x-[15vw] max-[600px]:gap-x-[40vw]">
                {top.map((it) => (
                  <div
                    key={it.id}
                    className={`ji-${it.id} relative h-full w-[30vw] shrink-0 px-[3vw] max-[600px]:flex max-[600px]:w-[70vw] max-[600px]:flex-col max-[600px]:px-[7vw]`}
                  >
                    <div className="absolute inset-y-0 left-0 h-full w-full">
                      <div className={`jd-${it.id} relative aspect-square size-[1vw] -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw]`} style={fill}>
                        {ping(it)}
                      </div>
                      <div className={`jl-${it.id} h-[94%] w-px rounded-full`} style={fill} />
                    </div>
                    <div
                      className={
                        it.highlight
                          ? "-mx-[1.2vw] mt-[-2vw] w-[29vw] space-y-[0.8vw] rounded-[1vw] px-[1.2vw] py-[1vw] max-[600px]:-mx-[3vw] max-[600px]:mt-[-5vw] max-[600px]:w-auto max-[600px]:space-y-[3vw] max-[600px]:rounded-[3vw] max-[600px]:p-[3vw]"
                          : "mt-[-1vw] space-y-[1vw] max-[600px]:mt-[-2vw] max-[600px]:space-y-[3vw]"
                      }
                      style={it.highlight ? hl : undefined}
                    >
                      <h4 className={`title-${it.id} whitespace-nowrap text-[2.5vw] leading-[1.15] max-[600px]:text-[6.4vw]`}>
                        {it.year} {it.month}
                      </h4>
                      <p className={`description-${it.id} ${it.highlight ? "w-full" : "w-[90%]"} text-[1.5vw] leading-[1.3] max-[600px]:w-[90%] max-[600px]:text-[4.8vw]`} style={textStyle(it)}>
                        {it.content}
                      </p>
                      <Thumb it={it} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[var(--tl-bottom)] shrink-0 pt-[2vw] max-[600px]:w-[var(--tl-bottom-m)] max-[600px]:pt-[5vw]">
                <p className="text-[1.65vw] leading-none max-[600px]:text-[4.2vw]" style={muted}>
                  1843 to today
                </p>
              </div>
              <div className="ml-[7vw] flex h-full gap-x-[15vw] max-[600px]:ml-[7vw] max-[600px]:gap-x-[40vw]">
                {bottom.map((it) => (
                  <div key={it.id} className={`ji-${it.id} relative h-full w-[30vw] shrink-0 px-[3vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]`}>
                    <div className="absolute bottom-[-1%] left-0 h-full w-full">
                      <div className={`jl-${it.id} h-[94%] w-px rounded-full max-[600px]:h-full`} style={fill} />
                      <div className={`jd-${it.id} relative aspect-square size-[1vw] -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw]`} style={fill}>
                        {ping(it)}
                      </div>
                    </div>
                    <div className="flex h-full w-full flex-col justify-end">
                      <div className="space-y-[1vw] max-[600px]:space-y-[3vw]">
                        <Thumb it={it} />
                        <h4 className={`title-${it.id} whitespace-nowrap text-[2.5vw] leading-[1.15] max-[600px]:text-[6.4vw]`}>
                          {it.year} {it.month}
                        </h4>
                        <p className={`description-${it.id} w-[90%] text-[1.5vw] leading-[1.3] max-[600px]:text-[4.8vw]`} style={textStyle(it)}>
                          {it.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
