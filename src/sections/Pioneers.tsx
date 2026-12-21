// Изогнутая галерея женщин, перенесена с bluehour.vip (их блок «There are people born to create.»).
// Как у них: колонки-фото едут по внутренней стенке цилиндра (CSS keyframes translateZ/rotateY), каждое фото
// разрезано на 16 полосок, чтобы изгиб был плавным, по краям маска гасит фото, фото в колонке меняется,
// когда колонка уходит за край. Параметры те же: speed 4, tileHeight 30, axis 47, 4:5, gap 10, curve 50.
// Фото кладутся в public/women/<slug>.jpg, пока их нет, в полосках виден тёмный блок с именем.
import { useEffect, useId, useRef, useState } from "react";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { href } from "@/lib/router";
import { PillLink } from "@/components/ui/pill-link";

// Разные области вперемешку: математика, космос, AI, медицина, компании
export const WOMEN = [
  { slug: "ada-lovelace", name: "Ada Lovelace", note: "Mathematics · first program" },
  { slug: "sally-ride", name: "Sally Ride", note: "Astronaut" },
  { slug: "fei-fei-li", name: "Fei-Fei Li", note: "AI · ImageNet, World Labs" },
  { slug: "marie-curie", name: "Marie Curie", note: "Physics · two Nobel Prizes" },
  { slug: "mae-jemison", name: "Mae Jemison", note: "Astronaut · physician" },
  { slug: "grace-hopper", name: "Grace Hopper", note: "Computing · first compiler" },
  { slug: "joy-buolamwini", name: "Joy Buolamwini", note: "AI · Algorithmic Justice League" },
  { slug: "katherine-johnson", name: "Katherine Johnson", note: "NASA mathematician" },
  { slug: "lisa-su", name: "Lisa Su", note: "Chips · CEO of AMD" },
  { slug: "valentina-tereshkova", name: "Valentina Tereshkova", note: "First woman in space" },
  { slug: "daphne-koller", name: "Daphne Koller", note: "AI · founded Coursera, insitro" },
  { slug: "rosalind-franklin", name: "Rosalind Franklin", note: "Chemistry · DNA structure" },
  { slug: "margaret-hamilton", name: "Margaret Hamilton", note: "Software · Apollo 11" },
  { slug: "timnit-gebru", name: "Timnit Gebru", note: "AI · founded DAIR" },
  { slug: "christina-koch", name: "Christina Koch", note: "Astronaut · 328 days in orbit" },
  { slug: "tu-youyou", name: "Tu Youyou", note: "Medicine · Nobel Prize" },
  { slug: "hedy-lamarr", name: "Hedy Lamarr", note: "Inventor · frequency hopping" },
  { slug: "jennifer-doudna", name: "Jennifer Doudna", note: "Biology · CRISPR" },
  { slug: "peggy-whitson", name: "Peggy Whitson", note: "Astronaut · ISS commander" },
  { slug: "radia-perlman", name: "Radia Perlman", note: "Networking · the Internet" },
  { slug: "frances-arnold", name: "Frances Arnold", note: "Chemistry · Nobel Prize" },
  { slug: "emmanuelle-charpentier", name: "Emmanuelle Charpentier", note: "Biology · CRISPR" },
];
type Woman = (typeof WOMEN)[number];

const TILES = 16;
const OD = 1.6;
const MAX_W = 55;
const K = (t: number) => (OD - 1 + Math.cos(t)) / (2 * OD * Math.sin(t));

function layout(w: number, h: number, tileH: number, ar: number, gap: number, curve: number) {
  const s = Math.min((tileH / 100) * h, ((MAX_W / 100) * w) / ar);
  const l = w * K(curve);
  if (!(s > 0) || !(l > 0)) return { columns: 2, sweep: 0, unit: 0, limit: 0 };
  const deg = (r: number) => (r * 180) / Math.PI;
  const unit = deg(s / l);
  const step = (ar + gap / 100) * unit;
  const half = deg(curve) + (ar * unit) / 2;
  const columns = Math.min(60, Math.max(2, Math.ceil((2 * half) / step)));
  const r4 = (m: number) => +m.toFixed(4);
  const sweep = r4((columns * step) / 2);
  return { columns, sweep, unit: r4(unit), limit: r4(Math.min(sweep, half)) };
}

type GalleryProps = {
  items: Woman[];
  speed?: number;
  tileHeight?: number;
  aspectRatio?: number;
  gap?: number;
  axis?: number;
  curve?: number;
  fade?: number;
  className?: string;
  children?: React.ReactNode;
};

function Face({ w }: { w: Woman }) {
  return (
    <div className="relative h-full w-full">
      <PhotoSlot slug={w.slug} label={w.name} gray={false} className="h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-[6%] pt-[30%] text-white">
        <p className="text-[clamp(11px,1.1vw,16px)] font-semibold leading-tight">{w.name}</p>
        <p className="text-[clamp(9px,0.8vw,12px)] text-white/65">{w.note}</p>
      </div>
    </div>
  );
}

function CurvedGallery({
  items,
  speed = 4,
  tileHeight = 26,
  aspectRatio = 16 / 9,
  gap = 6,
  axis = 56,
  curve = 80,
  fade = 12,
  className = "",
  children,
}: GalleryProps) {
  const root = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const kf = `wg-o-${uid}`;
  const cls = `wg-t-${uid}`;
  const rad = (Math.min(85, Math.max(5, curve)) * Math.PI) / 180;
  const [lay, setLay] = useState<ReturnType<typeof layout> | null>(null);
  const [swap, setSwap] = useState<Record<number, number>>({});

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      const next = layout(width, height, tileHeight, aspectRatio, gap, rad);
      setLay((p) => (p && p.columns === next.columns && p.sweep === next.sweep && p.unit === next.unit ? p : next));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tileHeight, aspectRatio, gap, rad]);

  const { columns, sweep, unit, limit } = lay ?? layout(1200, 560, tileHeight, aspectRatio, gap, rad);
  const size = (m: number) => `calc(${+m.toFixed(4)} * min(${tileHeight}cqh, ${+(MAX_W / aspectRatio).toFixed(4)}cqw))`;
  const radius = 100 * K(rad);
  const R = `${+radius.toFixed(3)}cqw`;
  const tf = (a: number) => `translateZ(${R}) rotateY(${+a.toFixed(4)}deg) translateZ(-${R})`;
  const z = +(((sweep - limit) / (2 * sweep || 1)) * 100).toFixed(4);
  const css = `@keyframes ${kf}{from{transform:${tf(-sweep)}}to{transform:${tf(sweep)}}0%,${z}%,${100 - z}%,100%{visibility:hidden}${z + 0.001}%,${100 - z - 0.001}%{visibility:visible}}@media(prefers-reduced-motion:reduce){.${cls}{animation-play-state:paused}}`;
  const tileW = aspectRatio / TILES;
  const loop = columns * speed;
  const cols = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tick = () => {
      setSwap((prev) => {
        let next = prev;
        cols.current.slice(0, columns).forEach((c, i) => {
          const t = c?.getAnimations()[0]?.currentTime;
          if (t == null) return;
          const q = Number(t) / 1000 + i * speed;
          const idx = Math.floor(q / loop) * columns + (columns - 1 - i);
          if (next[i] !== idx) {
            if (next === prev) next = { ...prev };
            next[i] = idx;
          }
        });
        return next;
      });
    };
    tick();
    const id = window.setInterval(tick, 150);
    return () => window.clearInterval(id);
  }, [columns, loop, speed]);

  const mask = `linear-gradient(90deg,transparent,#000 ${fade}%,#000 ${100 - fade}%,transparent)`;

  return (
    <div ref={root} className={`relative overflow-hidden ${className}`} style={{ containerType: "size" }}>
      <style>{css}</style>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: lay ? 1 : 0,
          perspective: `${+(radius * OD).toFixed(3)}cqw`,
          perspectiveOrigin: `50% ${axis}%`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {Array.from({ length: columns }, (_, i) => {
          const w = items[(swap[i] ?? columns - 1 - i) % Math.max(items.length, 1)];
          return (
            <div
              key={i}
              ref={(el) => {
                cols.current[i] = el;
              }}
              className={`${cls} absolute`}
              style={{
                left: `calc(50% - ${size(aspectRatio / 2)})`,
                top: `calc(${axis}% - ${size(0.5)})`,
                width: size(aspectRatio),
                height: size(1),
                transformStyle: "preserve-3d",
                animation: `${kf} ${loop}s linear ${-i * speed}s infinite`,
              }}
            >
              {Array.from({ length: TILES }, (_, b) => (
                <div
                  key={b}
                  className={`absolute top-0 overflow-hidden bg-[#18181b] ${b === 0 ? "rounded-l-lg" : ""} ${b === TILES - 1 ? "rounded-r-lg" : ""}`}
                  style={{
                    left: size((aspectRatio - tileW) / 2),
                    width: b === TILES - 1 ? size(tileW) : `calc(${size(tileW)} + 1px)`,
                    height: size(1),
                    transform: tf((aspectRatio / 2 - (b + 0.5) * tileW) * unit),
                  }}
                >
                  {w ? (
                    <div className="absolute top-0" style={{ left: size(-b * tileW), width: size(aspectRatio), height: size(1) }}>
                      <Face w={w} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {children}
    </div>
  );
}

export function Pioneers() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const content = (
    <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 py-8 text-center">
      <p className="max-w-3xl text-balance text-lg leading-snug text-muted-foreground md:text-2xl">
        Mathematicians, astronauts, Nobel laureates, chip makers and AI founders. Each of them was told this wasn't a place for women.
      </p>
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-balance text-[9vw] font-semibold leading-[0.95] tracking-[-0.045em] md:text-[5.5vw]">There are women born to build.</h2>
        <PillLink href={href("join")}>Join us</PillLink>
      </div>
    </div>
  );

  const box = "h-[75svh] min-h-[520px] w-full";
  return (
    <section ref={ref} aria-label="Women who changed science and technology" >
      {on ? (
        <CurvedGallery items={WOMEN} tileHeight={30} axis={47} aspectRatio={4 / 5} gap={10} curve={50} className={box}>
          {content}
        </CurvedGallery>
      ) : (
        <div className={box}>{content}</div>
      )}
    </section>
  );
}
