"use client";

import { motion } from "framer-motion";

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen flex flex-col justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 text-center pointer-events-auto"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Projects
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </motion.div>

      <div className="text-center text-muted-foreground max-w-2xl mx-auto pointer-events-auto">
        <p className="mb-4">
          Awesome projects are currently brewing.
        </p>
        <div className="p-12 border border-dashed rounded-lg bg-card/30 flex items-center justify-center">
          <span className="text-lg opacity-50">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}
