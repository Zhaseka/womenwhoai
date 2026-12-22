// События Women Who AI: тексты и постеры из постов организации и партнёров (Instagram, LinkedIn, Luma, womenwhoai.space).
// Новое событие добавляется одной записью. Раздел (будущие или прошедшие) выбирается сам по дате end.
export type EventLink = { label: string; href: string };
export type WwaiEvent = {
  type: string;
  title: string;
  date: string; // как показать на странице
  end: string; // последний день, ГГГГ-ММ-ДД: после него событие уходит в прошедшие
  place: string;
  text: string;
  facts: string[];
  image?: string;
  square?: boolean; // постер квадратный (остальные 4:5)
  flags?: string[]; // вместо постера: коды стран программы
  cta?: EventLink & { until: string }; // кнопка регистрации, видна до этой даты включительно
  links: EventLink[];
};

const ig = (id: string) => `https://www.instagram.com/p/${id}/`;
const li = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}`;

const EVENTS: WwaiEvent[] = [
  {
    type: "Hackathon",
    title: "Women Who AI Hackathon in Paris",
    date: "23–24 April 2027",
    end: "2027-04-24",
    place: "Paris, France",
    text: "Two days of building with AI for student founders, engineers, designers and researchers from leading universities.",
    facts: ["Hosted by Ishani Bhattacharya", "Oxford, Cambridge, LSE, UCL, HEC Paris, UC Berkeley and more", "Participation is by application"],
    image: "/events/paris-hackathon-2027.jpg",
    cta: { label: "Join the waitlist", href: "https://forms.gle/rANToCQJmMuB4CV49", until: "2027-04-22" },
    links: [{ label: "Event details", href: li("7536682809869139968") }],
  },
  {
    type: "Hackathon",
    title: "Girls go FIRST Hackathon",
    date: "Final on 30 January 2027",
    end: "2027-01-30",
    place: "Almaty Technological University",
    text: "For school and university teams, with FTC Panheya and Almaty Technological University. Online selection, then a final in Almaty.",
    facts: ["1,000,000 ₸ prize fund", "Teams of 2 to 5", "Girls as captain and half of the team", "Registration until 17 January"],
    image: "/events/girls-go-first-2027.jpg",
    cta: { label: "Register a team", href: "https://girlsgofirst.com/events/hackathon-2026/apply", until: "2027-01-17" },
    links: [{ label: "Event details", href: ig("DhDVXvSjU8Y") }],
  },
  {
    type: "Olympiad",
    title: "SOMA SAT Olympiad",
    date: "26 December 2026",
    end: "2026-12-26",
    place: "Canadian International School, Astana",
    text: "A full SAT-format olympiad, Verbal and Math. Organised by SOMA with Women Who AI among the sponsors.",
    facts: ["13,000,000 ₸ total prize fund", "Bonuses for every participant"],
    image: "/events/sat-olympiad-2026.jpg",
    links: [{ label: "Event details", href: ig("DgrO4fHDdRv") }],
  },
  {
    type: "Conference",
    title: "WWAI Land",
    date: "22 December 2026",
    end: "2026-12-22",
    place: "KIMEP University, Almaty",
    text: "A conference with people building startups and working in AI, on how projects come to life and what decisions shape them.",
    facts: ["6 speaker talks", "Panel on business and the IT community", "Panel on careers in the digital age", "Lunch and networking"],
    image: "/events/wwai-land-2026.jpg",
    links: [{ label: "Event details", href: ig("DhGCf5WpXa6") }],
  },
  {
    type: "Chapter launch",
    title: "Hello Taiwan, WWAI",
    date: "13 December 2026",
    end: "2026-12-13",
    place: "CollaPlay, Taipei",
    text: "The launch of the Taiwan chapter: an evening of talks and networking for women in AI, tech and startups.",
    facts: ["45 guests", "Lucy Peng, Enspyre", "Chloe Wei, AI filmmaker", "Rebecca Huang, Founduz"],
    image: "/events/hello-taiwan-2026.jpg",
    square: true,
    links: [
      { label: "Event details", href: "https://luma.com/of1wtiyt" },
      { label: "Post", href: li("7536362649584979968") },
    ],
  },
  {
    type: "Workshop and conference",
    title: "Girls in IT & AI",
    date: "21–22 November 2026",
    end: "2026-11-22",
    place: "Almaty and online",
    text: "A workshop in Almaty and an online conference the day after, together with FTC Panheya.",
    facts: ["Expert talks", "Panel discussions", "Q&A with international speakers"],
    image: "/events/girls-in-it-2026.jpg",
    links: [{ label: "Event details", href: ig("Dfu0GK_DIvT") }],
  },
  {
    type: "Buildathon",
    title: "Women Who AI Buildathon",
    date: "15 November 2026",
    end: "2026-11-15",
    place: "Narxoz University, Almaty",
    text: "A one-day event where teams go from idea to a working product using AI. No coding experience needed.",
    facts: ["$346,000 in prizes and grants", "3 workshops by industry speakers", "3 hours of building with mentors", "Pitches in front of judges"],
    image: "/events/buildathon-almaty-2026.jpg",
    square: true,
    links: [{ label: "Event details", href: "https://womenwhoai.space/events/buildathon-almaty-2026" }],
  },
  {
    type: "Online talk",
    title: "From Curiosity to Creation",
    date: "15 November 2026",
    end: "2026-11-15",
    place: "Uzbekistan chapter, Zoom",
    text: "A conversation with Kamila Uzakova, co-founder and CEO of OSNOVA, an AI platform for workforce learning.",
    facts: ["Ideas, experiments and lessons learned", "Q&A with the speaker"],
    image: "/events/uzbekistan-talk-2026.jpg",
    links: [{ label: "Event details", href: li("7526622495261663232") }],
  },
  {
    type: "Mentorship",
    title: "First mentorship programs",
    date: "October 2026",
    end: "2026-10-31",
    place: "Five countries",
    text: "Two-week programs connecting girls and women with mentors in AI, technology, entrepreneurship, research and leadership.",
    facts: [],
    flags: ["kz", "kg", "uz", "af", "ua"],
    links: [
      { label: "Kazakhstan", href: ig("Dd9o4mAin7w") },
      { label: "Kyrgyzstan", href: ig("Dd9pkXRikbf") },
      { label: "Uzbekistan", href: ig("Dd9t15kiiXe") },
      { label: "Afghanistan", href: ig("Deud5cvCrH1") },
      { label: "Ukraine", href: ig("De6dArICrRV") },
    ],
  },
];

// Сегодня по часам посетителя, ГГГГ-ММ-ДД
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// Ближайшие будущие сверху, потом прошедшие от свежих к старым; закрытая регистрация теряет кнопку
export function splitEvents(now = today()) {
  const open = EVENTS.map((e) => (e.cta && e.cta.until < now ? { ...e, cta: undefined } : e));
  return {
    upcoming: open.filter((e) => e.end >= now).sort((a, b) => a.end.localeCompare(b.end)),
    past: open.filter((e) => e.end < now).sort((a, b) => b.end.localeCompare(a.end)),
  };
}
