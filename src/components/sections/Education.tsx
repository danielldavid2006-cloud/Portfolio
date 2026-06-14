"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { educationData, type EducationItem } from "@/data/portfolio-data";
import { FiBookOpen, FiBookmark, FiAward } from "react-icons/fi";

function EducationCard({ item, index }: { item: EducationItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  const coreCurriculum = [
    "Machine Learning & Pattern Recognition",
    "Deep Learning & Neural Architectures",
    "Natural Language Processing & Generative AI",
    "Database Systems & Big Data Engineering",
    "Computer Vision & FaceMesh Analytics",
    "RAG Pipelines & Prompt Optimization"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="max-w-3xl mx-auto"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card spotlight-card p-6 md:p-8 cursor-pointer select-none relative"
        style={{
          transition: "transform 0.15s ease-out, box-shadow 0.3s, border-color 0.3s",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="spotlight-glow" />

        {/* Ambient background light inside card */}
        <div className="absolute -right-12 -top-12 w-36 h-36 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Degree and Institution Details */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent/15 border border-accent/20">
                <FiBookOpen className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xs font-bold text-accent font-mono">
                {item.year}
              </span>
            </div>

            <h3 className="text-lg md:text-xl font-bold tracking-tight text-foreground font-display leading-tight">
              {item.degree}
            </h3>
            
            <p className="text-sm font-semibold text-accent-light font-display">
              {item.institution}
            </p>
            
            <p className="text-sm text-muted leading-relaxed font-sans">
              {item.description}
            </p>
          </div>

          {/* Grades and Core Curriculum */}
          <div className="md:col-span-5 space-y-4 md:border-l md:border-border/30 md:pl-6">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-muted/60 block mb-1 font-mono">
                Academic Standing
              </span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-500/10 text-green-400 border border-green-500/25 font-bold font-mono text-sm shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                <FiAward className="w-4 h-4 shrink-0" />
                {item.grade}
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-muted/60 block mb-2 font-mono">
                Specialized Coursework
              </span>
              <ul className="space-y-1.5">
                {coreCurriculum.map((course) => (
                  <li key={course} className="flex items-start gap-2 text-xs text-muted/90 font-sans">
                    <FiBookmark className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden">
      {/* Background Soft Aura */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-secondary/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Academic Infrastructure"
          subtitle="My formal educational credentials and core engineering curriculum"
        />

        <div className="mt-12 space-y-8">
          {educationData.map((item, i) => (
            <EducationCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
