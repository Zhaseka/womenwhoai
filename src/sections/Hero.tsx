// Первый экран как у bluehour.vip: название по центру, одна фраза, белая кнопка-таблетка, ниже большая панель.
// В пастельной панели снизу поднимается линейный глобус (Wireframe Dotted Globe из 21st) со странами отделений,
// поверх белые карточки как у heka. При прокрутке Земля медленно поднимается.
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PillLink } from "@/components/ui/pill-link";
import { WireGlobe } from "@/components/ui/wire-globe";
import type { GlobeTheme } from "@/components/ui/wire-globe";
import { ScrollStats } from "@/components/ui/scroll-stats";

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
  const earth = width < 640 ? 520 : width < 1024 ? 720 : 860;
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "end start"] });
  const earthY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90, reduce ? 0 : -90]);

  const rise = (d: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } };

  return (
    <>
      <section className="px-4 pt-32 md:pt-40">
        {/* Как у bluehour: крупное название по центру, одна фраза, одна белая кнопка. Без свечения и контура */}
        <div className="mx-auto max-w-5xl text-center">
          <motion.p {...rise(0)} className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Global nonprofit · 13 countries
          </motion.p>
          <motion.h1
            {...rise(0.04)}
            className="mt-6 text-balance text-[clamp(3.4rem,12vw,10rem)] font-semibold leading-[0.88] tracking-[-0.055em]"
          >
            Women Who AI
          </motion.h1>
          <motion.p {...rise(0.1)} className="mx-auto mt-8 max-w-xl text-balance text-xl leading-snug text-muted-foreground md:text-2xl">
            Talent is universal. <span className="text-foreground">Opportunity is not.</span> Free AI education, mentors, founder
            support and funding for women and girls.
          </motion.p>
          <motion.div {...rise(0.16)} className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <PillLink href="#/join">Join us</PillLink>
            <a href="#/programs" className="text-[15px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">
              Our programs
            </a>
          </motion.div>
        </div>

        <motion.div
          ref={panel}
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className="panel-plum relative mx-auto mt-20 h-[460px] max-w-6xl overflow-hidden rounded-2xl sm:h-[540px] lg:h-[600px]"
        >
          <motion.div style={{ y: earthY }} className="absolute left-1/2 -translate-x-1/2" initial={false}>
            <div style={{ marginTop: width < 640 ? 150 : 120 }}>
              <WireGlobe size={earth} theme={PLUM} markers={MARKERS} highlight={HIGHLIGHT} start={[50, 40]} tilt={42} spin={5} drag={false} />
            </div>
          </motion.div>

          {/* Подпись над глобусом по просьбе основательницы */}
          <p className="absolute left-5 top-5 z-10 max-w-[14rem] text-lg font-semibold md:max-w-none leading-snug tracking-[-0.02em] text-white md:left-8 md:top-8 md:text-2xl">
            Where WWAI has <span className="text-brand">local chapters:</span>
          </p>
        </motion.div>
      </section>

      <ScrollStats />
    </>
  );
}
