"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12 md:mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-bold gradient-text inline-block mb-3">
        {title}
      </h2>
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="h-px w-8 bg-accent/40" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="h-px w-8 bg-accent/40" />
      </div>
      {subtitle && (
        <p className="text-muted text-sm md:text-base max-w-lg mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
