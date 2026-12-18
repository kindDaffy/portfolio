"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  X,
  ZoomIn,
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

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  skills?: string[];
}

// Taruh file gambar sertifikat di folder public/certificates/ lalu sesuaikan properti `image`
const certificates: Certificate[] = [
  {
    title: "Alibaba Cloud Certified Associate (ACA) - Cloud Computing",
    issuer: "Alibaba Cloud",
    date: "28 Nov 2024 - Valid until Nov 2026",
    image: "/certificates/certificate-1.jpg",
    skills: ["Cloud Computing", "Databases", "Parallel Computing"],
  },
  {
    title: "Database Design",
    issuer: "Oracle Academy",
    date: "2025",
    image: "/certificates/certificate-2.jpg",
    skills: ["Oracle Database", "SQL", "MySQL"],
  },
  {
    title: "SQL(Basic)",
    issuer: "HackerRank",
    date: "2026",
    image: "/certificates/certificate-3.jpg",
    skills: ["SQL", "MySQL"],
  },
  {
    title: "SQL(Intermediate)",
    issuer: "HackerRank",
    date: "2026",
    image: "/certificates/certificate-4.jpg",
    skills: ["SQL", "MySQL"],
  },
  {
    title: "Problem Solving(Basic)",
    issuer: "HackerRank",
    date: "2026",
    image: "/certificates/certificate-5.jpg",
    skills: ["Problem Solving"],
  },
];

export default function Certificates() {
  const { ref, controls, initial } = useScrollAnimation();
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [imageError, setImageError] = useState(false);

  const openModal = (cert: Certificate) => {
    setImageError(false);
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
  };

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 },
  };

  return (
    <div className="container mx-auto px-4 py-20 pointer-events-none">
      <motion.div
        ref={ref}
        initial={initial}
        animate={controls}
        transition={{ duration: 0.5 }}
        className="space-y-12 pointer-events-auto"
      >
        <div className="text-center space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold">Certificates</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Certifications and credentials I have earned
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={`${cert.title}-${index}`}
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group"
            >
              <Card
                role="button"
                tabIndex={0}
                onClick={() => openModal(cert)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(cert);
                  }
                }}
                aria-label={`Lihat sertifikat ${cert.title}`}
                className="h-full flex flex-col justify-between cursor-pointer border border-primary/10 bg-background/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Award className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center text-xs text-muted-foreground font-medium">
                        <Calendar className="mr-1.5 h-3.5 w-3.5" />
                        {cert.date}
                      </span>
                      <ZoomIn className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all" />
                    </div>
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold leading-snug group-hover:text-primary transition-colors">
                      {cert.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-foreground/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>

                <CardFooter className="pt-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors inline-flex items-center gap-1.5">
                    <ImageIcon className="h-3.5 w-3.5" />
                    Click to view certificate
                  </span>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeModal}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 pointer-events-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl rounded-xl border border-border bg-background/95 shadow-2xl overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4 p-4 md:p-5 border-b border-border">
                    <div>
                      <h3
                        id="certificate-modal-title"
                        className="text-lg md:text-xl font-bold"
                      >
                        {selectedCert.title}
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={closeModal}
                      aria-label="Tutup popup sertifikat"
                      className="rounded-full shrink-0 hover:bg-primary/10"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="p-4 md:p-6 bg-muted/30 flex items-center justify-center">
                    {selectedCert.image && !imageError ? (
                      <img
                        src={selectedCert.image}
                        alt={selectedCert.title}
                        onError={() => setImageError(true)}
                        className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-md"
                      />
                    ) : (
                      <div className="w-full py-16 px-6 rounded-lg border border-dashed border-border bg-background/60 text-center space-y-3">
                        <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground/60" />
                        <p className="text-sm font-medium">
                          Gambar sertifikat belum tersedia
                        </p>
                        <p className="text-xs text-muted-foreground max-w-md mx-auto">
                          Simpan gambar sertifikat di folder{" "}
                          <code className="px-1.5 py-0.5 rounded bg-muted font-mono">
                            public/certificates/
                          </code>{" "}
                          dan pastikan path{" "}
                          <code className="px-1.5 py-0.5 rounded bg-muted font-mono">
                            {selectedCert.image || "image"}
                          </code>{" "}
                          sesuai.
                        </p>
                      </div>
                    )}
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
