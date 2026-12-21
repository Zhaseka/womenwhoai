import { motion, useScroll, useSpring } from "framer-motion";
import { Component as FloatingNavbar } from "@/components/ui/floating-navbar";
import { Hero } from "@/sections/Hero";
import { Explore } from "@/sections/Explore";
import { Founder } from "@/sections/Founder";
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
      <Founder />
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
      <ScrollBar />
      <FloatingNavbar
        brandName="WWAI"
        brandHref={href("home")}
        brandIcon={<span className="text-[13px] font-semibold">W</span>}
        navItems={NAV}
        activeHref={page === "home" ? "" : href(page)}
        ctaLabel="Get involved"
        onCtaClick={() => (window.location.hash = "/join")}
      />
      <main key={page} className={page === "home" ? undefined : "pt-16"}>
        {PAGES[page]()}
      </main>
      <Footer />
    </>
  );
}
