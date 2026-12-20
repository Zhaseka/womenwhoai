import { Component as FloatingNavbar } from "@/components/ui/floating-navbar";
import { Hero } from "@/sections/Hero";
import { Programs } from "@/sections/Programs";
import { About } from "@/sections/About";
import { Events } from "@/sections/Events";
import { Quote, Chapters, Involved, Footer } from "@/sections/Rest";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Events", href: "#events" },
  { label: "Chapters", href: "#chapters" },
];

export default function App() {
  return (
    <>
      <FloatingNavbar
        brandName="WWAI"
        brandHref="/"
        brandIcon={<span className="text-[13px] font-semibold">W</span>}
        navItems={NAV}
        defaultActiveHref=""
        ctaLabel="Get involved"
        onCtaClick={() => (window.location.href = "#involved")}
        trackSections
      />
      <main>
        <Hero />
        <Programs />
        <Quote />
        <About />
        <Events />
        <Chapters />
        <Involved />
      </main>
      <Footer />
    </>
  );
}
