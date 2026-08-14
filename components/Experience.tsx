"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { MapPinIcon, BriefcaseIcon } from "lucide-react";
import Image from "next/image";

export default function Experience() {
  return (
    <div className="container mx-auto px-4 py-20 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 text-center pointer-events-auto"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Experience
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </motion.div>

      <div className="max-w-4xl mx-auto pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/3 relative min-h-[250px] md:min-h-full bg-muted flex items-center justify-center overflow-hidden">
                  <Image
                    src="/experience.jpg"
                    alt="Experience at PT. Sidorejo Makmur Sejahtera"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="w-full md:w-2/3 p-6 md:p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                      <BriefcaseIcon className="mr-1 h-3 w-3" /> Internship
                    </span>
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
                      <MapPinIcon className="mr-1 h-3 w-3" /> Onsite
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-2">Fullstack Developer Intern</h3>
                  <h4 className="text-lg text-primary mb-1">PT. Sidorejo Makmur Sejahtera</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-medium">
                    Jan 2025 - Mar 2025
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    Developed a full-stack e-commerce web application using Laravel, React.js, Inertia.js, and MySQL. Implemented payment gateway integration with Midtrans, built responsive user interfaces, and collaborated with the development team to deliver project requirements.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
