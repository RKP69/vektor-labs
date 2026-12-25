"use client";

import { useCallback, useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { SolutionsDashboard } from "./SolutionsDashboard";
import { About } from "./About";
import { Projects } from "./Projects";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

export function SiteShell() {
  const [preselectedService, setPreselectedService] = useState("");

  const scrollToContact = useCallback((serviceValue?: string) => {
    if (serviceValue) {
      setPreselectedService(serviceValue);
    }
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        document.getElementById("contact-fullname")?.focus({ preventScroll: true });
      }, 550);
    }
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-electric focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onConsultationClick={() => scrollToContact()} />

      <main id="main-content">
        <Hero onConsultationClick={() => scrollToContact()} />
        <Services onSelectService={(val) => scrollToContact(val)} />
        <SolutionsDashboard onConsultationClick={() => scrollToContact("Enterprise Data Architecture")} />
        <About />
        <Projects onStartSimilar={(val) => scrollToContact(val)} />
        <Contact preselectedService={preselectedService} />
      </main>

      <Footer onConsultationClick={() => scrollToContact()} />
    </>
  );
}
