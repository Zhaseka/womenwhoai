// Изогнутая карусель женщин из науки, космоса и AI, как лента основателей у bluehour.vip.
// Карточки стоят по кольцу в 3D и медленно крутятся; под курсором кольцо останавливается.
// Вместо фото крупные инициалы: снимки реальных людей можно поставить позже, когда будут права на них.
// При prefers-reduced-motion кольцо не крутится, карточки стоят сеткой.
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const WOMEN = [
  { name: "Ada Lovelace", field: "Computing", note: "Wrote the first algorithm for a machine" },
  { name: "Grace Hopper", field: "Computing", note: "Built the first compiler" },
  { name: "Katherine Johnson", field: "NASA", note: "Calculated the paths of early US spaceflights" },
  { name: "Valentina Tereshkova", field: "Space", note: "First woman in space" },
  { name: "Sally Ride", field: "Space", note: "First American woman in space" },
  { name: "Mae Jemison", field: "Space", note: "First African American woman in space" },
  { name: "Margaret Hamilton", field: "Software", note: "Led the Apollo flight software team" },
  { name: "Marie Curie", field: "Science", note: "Nobel Prizes in two different sciences" },
  { name: "Hedy Lamarr", field: "Invention", note: "Co-invented frequency hopping" },
  { name: "Jennifer Doudna", field: "Biotech", note: "Nobel Prize for CRISPR" },
  { name: "Fei-Fei Li", field: "AI", note: "Created ImageNet" },
  { name: "Daphne Koller", field: "AI", note: "Co-founded Coursera" },
  { name: "Joy Buolamwini", field: "AI", note: "Founded the Algorithmic Justice League" },
  { name: "Maryam Mirzakhani", field: "Mathematics", note: "First woman to win the Fields Medal" },
];

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

function Card({ w, className, style }: { w: (typeof WOMEN)[number]; className?: string; style?: React.CSSProperties }) {
  return (
    <article
      style={style}
      className={cn("flex h-[300px] w-[220px] flex-col justify-between rounded-2xl border border-border bg-surface p-5 [backface-visibility:hidden]", className)}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium text-brand">{w.field}</span>
      </div>
      <span aria-hidden="true" className="font-wide text-6xl font-black tracking-[-0.02em] text-foreground/10 [font-stretch:125%]">
        {initials(w.name)}
      </span>
      <div>
        <p className="text-lg font-semibold leading-tight tracking-[-0.02em]">{w.name}</p>
        <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{w.note}</p>
      </div>
    </article>
  );
}

export function Pioneers() {
  const reduce = useReducedMotion();
  const n = WOMEN.length;
  const step = 360 / n;

  return (
    <section className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
          Women have always built the future. They wrote the first algorithm, flew to space and taught machines to see.
        </p>
      </div>

      {reduce ? (
        <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 px-5 sm:grid-cols-3 lg:grid-cols-4">
          {WOMEN.map((w) => (
            <li key={w.name}>
              <Card w={w} className="w-full" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="group relative mx-auto mt-14 h-[360px] [perspective:1200px] md:[perspective:2600px]" aria-label="Women who changed science and technology">
          <ul
            className="absolute left-1/2 top-1/2 -ml-[110px] -mt-[150px] h-[300px] w-[220px] animate-[ring_60s_linear_infinite] [transform-style:preserve-3d] group-hover:[animation-play-state:paused]"
          >
            {WOMEN.map((w, i) => (
              <li
                key={w.name}
                className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
                style={{ transform: `rotateY(${i * step}deg) translateZ(var(--ring-r))` }}
              >
                <Card w={w} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <h2 className="mt-16 px-5 text-center font-display text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
        Next could be <span className="text-brand">you.</span>
      </h2>
      <div className="mt-8 flex justify-center">
        <a href="#/join" className="inline-flex h-12 items-center rounded-full bg-pink px-7 font-medium text-white transition-transform active:scale-[0.98]">
          Join Us
        </a>
      </div>
    </section>
  );
}
