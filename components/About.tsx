"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LinkedinIcon, FileDown } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";

export default function About() {
  const { ref, controls, initial } = useScrollAnimation();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="about"
      className="min-h-[90vh] flex items-center justify-center bg-background dark:bg-black"
    >
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={initial}
          animate={controls}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto"
        >
          {/* Profile Picture with Hover Effects */}
          <div className="md:w-1/2 flex justify-center">
            <motion.div
              className="relative w-40 h-40 md:w-80 md:h-80"
              whileHover={{ scale: 1.1 }}
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className={`absolute inset-0 rounded-full ${isHovered ? "bg-green-500/50" : "bg-transparent"
                  }`}
                style={{
                  boxShadow: isHovered
                    ? "0 0 40px rgba(0, 123, 255, 0.7)"
                    : "none",
                  transition:
                    "box-shadow 0.5s ease, background-color 0.5s ease",
                }}
              />
              <Image
                src="/profile.png"
                alt="profile"
                fill
                className="rounded-full object-cover shadow-lg"
                priority
              />
            </motion.div>
          </div>

          {/* About Section */}
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold">About Me</h2>
            <div className="space-y-4 text-base md:text-lg">
              <p>
                Hi! I'm Muhammad Daffa Aradhana Adriansyah, a fresh graduate in Computer Science from Diponegoro University. I have experience developing full-stack web applications using Laravel, React.js, and MySQL, as well as building computer vision solutions with Python, YOLOv11, and Streamlit. I'm passionate about software engineering, data, and AI, and I'm eager to contribute, learn, and grow through real-world projects.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}