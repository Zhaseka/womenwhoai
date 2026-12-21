// Programs: все семь программ с womenwhoai.space/programs одним списком, в порядке пути участницы:
// первое знакомство, учёба, наставник, работа, конкурс, своя компания, деньги. В строке этап, название,
// одна фраза и один факт. Mentor Network с двумя кнопками. Без плиток, иконок и мини-схем.
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, ease } from "@/components/ui/reveal";
import { PageIntro, Photo } from "@/components/ui/page-parts";
import { PillLink } from "@/components/ui/pill-link";
import { join } from "@/lib/site";

type Program = { stage: string; name: string; text: string; fact?: string; cta?: { label: string; href: string }[] };

const PROGRAMS: Program[] = [
  { stage: "First contact", name: "Access Days", text: "Free, hands-on intro AI events in schools, universities and hubs.", fact: "Free" },
  { stage: "Learn", name: "Academy", text: "Free learning tracks from AI foundations to building AI products.", fact: "Certificate on completion" },
  {
    stage: "Get guidance",
    name: "Mentor Network",
    text: "One mentor, one mentee. Founders, AI engineers, researchers, investors and executives, plus office hours and founder clinics.",
    fact: "Clear safeguarding and conduct standards",
    cta: [
      { label: "Find a mentor", href: join("mentee") },
      { label: "Become a mentor", href: join("mentor") },
    ],
  },
  { stage: "Get hired", name: "Career Accelerator", text: "Support to get hired in AI and tech." },
  { stage: "Compete", name: "Global Challenge", text: "An annual competition from regional selection to global finals.", fact: "Once a year" },
  { stage: "Build a company", name: "Founder Fellowship", text: "For women building AI ventures, ending at Global Demo Day.", fact: "8 to 12 weeks" },
  { stage: "Get funded", name: "Catalyst Grants", text: "Non-dilutive grants at every stage.", fact: "0% equity taken" },
];

function Item({ p, k }: { p: Program; k: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: (k % 2) * 0.05, ease }}
      className="grid gap-3 border-t border-border py-9 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_minmax(0,14rem)] md:gap-10 md:py-11"
    >
      <p className="text-[15px] text-muted-foreground">{p.stage}</p>
      <div>
        <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-[2.75rem] md:leading-none">{p.name}</h2>
        <p className="mt-3 max-w-xl text-lg leading-snug text-muted-foreground">{p.text}</p>
        {p.cta && (
          <div className="mt-7 flex flex-wrap gap-3">
            {p.cta.map((c) => (
              <PillLink key={c.label} href={c.href} small>
                {c.label}
              </PillLink>
            ))}
          </div>
        )}
      </div>
      <p className="text-[15px] md:pt-2 md:text-right">{p.fact}</p>
    </motion.li>
  );
}

export function Programs() {
  return (
    <section id="programs" className="px-5 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <PageIntro title="Seven programs, one path" lead="Start wherever you are: your first AI lesson, your first job in tech, or your own AI company." />

        <Reveal className="mt-16">
          <Photo slug="eniac-1946" alt="Two women programming the ENIAC computer in 1946" className="aspect-[16/7]" />
          <p className="mt-3 text-sm text-muted-foreground">Women programming ENIAC, 1946. US Army photo.</p>
        </Reveal>

        <ul className="mt-20 border-b border-border">
          {PROGRAMS.map((p, k) => (
            <Item key={p.name} p={p} k={k} />
          ))}
        </ul>

        <Reveal className="flex flex-col items-start gap-8 pt-14 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">Not sure where to start? Write to us.</p>
          <PillLink href={join("contact")}>Ask about a program</PillLink>
        </Reveal>
      </div>
    </section>
  );
}
