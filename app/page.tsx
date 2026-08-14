"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Landing from "@/components/Landing";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Connect from "@/components/Connect";
import LoadingScreen from "@/components/LoadingScreen";
import { Boxes } from "@/components/ui/background-boxes";

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Disable scroll during loading
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen isLoading={isLoading} />;
  }

  return (
  <main className="min-h-screen bg-transparent relative overflow-x-hidden w-full">
      {/* Fixed global background layer */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-auto bg-background dark:bg-black">
        <Boxes className="absolute inset-0 opacity-[0.25]" />
      </div>

      <div className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
          <Header />
        </div>
        <div className="relative">
          <section className="min-h-screen w-full pointer-events-none" id="home">
            <Landing />
          </section>
          <section className="min-h-screen w-full pointer-events-none" id="about">
            <About />
          </section>
          <section className="min-h-screen w-full pointer-events-none" id="experience">
            <Experience />
          </section>
          <section className="min-h-screen w-full pointer-events-none" id="projects">
            <Projects />
          </section>
          <section className="min-h-screen w-full pointer-events-none" id="tech-stack">
            <TechStack />
          </section>
          <section className="w-full pointer-events-none" id="connect">
            <Connect />
          </section>
        </div>
      </div>
    </main>
  );
}

