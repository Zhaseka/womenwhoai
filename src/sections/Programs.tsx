// Programs: все семь программ с womenwhoai.space/programs, по схеме блока «How to put Novo to work» (novo.co):
// слева большое фото, справа раскрывающийся список. Открыта одна программа: этап пути, описание, факт и кнопка.
// Фото слева меняется вместе с программой (плавная смена с лёгким увеличением). Порядок программ — путь участницы.
// На телефоне фото стоит над списком. Тексты с их сайта; фото исторические и подписаны, чтобы не выдавать их за участниц.
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { join } from "@/lib/site";
import { Reveal, ease } from "@/components/ui/reveal";
import { PillLink } from "@/components/ui/pill-link";

type Program = {
  name: string;
  stage: string;
  text: string;
  facts: string[];
  cta: { label: string; href: string }[];
  photo: string;
  caption: string;
};

const PROGRAMS: Program[] = [
  {
    name: "Access Days",
    stage: "First contact",
    text: "Free, hands-on intro AI events in schools, universities and hubs.",
    facts: ["Schools", "Universities", "Hubs"],
    cta: [{ label: "Bring one to your school", href: join("club") }],
    photo: "women-in-tech",
    caption: "Women in tech, working session.",
  },
  {
    name: "Academy",
    stage: "Learn",
    text: "Free learning tracks from AI foundations to building AI products.",
    facts: ["AI foundations", "Learning tracks", "Certificate on completion"],
    cta: [{ label: "Join the Academy", href: join("mentee") }],
    photo: "timeline-cover",
    caption: "Human computers at NASA, 1949.",
  },
  {
    name: "Mentor Network",
    stage: "Get guidance",
    text: "A global network connecting women and girls with founders, AI engineers, researchers, investors and executives.",
    facts: ["One mentor, one mentee", "Office hours", "Founder clinics"],
    cta: [
      { label: "Find a mentor", href: join("mentee") },
      { label: "Become a mentor", href: join("mentor") },
    ],
    photo: "eniac-1946",
    caption: "Two women programming ENIAC, 1946.",
  },
  {
    name: "Career Accelerator",
    stage: "Get hired",
    text: "Support to get hired in AI and tech.",
    facts: ["AI and tech roles"],
    cta: [{ label: "Ask about it", href: join("contact") }],
    photo: "rights-1970",
    caption: "Women's liberation march, Washington, 1970.",
  },
  {
    name: "Global Challenge",
    stage: "Compete",
    text: "An annual competition from regional selection to global finals.",
    facts: ["Regional selection", "Global finals", "Every year"],
    cta: [{ label: "Get notified", href: join("contact") }],
    photo: "womencourage",
    caption: "womENcourage conference, 2017.",
  },
  {
    name: "Founder Fellowship",
    stage: "Build a company",
    text: "For women building AI ventures, ending at Global Demo Day.",
    facts: ["8 to 12 weeks", "Global Demo Day"],
    cta: [{ label: "Apply", href: join("contact") }],
    photo: "apollo-code",
    caption: "Margaret Hamilton with the Apollo code, 1969.",
  },
  {
    name: "Catalyst Grants",
    stage: "Get funded",
    text: "Non-dilutive grants at every stage.",
    facts: ["0% equity taken", "Every stage"],
    cta: [{ label: "Ask about grants", href: join("contact") }],
    photo: "katherine-1966",
    caption: "Katherine Johnson at NASA, 1966.",
  },
];

function Photo({ p }: { p: Program }) {
  const reduce = useReducedMotion();
  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#141416] sm:aspect-[4/3] lg:aspect-auto lg:h-[min(78vh,720px)]">
        <AnimatePresence initial={false}>
          <motion.img
            key={p.photo}
            src={`/women/${p.photo}.jpg`}
            alt={p.caption}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="absolute inset-0 h-full w-full object-cover grayscale"
          />
        </AnimatePresence>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        <AnimatePresence mode="wait">
          <motion.p
            key={p.name}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease }}
            className="absolute bottom-6 left-6 right-6 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.045em] text-white"
          >
            {p.name}
          </motion.p>
        </AnimatePresence>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{p.caption}</figcaption>
    </figure>
  );
}

function Accordion({ open, setOpen }: { open: number; setOpen: (k: number) => void }) {
  const reduce = useReducedMotion();
  return (
    <ul className="border-t border-border">
      {PROGRAMS.map((p, k) => {
        const on = k === open;
        return (
          <li key={p.name} className="border-b border-border">
            <button
              type="button"
              onClick={() => setOpen(k)}
              aria-expanded={on}
              className="group flex w-full items-center gap-4 py-5 text-left outline-none focus-visible:bg-accent"
            >
              <span className="min-w-0 flex-1">
                <span className={cn("block text-sm transition-colors duration-300", on ? "text-brand" : "text-muted-foreground")}>{p.stage}</span>
                <span
                  className={cn(
                    "mt-1 block text-2xl font-semibold tracking-[-0.035em] transition-colors duration-300 md:text-[1.9rem]",
                    on ? "text-foreground" : "text-foreground/45 group-hover:text-foreground/80",
                  )}
                >
                  {p.name}
                </span>
              </span>
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300",
                  on ? "rotate-45 border-brand bg-brand text-white" : "border-border text-muted-foreground group-hover:text-foreground",
                )}
              >
                <Plus size={16} weight="bold" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="overflow-hidden"
                >
                  <div className="pb-7">
                    <p className="max-w-md text-lg leading-snug text-muted-foreground">{p.text}</p>
                    <p className="mt-4 text-[15px]">{p.facts.join(" · ")}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.cta.map((c) => (
                        <PillLink key={c.label} href={c.href} small>
                          {c.label}
                        </PillLink>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function Programs() {
  const [open, setOpen] = useState(2);
  return (
    <section id="programs" className="px-5 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h1 className="max-w-4xl text-balance text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Seven programs, <span className="text-muted-foreground">one path.</span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-xl leading-snug text-muted-foreground">
            From a first AI lesson to your own AI company. Pick the step you are at.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Photo p={PROGRAMS[open]} />
          </div>
          <Accordion open={open} setOpen={setOpen} />
        </div>
      </div>
    </section>
  );
}
