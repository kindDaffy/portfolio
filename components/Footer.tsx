"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navigationLinks = [
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Tech Stack", id: "tech-stack" },
  { name: "Certificates", id: "certificates" },
  { name: "Connect", id: "connect" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/kindDaffy",
    icon: Github,
    external: true,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/daffaadriansyah/",
    icon: Linkedin,
    external: true,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/daffaadrn/",
    icon: Instagram,
    external: true,
  },
  {
    name: "Email",
    href: "mailto:daffaadrnn@gmail.com",
    icon: Mail,
    external: false,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (itemId: string) => {
    const element = document.getElementById(itemId);
    if (!element) return;

    const headerHeight = 72;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full border-t border-border/60 bg-background/80 backdrop-blur-md pointer-events-auto">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10"
        >
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-2xl font-bold font-heading tracking-tight hover:opacity-90 transition-opacity"
            >
              <span className="text-orange-500">Daffaadrn</span>
            </button>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Muhammad Daffa Aradhana Adriansyah — Full-Stack Developer &amp;
              Bachelor of Computer Science focused on building clean web
              applications and practical AI solutions.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Semarang, Indonesia • Open to opportunities &amp; collaborations
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {navigationLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Links */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h3>
            <p className="text-sm text-muted-foreground">
              Feel free to reach out via email or connect on social platforms.
            </p>
            <Link
              href="mailto:daffaadrnn@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
            >
              <Mail className="h-4 w-4 text-orange-500" />
              daffaadrnn@gmail.com
            </Link>

            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={social.name}
                    asChild
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 rounded-full border-border/70 hover:border-primary/40 hover:bg-primary/5"
                  >
                    <Link
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      aria-label={social.name}
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  </Button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} Muhammad Daffa Aradhana Adriansyah.
          </p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
