import { motion, useScroll, useSpring } from "framer-motion";
import { SiteHeader } from "@/components/ui/site-header";
import { Hero } from "@/sections/Hero";
import { Explore } from "@/sections/Explore";
import { Timeline } from "@/sections/Timeline";
import { Pioneers } from "@/sections/Pioneers";
import { CursorField } from "@/components/ui/cursor-field";
import { Programs } from "@/sections/Programs";
import { About } from "@/sections/About";
import { Events } from "@/sections/Events";
import { Quote, Chapters, Involved, Footer } from "@/sections/Rest";
import { href, useRoute } from "@/lib/router";
import type { Page } from "@/lib/router";

const NAV = [
  { label: "About", href: href("about") },
  { label: "Programs", href: href("programs") },
  { label: "Events", href: href("events") },
  { label: "Chapters", href: href("chapters") },
];

// Каждая страница короткая: один-два раздела, отступ сверху под плавающую навигацию
const PAGES: Record<Page, () => React.ReactNode> = {
  home: () => (
    <>
      <Hero />
      <Quote />
      <Timeline />
      <Pioneers />
      <Explore />
    </>
  ),
  about: () => <About />,
  programs: () => <Programs />,
  events: () => <Events />,
  chapters: () => <Chapters />,
  join: () => <Involved />,
};

function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand" />;
}

export default function App() {
  const { page } = useRoute();
  return (
    <>
      <CursorField />
      <ScrollBar />
      <SiteHeader
        items={NAV}
        home={href("home")}
        active={page === "home" ? "" : href(page)}
        cta={{ label: "Join Us", href: href("join") }}
      />
      <main key={page} className={page === "home" ? undefined : "pt-16"}>
        {PAGES[page]()}
      </main>
      <Footer />
    </>
  );
}
