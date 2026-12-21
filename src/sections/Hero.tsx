// Первый экран v4 (референсы athena и heka): заголовок слева крупным плотным гротеском,
// справа глобус со странами отделений на плоской тёмной панели. Без свечений, градиентов и плашек поверх.
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { WireGlobe } from "@/components/ui/wire-globe";
import type { GlobeTheme } from "@/components/ui/wire-globe";
import { NumberTicker } from "@/components/ui/number-ticker";

export const CHAPTERS = [
  { code: "kz", leader: "Leila", iso: "398", name: "Kazakhstan", lat: 51.17, lng: 71.45 },
  { code: "kg", leader: "Sofiia", iso: "417", name: "Kyrgyzstan", lat: 42.87, lng: 74.59 },
  { code: "uz", leader: "Makhsuma", iso: "860", name: "Uzbekistan", lat: 41.3, lng: 69.24 },
  { code: "tj", leader: "Dilnoza", iso: "762", name: "Tajikistan", lat: 38.56, lng: 68.79 },
  { code: "af", leader: "Sora", iso: "004", name: "Afghanistan", lat: 34.53, lng: 69.17 },
  { code: "az", leader: "Ayla", iso: "031", name: "Azerbaijan", lat: 40.41, lng: 49.87 },
  { code: "ua", leader: "Sofiya", iso: "804", name: "Ukraine", lat: 50.45, lng: 30.52 },
  { code: "nl", leader: "Vazhma", iso: "528", name: "Netherlands", lat: 52.37, lng: 4.9 },
  { code: "fr", leader: "Ishani", iso: "250", name: "France", lat: 48.86, lng: 2.35 },
  { code: "tw", leader: "Adisa", iso: "158", name: "Taiwan", lat: 25.03, lng: 121.57 },
] as const;

export const MARKERS = CHAPTERS.map((c) => ({ id: c.iso, lat: c.lat, lng: c.lng, label: c.name }));
export const HIGHLIGHT = CHAPTERS.map((c) => c.iso as string);

// Розовая планета на тёмно-сливовой панели (в обеих темах): нежно-розовые линии, страны отделений ярко-розовым
export const PLUM: GlobeTheme = {
  sphere: "rgb(20 8 16 / .88)",
  line: "#F2A9D0",
  grid: "rgb(242 169 208 / .16)",
  dot: "rgb(242 169 208 / .36)",
  brand: "#F0489C",
  label: "#F0489C",
  labelText: "#FFFFFF",
};

const ease = [0.16, 1, 0.3, 1] as const;

function useWidth() {
  const [w, setW] = useState(() => (typeof window === "undefined" ? 1280 : window.innerWidth));
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return w;
}

export function Hero() {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const width = useWidth();
  const earth = width < 640 ? 460 : width < 1024 ? 620 : 700;
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "end start"] });
  const earthY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, reduce ? 0 : -40]);

  const rise = (d: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } };

  return (
    <>
      <section className="px-5 pt-24 md:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:min-h-[calc(100dvh-7rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <div className="max-lg:pt-6">
            <motion.p {...rise(0)} className="text-sm font-medium text-muted-foreground">
              Women Who AI
            </motion.p>
            <motion.h1
              {...rise(0.04)}
              className="mt-4 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[4.25rem]"
            >
              Talent is universal.
              <br />
              <span className="text-brand">Opportunity is not.</span>
            </motion.h1>
            <motion.p {...rise(0.1)} className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              A global nonprofit giving women and girls free access to AI education, mentors, founder support and funding.
            </motion.p>
            <motion.div {...rise(0.16)} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#/join"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-pink px-6 font-medium text-white transition-transform active:scale-[0.98]"
              >
                Get involved
                <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </a>
              <a
                href="#/programs"
                className="inline-flex h-12 items-center rounded-full border border-border px-6 font-medium transition-colors hover:border-foreground/40"
              >
                Our programs
              </a>
            </motion.div>
          </div>

          <motion.div
            ref={panel}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease }}
            className="panel-plum relative h-[420px] overflow-hidden rounded-2xl sm:h-[520px] lg:h-[600px]"
          >
            <motion.div style={{ y: earthY }} className="absolute left-1/2 -translate-x-1/2" initial={false}>
              <div style={{ marginTop: width < 640 ? 40 : 30 }}>
                <WireGlobe size={earth} theme={PLUM} markers={MARKERS} highlight={HIGHLIGHT} start={[50, 40]} tilt={30} spin={5} drag={false} />
              </div>
            </motion.div>
            <a
              href="#/chapters"
              className="group absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/10 bg-[#111013] px-5 py-4 text-sm text-white/80 transition-colors hover:text-white"
            >
              <span>{CHAPTERS.length} country chapters, from Kazakhstan to Taiwan</span>
              <ArrowUpRight size={18} className="text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-16 pb-4 md:pt-24 md:pb-8">
        <dl className="grid grid-cols-1 border-t border-border sm:grid-cols-3">
          {[
            { label: "Country chapters", value: <NumberTicker value={CHAPTERS.length} /> },
            { label: "Followers", value: <><NumberTicker value={10} delay={0.1} />K+</> },
            { label: "Programs", value: <NumberTicker value={7} delay={0.2} /> },
          ].map((s, k) => (
            <div key={s.label} className={`flex flex-col-reverse py-8 sm:px-6 ${k ? "border-t border-border sm:border-l sm:border-t-0" : "sm:pl-0"}`}>
              <dt className="mt-2 text-muted-foreground">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-[-0.05em] md:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
