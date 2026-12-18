"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Code2, Database, Layers, Server } from "lucide-react";
import StackIcon from "tech-stack-icons";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type TechCategory = "Frontend" | "Backend" | "Database & Tools";
type FilterOption = "All" | TechCategory;

interface TechItem {
  name: string;
  icon: string;
  color: string;
  darkColor?: string;
  category: TechCategory;
  role: string;
}

const techStack: TechItem[] = [
  {
    name: "JavaScript",
    icon: "js",
    color: "#F7DF1E",
    category: "Frontend",
    role: "Language",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    color: "#3178C6",
    category: "Frontend",
    role: "Typed JS",
  },
  {
    name: "React",
    icon: "react",
    color: "#61DAFB",
    category: "Frontend",
    role: "UI Library",
  },
  {
    name: "Next.js",
    icon: "nextjs2",
    color: "#18181B",
    darkColor: "#FFFFFF",
    category: "Frontend",
    role: "React Framework",
  },
  {
    name: "HTML",
    icon: "html5",
    color: "#E34F26",
    category: "Frontend",
    role: "Markup",
  },
  {
    name: "CSS",
    icon: "css3",
    color: "#1572B6",
    category: "Frontend",
    role: "Styling",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    color: "#06B6D4",
    category: "Frontend",
    role: "Utility CSS",
  },
  {
    name: "Node.js",
    icon: "nodejs",
    color: "#339933",
    category: "Backend",
    role: "JS Runtime",
  },
  {
    name: "PHP",
    icon: "php",
    color: "#777BB4",
    category: "Backend",
    role: "Server-Side",
  },
  {
    name: "Laravel",
    icon: "laravel",
    color: "#FF2D20",
    category: "Backend",
    role: "Web Framework",
  },
  {
    name: "Python",
    icon: "python",
    color: "#3776AB",
    category: "Backend",
    role: "AI & Scripting",
  },
  {
    name: "MySQL",
    icon: "mysql",
    color: "#4479A1",
    category: "Database & Tools",
    role: "Relational DB",
  },
  {
    name: "Git",
    icon: "git",
    color: "#F05032",
    category: "Database & Tools",
    role: "Version Control",
  },
];

const filterOptions: FilterOption[] = [
  "All",
  "Frontend",
  "Backend",
  "Database & Tools",
];

const categoryMeta: Record<
  TechCategory,
  {
    subtitle: string;
    bentoSpan: string;
    gridCols: string;
    filteredGridCols: string;
    icon: typeof Code2;
  }
> = {
  Frontend: {
    subtitle: "Interfaces, design systems & client-side architecture",
    bentoSpan: "lg:col-span-12",
    gridCols: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7",
    filteredGridCols: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7",
    icon: Code2,
  },
  Backend: {
    subtitle: "APIs, business logic & AI model integration",
    bentoSpan: "lg:col-span-8",
    gridCols: "grid-cols-2 sm:grid-cols-4",
    filteredGridCols: "grid-cols-2 sm:grid-cols-4",
    icon: Server,
  },
  "Database & Tools": {
    subtitle: "Data persistence & collaborative workflows",
    bentoSpan: "lg:col-span-4",
    gridCols: "grid-cols-2",
    filteredGridCols: "grid-cols-2 max-w-lg mx-auto",
    icon: Database,
  },
};

export default function TechStack() {
  const { ref, controls, initial } = useScrollAnimation();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const iconVariant = isDark ? "dark" : "light";

  const visibleCategories: TechCategory[] =
    activeFilter === "All"
      ? ["Frontend", "Backend", "Database & Tools"]
      : [activeFilter];

  return (
    <div className="container mx-auto px-4 py-20 pointer-events-none">
      <motion.div
        ref={ref}
        initial={initial}
        animate={controls}
        transition={{ duration: 0.5 }}
        className="space-y-10 pointer-events-auto max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold">My Tech Stack</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Filter Tabs + Live Tech Spotlight */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filterOptions.map((option) => {
              const isActive = activeFilter === option;
              const count =
                option === "All"
                  ? techStack.length
                  : techStack.filter((t) => t.category === option).length;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground border border-primary/15 bg-background/50 backdrop-blur-sm"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTechFilter"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-primary shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {option}
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle interactive readout */}
          {/* <div className="h-7 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {activeTech ? (
                <motion.div
                  key={activeTech.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 backdrop-blur-sm px-3.5 py-1 text-xs"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        isDark && activeTech.darkColor
                          ? activeTech.darkColor
                          : activeTech.color,
                    }}
                  />
                  <span className="font-semibold text-foreground">
                    {activeTech.name}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">
                    {activeTech.role}
                  </span>
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-muted-foreground/80 flex items-center gap-1.5"
                >
                  <Layers className="h-3.5 w-3.5 text-orange-500" />
                  Hover or tap any technology to inspect its role
                </motion.p>
              )}
            </AnimatePresence>
          </div> */}
        </div>

        {/* Bento Grid Panels */}
        <motion.div
          layout
          className={`grid grid-cols-1 ${
            activeFilter === "All" ? "lg:grid-cols-12" : ""
          } gap-6`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const meta = categoryMeta[category];
              const CategoryIcon = meta.icon;
              const items = techStack.filter((t) => t.category === category);

              return (
                <motion.div
                  key={category}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className={`${
                    activeFilter === "All" ? meta.bentoSpan : "w-full"
                  } rounded-2xl border border-border/60 bg-background/55 dark:bg-zinc-900/40 backdrop-blur-md p-5 md:p-6 shadow-sm`}
                >
                  {/* Panel Header */}
                  <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base md:text-lg font-semibold leading-tight">
                          {category}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {meta.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-full shrink-0">
                      {items.length} tools
                    </span>
                  </div>

                  {/* Tech Tiles */}
                  <div
                    className={`grid ${
                      activeFilter === "All"
                        ? meta.gridCols
                        : meta.filteredGridCols
                    } gap-3.5`}
                  >
                    {items.map((tech) => {
                      const glowColor =
                        isDark && tech.darkColor ? tech.darkColor : tech.color;
                      const isSelected = activeTech?.name === tech.name;

                      return (
                        <motion.button
                          key={tech.name}
                          type="button"
                          whileHover={{ y: -4 }}
                          whileTap={{ scale: 0.98 }}
                          onHoverStart={() => setActiveTech(tech)}
                          onHoverEnd={() => setActiveTech(null)}
                          onClick={() =>
                            setActiveTech((prev) =>
                              prev?.name === tech.name ? null : tech
                            )
                          }
                          className={`group relative flex flex-col items-center justify-center rounded-xl border p-4 h-32 text-center transition-all duration-300 overflow-hidden bg-background/60 dark:bg-zinc-950/50 ${
                            isSelected
                              ? "border-primary/40 shadow-md"
                              : "border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                          }`}
                        >
                          {/* Subtle brand-colored ambient radial glow on hover */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                              background: `radial-gradient(circle at 50% 35%, ${glowColor}22, transparent 72%)`,
                            }}
                          />

                          {/* Top hairline accent on hover */}
                          <div
                            aria-hidden="true"
                            className="absolute top-0 inset-x-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{
                              background: `linear-gradient(to right, transparent, ${glowColor}90, transparent)`,
                            }}
                          />

                          <div className="relative z-10 w-10 h-10 mb-2.5 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                            <StackIcon
                              name={tech.icon}
                              variant={iconVariant}
                              className="w-full h-full"
                            />
                          </div>

                          <p className="relative z-10 text-sm font-semibold leading-tight group-hover:text-foreground transition-colors">
                            {tech.name}
                          </p>
                          <p className="relative z-10 text-[11px] text-muted-foreground mt-1">
                            {tech.role}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
