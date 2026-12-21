// Лента женщин-пионерок, повторяет приём bluehour.vip: фото-карточки едут бесконечной лентой
// по вогнутой дуге. Карточки у краёв поворачиваются к центру и становятся крупнее, будто мы стоим внутри цилиндра.
// Под курсором лента замедляется. Фото кладутся в public/women/<slug>.jpg (см. PhotoSlot).
// При prefers-reduced-motion лента стоит, карточки идут обычной прокручиваемой полосой.
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { PhotoSlot } from "@/components/ui/photo-slot";

export const WOMEN = [
  { slug: "ada-lovelace", name: "Ada Lovelace", note: "First algorithm" },
  { slug: "marie-curie", name: "Marie Curie", note: "Two Nobel Prizes" },
  { slug: "hedy-lamarr", name: "Hedy Lamarr", note: "Frequency hopping" },
  { slug: "grace-hopper", name: "Grace Hopper", note: "First compiler" },
  { slug: "katherine-johnson", name: "Katherine Johnson", note: "NASA trajectories" },
  { slug: "valentina-tereshkova", name: "Valentina Tereshkova", note: "First woman in space" },
  { slug: "margaret-hamilton", name: "Margaret Hamilton", note: "Apollo software" },
  { slug: "sally-ride", name: "Sally Ride", note: "Astronaut" },
  { slug: "mae-jemison", name: "Mae Jemison", note: "Astronaut" },
  { slug: "maryam-mirzakhani", name: "Maryam Mirzakhani", note: "Fields Medal" },
  { slug: "jennifer-doudna", name: "Jennifer Doudna", note: "CRISPR" },
  { slug: "fei-fei-li", name: "Fei-Fei Li", note: "ImageNet" },
  { slug: "daphne-koller", name: "Daphne Koller", note: "Coursera" },
  { slug: "joy-buolamwini", name: "Joy Buolamwini", note: "Algorithmic Justice League" },
];

const CARD_W = 300;
const GAP = 36;

function Card({ w }: { w: (typeof WOMEN)[number] }) {
  return (
    <figure className="group/card relative h-[360px] w-[300px] shrink-0 overflow-hidden rounded-[18px] ring-1 ring-white/10">
      <PhotoSlot slug={w.slug} label={w.name} className="h-full w-full" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-16 text-white">
        <p className="font-semibold leading-tight tracking-[-0.01em]">{w.name}</p>
        <p className="mt-0.5 text-sm text-white/65">{w.note}</p>
      </figcaption>
    </figure>
  );
}

export function Pioneers() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reduce) return;
    const el = stage.current;
    if (!el) return;
    const n = WOMEN.length * 2;
    const span = n * (CARD_W + GAP);
    let offset = 0;
    let speed = 0.6;
    let target = 0.6;
    let raf = 0;
    let visible = true;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);

    function tick() {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      speed += (target - speed) * 0.05;
      offset = (offset + speed) % span;
      const W = el!.clientWidth;
      const cx = W / 2;
      items.current.forEach((node, i) => {
        if (!node) return;
        let x = i * (CARD_W + GAP) - offset;
        if (x < -CARD_W * 2) x += span;
        const u = Math.max(-1.4, Math.min(1.4, (x + CARD_W / 2 - cx) / (W / 2)));
        const rot = -u * 24;
        const scale = 1 + Math.min(1, u * u) * 0.14;
        const lift = u * u * 18;
        node.style.transform = `translate3d(${x}px, ${-lift}px, 0) rotateY(${rot}deg) scale(${scale})`;
        node.style.opacity = Math.abs(u) > 1.35 ? "0" : "1";
      });
    }
    raf = requestAnimationFrame(tick);

    const slow = () => (target = 0.12);
    const fast = () => (target = 0.6);
    el.addEventListener("pointerenter", slow);
    el.addEventListener("pointerleave", fast);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerenter", slow);
      el.removeEventListener("pointerleave", fast);
    };
  }, [reduce]);

  const list = [...WOMEN, ...WOMEN];

  return (
    <section className="overflow-hidden py-24 md:py-32">
      <p className="mx-auto max-w-4xl px-5 text-center text-xl leading-relaxed text-muted-foreground md:text-[1.7rem] md:leading-[1.45]">
        Women wrote the first algorithm, flew to space, decoded DNA and taught machines to see. The future has always had women in it.
      </p>

      {reduce ? (
        <div className="mt-16 flex gap-6 overflow-x-auto px-5 pb-4">
          {WOMEN.map((w) => (
            <Card key={w.slug} w={w} />
          ))}
        </div>
      ) : (
        <div ref={stage} className="relative mt-16 h-[420px] [perspective:1100px]" aria-label="Women who changed science and technology">
          {list.map((w, i) => (
            <div
              key={`${w.slug}-${i}`}
              ref={(n) => {
                items.current[i] = n;
              }}
              aria-hidden={i >= WOMEN.length}
              className="absolute left-0 top-[30px] will-change-transform"
            >
              <Card w={w} />
            </div>
          ))}
        </div>
      )}

      <h2 className="mt-14 px-5 text-center font-display text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1] tracking-[-0.05em]">
        Next could be <span className="text-brand">you.</span>
      </h2>
      <div className="mt-10 flex justify-center">
        <a
          href="#/join"
          className="inline-flex h-14 items-center rounded-full bg-gradient-to-br from-white to-[#F3D3E3] px-10 text-lg font-medium text-[#111113] shadow-[0_10px_40px_rgb(226_24_128/.25)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          Join Us
        </a>
      </div>
    </section>
  );
}
