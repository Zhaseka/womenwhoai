// Первый экран в языке heka: заголовок по центру, чёрная кнопка-таблетка, ниже большая панель.
// В пастельной панели снизу поднимается линейный глобус (Wireframe Dotted Globe из 21st) со странами отделений,
// поверх белые карточки как у heka. При прокрутке Земля медленно поднимается.
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, GraduationCap, UsersThree } from "@phosphor-icons/react";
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
  const earth = width < 640 ? 520 : width < 1024 ? 720 : 860;
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "end start"] });
  const earthY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90, reduce ? 0 : -90]);

  const rise = (d: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } };

  return (
    <>
      <section className="bg-[radial-gradient(70%_45%_at_50%_0%,rgb(226_24_128/.14),transparent)] px-4 pt-28 md:pt-32">
        {/* Название крупно: широкий Archivo Expanded. WWAI контуром, WOMEN WHO сплошным, AI малиновым */}
        <motion.h1
          {...rise(0)}
          aria-label="WWAI Women Who AI"
          className="relative isolate mx-auto flex max-w-6xl flex-col items-center text-center font-wide font-black uppercase leading-[0.86] [font-stretch:125%] [text-shadow:0_0_48px_rgb(226_24_128/.28)] dark:[text-shadow:0_0_56px_rgb(255_79_163/.45)]"
        >
          {/* Розовое свечение за надписью */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[125%] w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(226_24_128/.32),rgb(226_24_128/.1)_55%,transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,rgb(226_24_128/.6),rgb(140_20_90/.25)_55%,transparent)]"
          />
          <span aria-hidden="true" className="text-[clamp(3.2rem,13vw,9.5rem)] tracking-[0.02em] text-transparent [-webkit-text-stroke:1.5px_var(--color-brand)] md:[-webkit-text-stroke:2px_var(--color-brand)]">
            WWAI
          </span>
          <span aria-hidden="true" className="mt-[0.18em] text-[clamp(3.4rem,15.5vw,12rem)] tracking-[-0.045em]">
            Women
          </span>
          <span aria-hidden="true" className="text-[clamp(3.4rem,15.5vw,12rem)] tracking-[-0.045em]">
            Who <span className="text-brand">AI</span>
          </span>
        </motion.h1>
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <motion.h2 {...rise(0.04)} className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-4xl">
            Talent is universal.
            <br />
            <span className="text-brand">Opportunity is not.</span>
          </motion.h2>
          <motion.p {...rise(0.08)} className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            A global nonprofit giving women and girls free access to AI education, mentors, founder support and funding.
          </motion.p>
          <motion.div {...rise(0.16)} className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#/join"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-pink px-6 font-medium text-white shadow-[0_8px_24px_rgb(226_24_128/.28)] transition-transform active:scale-[0.98]"
            >
              Get involved
              <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#/programs" className="inline-flex h-12 items-center rounded-full bg-muted px-6 font-medium transition-colors hover:bg-muted-hover">
              Our programs
            </a>
          </motion.div>
        </div>

        <motion.div
          ref={panel}
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className="panel-plum relative mx-auto mt-14 h-[460px] max-w-6xl overflow-hidden rounded-[28px] sm:h-[540px] lg:h-[600px]"
        >
          <motion.div style={{ y: earthY }} className="absolute left-1/2 -translate-x-1/2" initial={false}>
            <div style={{ marginTop: width < 640 ? 150 : 120 }}>
              <WireGlobe size={earth} theme={PLUM} markers={MARKERS} highlight={HIGHLIGHT} start={[50, 40]} tilt={42} spin={5} drag={false} />
            </div>
          </motion.div>

          {/* Белые карточки поверх неба, как в hero у heka */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="absolute left-5 top-5 w-[250px] rounded-2xl bg-[#18101A]/90 p-4 text-white shadow-[0_10px_40px_rgb(0_0_0/.35)] ring-1 ring-white/5 backdrop-blur max-sm:hidden md:left-8 md:top-8"
          >
            <p className="flex items-center gap-2 text-sm font-medium">
              <GraduationCap size={18} weight="fill" className="text-brand" />
              Women Who AI Academy
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-white/60">
              <li>AI foundations</li>
              <li>Free learning tracks</li>
              <li>Building AI products</li>
            </ul>
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease }}
            className="absolute right-4 top-4 flex items-center gap-3 rounded-2xl bg-[#18101A]/90 py-3 pl-3 pr-5 text-white shadow-[0_10px_40px_rgb(0_0_0/.35)] ring-1 ring-white/5 backdrop-blur md:right-8 md:top-8"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
              <UsersThree size={20} weight="fill" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-medium">Mentor Network</span>
              <span className="block text-xs text-white/60">One mentor, one mentee</span>
            </span>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 text-center md:py-28">
        <dl className="grid gap-10 sm:grid-cols-3">
          <div className="flex flex-col-reverse">
            <dt className="mt-2 text-muted-foreground">Country chapters</dt>
            <dd className="font-display text-6xl text-brand font-semibold tracking-[-0.05em] md:text-7xl">
              <NumberTicker value={10} />
            </dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="mt-2 text-muted-foreground">Followers</dt>
            <dd className="font-display text-6xl text-brand font-semibold tracking-[-0.05em] md:text-7xl">
              <NumberTicker value={10} delay={0.1} />K+
            </dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="mt-2 text-muted-foreground">AI partnerships</dt>
            <dd className="font-display text-6xl text-brand font-semibold tracking-[-0.05em] md:text-7xl">Global</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
