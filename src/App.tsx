import { useEffect, useState } from "react";
import Intro from "./components/Intro";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Vision from "./components/Vision";
import Neighborhood from "./components/Neighborhood";
import Journey from "./components/Journey";
import Faq from "./components/Faq";
import Story from "./components/Story";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useMotion } from "./useMotion";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1700);
    return () => clearTimeout(t);
  }, []);

  useMotion(ready);

  return (
    <>
      <Intro done={ready} />
      <div id="progress" className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gold" />
      <div className="grain" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-night focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Vision />
        <Neighborhood />
        <Journey />
        <Faq />
        <Story />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
