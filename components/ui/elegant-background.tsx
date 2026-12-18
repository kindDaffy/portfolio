"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export function ElegantBackground() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 25, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 25, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const spotlightBackground = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(249, 115, 22, 0.10), transparent 70%)`;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 dark:from-[#070709] dark:via-[#0a0b10] dark:to-[#07080c]"
    >
      {/* Subtle architectural dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, hsl(var(--foreground) / 0.16) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 40%, transparent 100%)",
        }}
      />

      {/* Ambient animated mesh orbs */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 22,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full bg-orange-500/12 dark:bg-orange-500/14 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 35, -25, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{
          duration: 26,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-sky-500/10 dark:bg-indigo-500/12 blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -20, 30, 0],
        }}
        transition={{
          duration: 28,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-amber-500/10 dark:bg-emerald-500/10 blur-[130px]"
      />

      {/* Interactive subtle cursor glow */}
      <motion.div
        className="hidden md:block absolute inset-0"
        style={{ background: spotlightBackground }}
      />
    </div>
  );
}
