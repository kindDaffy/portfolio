"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Image as ImageIcon,
  Layers,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type ProjectCategory = "All" | "Full-Stack" | "AI & Vision" | "Frontend";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  accentGradient: string;
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}

const projects: Project[] = [
  {
    id: "ecommerce-midtrans",
    title: "Penjualan SMS",
    subtitle: "PT. Sidorejo Makmur Sejahtera",
    category: "Full-Stack",
    year: "2025",
    description:
      "A full-stack e-commerce application featuring product catalog management, a shopping cart, order tracking, and integration with the Midtrans payment gateway for automated payments.",
    highlights: [
      "Real-time payment status via checkout and webhooks using Midtrans Snap",
      "Admin dashboard for managing products, stock, and transactions",
      "Responsive hybrid SPA rendering using Inertia.js and React",
    ],
    techStack: ["Laravel", "React", "Inertia.js", "MySQL", "Tailwind CSS"],
    metrics: [
      { label: "Architecture", value: "Monolith SPA" },
      { label: "Payment", value: "Midtrans API" },
      { label: "Database", value: "MySQL" },
    ],
    accentGradient: "from-orange-500/20 via-amber-500/10 to-transparent",
    image: "/projects/penjualan-sms.png",
    repoUrl: "https://github.com/kindDaffy/penjualansms",
  },
  {
    id: "poultryvision",
    title: "PoultryVision",
    subtitle: "Academic Project",
    category: "AI & Vision",
    year: "2026",
    description:
      "A Python-based computer vision web application utilizing YOLOv11 for rapid object detection—supporting both image uploads and camera streams—with visualization of confidence scores.",
    highlights: [
      "YOLOv11 model inference with interactive confidence threshold settings",
      "Statistical summary of the number of detected objects and export of annotation results",
      "Lightweight and easy-to-use interface based on Streamlit",
    ],
    techStack: ["Python", "YOLOv11", "Streamlit", "OpenCV"],
    metrics: [
      { label: "Model", value: "YOLOv11" },
      { label: "Interface", value: "Streamlit" },
      { label: "Mode", value: "Image & Stream" },
    ],
    accentGradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    image: "/projects/poultryvision.png",
  },
  {
    id: "siakam",
    title: "SiAKAM",
    subtitle: "Academic Project",
    category: "Full-Stack",
    year: "2023",
    description:
      "Student academic information system.",
    highlights: [
      "Features for Managing Student, Lecturer, Course, and Grade Data",
      "Study Results Card Printing Feature",
      "Study Plan Card Entry Feature",
    ],
    techStack: ["Laravel", "JavaScript", "MySQL", "CSS"],
    metrics: [
      { label: "Framework", value: "Laravel" },
      { label: "Language", value: "JavaScript" },
      { label: "Database", value: "MySQL" },
      { label: "UI", value: "CSS" },
    ],
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    image: "/projects/siakam.png",
    repoUrl: "https://github.com/kindDaffy/SiAKAM",
  },
  {
    id: "umkm",
    title: "UMKM Sibelis",
    subtitle: "Academic Project",
    category: "Full-Stack",
    year: "2025",
    description:
      "Sibelis Village MSME Website.",
    highlights: [
      "Feature for displaying MSME profiles and locations",
      "Feature for displaying products",
      "Feature for displaying news and images",
    ],
    techStack: ["Laravel", "JavaScript", "MySQL", "CSS"],
    metrics: [
      { label: "Framework", value: "Laravel" },
      { label: "Language", value: "JavaScript" },
      { label: "Database", value: "MySQL" },
      { label: "UI", value: "CSS" },
    ],
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    image: "/projects/umkm.png",
    repoUrl: "https://github.com/kindDaffy/umkmSibelis",
  },
];

const categories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI & Vision",
  // "Frontend",
];

function getCategoryIcon(category: Project["category"]) {
  switch (category) {
    case "Full-Stack":
      return <ShoppingBag className="h-5 w-5" />;
    case "AI & Vision":
      return <Cpu className="h-5 w-5" />;
    // case "Frontend":
    //   return <Code2 className="h-5 w-5" />;
  }
}

export default function Projects() {
  const { ref, controls, initial } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<"overview" | "highlights">(
    "overview"
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const openProjectModal = (project: Project) => {
    setModalTab("overview");
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  const navigateModalProject = useCallback(
    (direction: "prev" | "next") => {
      if (!selectedProject || filteredProjects.length === 0) return;
      const currentIndex = filteredProjects.findIndex(
        (p) => p.id === selectedProject.id
      );
      const safeIndex = currentIndex === -1 ? 0 : currentIndex;
      const nextIndex =
        direction === "next"
          ? (safeIndex + 1) % filteredProjects.length
          : (safeIndex - 1 + filteredProjects.length) % filteredProjects.length;
      setModalTab("overview");
      setSelectedProject(filteredProjects[nextIndex]);
    },
    [selectedProject, filteredProjects]
  );

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeProjectModal();
      } else if (e.key === "ArrowRight") {
        navigateModalProject("next");
      } else if (e.key === "ArrowLeft") {
        navigateModalProject("prev");
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, navigateModalProject]);

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen flex flex-col justify-center pointer-events-none">
      <motion.div
        ref={ref}
        initial={initial}
        animate={controls}
        transition={{ duration: 0.5 }}
        className="space-y-10 pointer-events-auto"
      >
        {/* Heading */}
        <div className="text-center space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold">Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore selected projects by category or click any card for an
            interactive breakdown
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground border border-primary/15 bg-background/50 backdrop-blur-sm"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-primary shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {category}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${isActive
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isHovered = hoveredId === project.id;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  className="group"
                >
                  <Card
                    role="button"
                    tabIndex={0}
                    onClick={() => openProjectModal(project)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openProjectModal(project);
                      }
                    }}
                    aria-label={`Lihat detail project ${project.title}`}
                    className="relative h-full flex flex-col justify-between overflow-hidden cursor-pointer border border-primary/10 bg-background/50 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {/* Mockup Preview Slot */}
                    <div
                      className={`relative h-48 w-full bg-gradient-to-br ${project.accentGradient} border-b border-primary/10 overflow-hidden`}
                    >
                      {project.image && !failedImages[project.id] ? (
                        <>
                          <img
                            src={project.image}
                            alt={`Mockup ${project.title}`}
                            onError={() => markImageFailed(project.id)}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/35 pointer-events-none"
                          />
                        </>
                      ) : (
                        <div className="h-full w-full p-4 pt-12 flex flex-col items-center justify-center text-center relative">
                          <motion.div
                            animate={{
                              scale: isHovered ? 1.08 : 1,
                              rotate: isHovered ? 3 : 0,
                            }}
                            transition={{ duration: 0.3 }}
                            className="absolute -right-4 -bottom-4 opacity-10 text-primary"
                          >
                            <Layers className="h-28 w-28" />
                          </motion.div>

                          <div className="relative z-10 flex flex-col items-center gap-1.5 rounded-lg border border-dashed border-primary/25 bg-background/60 backdrop-blur-sm px-4 py-3">
                            <ImageIcon className="h-5 w-5 text-muted-foreground" />
                            <span className="text-xs font-medium text-foreground/80">
                              Mockup Preview
                            </span>
                            <span className="text-[11px] font-mono text-muted-foreground">
                              {project.image || "/projects/mockup.png"}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Top Overlay Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/85 backdrop-blur-sm border border-primary/15 px-3 py-1 text-xs font-medium text-foreground shadow-sm">
                          {getCategoryIcon(project.category)}
                          {project.category}
                        </span>
                        <span className="text-xs font-mono text-foreground/90 bg-background/85 backdrop-blur-sm border border-primary/10 px-2 py-0.5 rounded-md shadow-sm">
                          {project.year}
                        </span>
                      </div>

                      {/* Bottom Subtitle */}
                      <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-center gap-1.5 text-xs font-medium">
                        <Sparkles className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                        <span
                          className={
                            project.image && !failedImages[project.id]
                              ? "text-white drop-shadow-sm"
                              : "text-muted-foreground"
                          }
                        >
                          {project.subtitle}
                        </span>
                      </div>
                    </div>

                    <CardHeader className="pb-3">
                      <CardTitle className="text-xl font-bold leading-snug group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4 flex-1">
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-foreground/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter className="pt-2 flex items-center justify-between gap-2 border-t border-border/40">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </span>

                      <div className="flex items-center gap-1.5">
                        {project.repoUrl && (
                          <Button
                            asChild
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`GitHub ${project.title}`}
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                        {project.demoUrl && (
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="h-8 text-xs"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Demo
                              <ExternalLink className="ml-1.5 h-3 w-3" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Interactive Project Detail Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeProjectModal}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 pointer-events-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl rounded-xl border border-border bg-background/95 shadow-2xl overflow-hidden"
                >
                  {/* Modal Header */}
                  <div
                    className={`relative p-5 md:p-6 bg-gradient-to-br ${selectedProject.accentGradient} border-b border-border`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-background/85 border border-primary/15 px-3 py-0.5 text-xs font-medium">
                            {getCategoryIcon(selectedProject.category)}
                            {selectedProject.category}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground">
                            {selectedProject.year}
                          </span>
                          <span className="text-xs text-orange-500 font-medium">
                            {selectedProject.subtitle}
                          </span>
                        </div>
                        <h3
                          id="project-modal-title"
                          className="text-xl md:text-2xl font-bold"
                        >
                          {selectedProject.title}
                        </h3>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={closeProjectModal}
                        aria-label="Tutup detail project"
                        className="rounded-full shrink-0 bg-background/60 hover:bg-background"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Interactive Tabs inside Modal */}
                  <div className="px-5 md:px-6 pt-4 border-b border-border flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setModalTab("overview")}
                      className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${modalTab === "overview"
                          ? "border-primary text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      Overview & Stack
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalTab("highlights")}
                      className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${modalTab === "highlights"
                          ? "border-primary text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      Key Highlights ({selectedProject.highlights.length})
                    </button>
                  </div>

                  {/* Modal Body */}
                  <div className="p-5 md:p-6 space-y-5 max-h-[65vh] overflow-y-auto">
                    {/* Mockup Showcase Frame */}
                    <div className="rounded-xl overflow-hidden border border-border bg-muted/35">
                      <div className="flex items-center justify-between px-3.5 py-2 border-b border-border/70 bg-muted/50">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-[11px] font-mono text-muted-foreground truncate max-w-[220px]">
                          {selectedProject.image || "/projects/mockup.png"}
                        </span>
                      </div>

                      {selectedProject.image &&
                        !failedImages[selectedProject.id] ? (
                        <div className="p-3 bg-muted/20 flex items-center justify-center">
                          <img
                            src={selectedProject.image}
                            alt={`Mockup ${selectedProject.title}`}
                            onError={() => markImageFailed(selectedProject.id)}
                            className="w-full max-h-72 rounded-md object-contain"
                          />
                        </div>
                      ) : (
                        <div className="py-10 px-4 text-center space-y-2">
                          <ImageIcon className="h-9 w-9 mx-auto text-muted-foreground/60" />
                          <p className="text-sm font-medium">
                            Mockup project belum dimasukkan
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Taruh gambar mockup di{" "}
                            <code className="px-1.5 py-0.5 rounded bg-muted font-mono">
                              public{selectedProject.image || "/projects/mockup.png"}
                            </code>
                          </p>
                        </div>
                      )}
                    </div>

                    <AnimatePresence mode="wait">
                      {modalTab === "overview" ? (
                        <motion.div
                          key="overview"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.15 }}
                          className="space-y-5"
                        >
                          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                            {selectedProject.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {selectedProject.metrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="rounded-lg border border-border bg-muted/30 p-3"
                              >
                                <p className="text-xs text-muted-foreground">
                                  {metric.label}
                                </p>
                                <p className="text-sm font-semibold mt-0.5">
                                  {metric.value}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              Tech Stack
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {selectedProject.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="highlights"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.15 }}
                          className="space-y-3"
                        >
                          {selectedProject.highlights.map((highlight, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-3 rounded-lg border border-border bg-muted/20 p-3.5"
                            >
                              <CheckCircle2 className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                              <p className="text-sm text-foreground/90 leading-relaxed">
                                {highlight}
                              </p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Modal Footer with Prev/Next & Links */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:px-6 border-t border-border bg-muted/20">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateModalProject("prev")}
                        aria-label="Project sebelumnya"
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Prev
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateModalProject("next")}
                        aria-label="Project berikutnya"
                      >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-2">
                      {selectedProject.repoUrl && (
                        <Button asChild variant="outline" size="sm">
                          <a
                            href={selectedProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FolderGit2 className="mr-2 h-4 w-4" />
                            Source Code
                          </a>
                        </Button>
                      )}
                      {selectedProject.demoUrl && (
                        <Button asChild size="sm">
                          <a
                            href={selectedProject.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live Demo
                            <ExternalLink className="ml-2 h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
