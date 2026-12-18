"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Landing from "@/components/Landing";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Certificates from "@/components/Certificates";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { ElegantBackground } from "@/components/ui/elegant-background";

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
      {/* Fixed global ambient background layer */}
      <ElegantBackground />

      <div className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
          <Header />
        </div>
        <div className="relative">
          {/* Home / Hero */}
          <section
            className="relative min-h-screen w-full pointer-events-none overflow-hidden"
            id="home"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_42%,rgba(249,115,22,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_42%,rgba(249,115,22,0.15),transparent_70%)]"
            />
            <div className="relative z-10">
              <Landing />
            </div>
          </section>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-border/70 to-transparent" />

          {/* About */}
          <section
            className="relative min-h-screen w-full pointer-events-none overflow-hidden bg-muted/35 dark:bg-zinc-950/55 backdrop-blur-[2px]"
            id="about"
          >
            <div
              aria-hidden="true"
              className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-orange-500/10 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-amber-500/10 blur-[100px]"
            />
            <div className="relative z-10">
              <About />
            </div>
          </section>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-border/70 to-transparent" />

          {/* Experience */}
          <section
            className="relative min-h-screen w-full pointer-events-none overflow-hidden bg-gradient-to-b from-transparent via-sky-500/[0.03] to-transparent dark:via-indigo-500/[0.06]"
            id="experience"
          >
            <div
              aria-hidden="true"
              className="absolute right-1/4 top-16 h-72 w-72 rounded-full bg-sky-500/10 dark:bg-indigo-500/12 blur-[110px]"
            />
            <div className="relative z-10">
              <Experience />
            </div>
          </section>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-border/70 to-transparent" />

          {/* Projects */}
          <section
            className="relative min-h-screen w-full pointer-events-none overflow-hidden bg-muted/30 dark:bg-zinc-900/40 backdrop-blur-[2px]"
            id="projects"
          >
            <div
              aria-hidden="true"
              className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]"
            />
            <div className="relative z-10">
              <Projects />
            </div>
          </section>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-border/70 to-transparent" />

          {/* Tech Stack */}
          <section
            className="relative min-h-screen w-full pointer-events-none overflow-hidden bg-gradient-to-b from-transparent via-cyan-500/[0.03] to-transparent dark:via-cyan-500/[0.05]"
            id="tech-stack"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(6,182,212,0.07),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(6,182,212,0.09),transparent_70%)]"
            />
            <div className="relative z-10">
              <TechStack />
            </div>
          </section>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-border/70 to-transparent" />

          {/* Certificates */}
          <section
            className="relative w-full pointer-events-none overflow-hidden bg-muted/35 dark:bg-zinc-950/55 backdrop-blur-[2px]"
            id="certificates"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 top-10 h-72 w-[36rem] rounded-full bg-amber-500/10 blur-[120px]"
            />
            <div className="relative z-10">
              <Certificates />
            </div>
          </section>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-border/70 to-transparent" />

          {/* Connect */}
          <section
            className="relative w-full pointer-events-none overflow-hidden"
            id="connect"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_55%,rgba(249,115,22,0.10),transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_60%_at_50%_55%,rgba(249,115,22,0.13),transparent_70%)]"
            />
            <div className="relative z-10">
              <Connect />
            </div>
          </section>
        </div>
        <Footer />
      </div>
    </main>
  );
}

