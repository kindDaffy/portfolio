"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import Link from "next/link";

export default function Connect() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-[60vh] flex flex-col justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 text-center pointer-events-auto"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Let&apos;s Connect
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </motion.div>

      <motion.div
        className="text-center text-muted-foreground max-w-2xl mx-auto space-y-6 pointer-events-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <p className="text-lg mb-8">
          Whether you have a question or just want to say hi, my inbox is always open.
        </p>

        <div className="pt-4">
          <Link href="mailto:daffaadrnn@gmail.com">
            <Button size="lg" className="group">
              <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              Say Hello
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
