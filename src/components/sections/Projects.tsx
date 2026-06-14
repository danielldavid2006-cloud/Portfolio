"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { projectsData, type Project } from "@/data/portfolio-data";
import { FiGithub, FiExternalLink } from "react-icons/fi";

type FilterCategory = "all" | "ai-ml" | "web" | "data-analytics";

const filterTabs: { label: string; value: FilterCategory }[] = [
  { label: "All Systems", value: "all" },
  { label: "AI & Neural Nets", value: "ai-ml" },
  { label: "Web Core", value: "web" },
  { label: "Data Analytics", value: "data-analytics" },
];

function TiltCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Set CSS variables for spotlight effect
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    // 3D perspective rotation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6; // Max 6deg tilt
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card spotlight-card gradient-border-animated overflow-hidden group flex flex-col h-full"
      style={{
        transition: "transform 0.15s ease-out, box-shadow 0.3s, border-color 0.3s",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Spotlight cursor glow overlay */}
      <div className="spotlight-glow" />

      {/* Image Preview Container */}
      <div className="relative h-52 bg-slate-950 overflow-hidden border-b border-border/25">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
        />
        {/* Ambient Dark Gradient Vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-90" />
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col justify-between flex-grow relative z-10">
        <div>
          <h3 className="text-md font-bold mb-2 tracking-tight group-hover:text-accent transition-colors font-display text-foreground">
            {project.title}
          </h3>
          <p className="text-xs text-muted/95 mb-5 font-sans leading-relaxed">
            {project.description}
          </p>
        </div>

        <div>
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-badge font-mono text-[9.5px]">
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-accent transition-colors py-1 font-mono"
            >
              <FiGithub className="w-4 h-4" />
              Source Code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-accent-light transition-colors py-1 font-mono"
              >
                <FiExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative overflow-hidden">
      {/* Background radial soft aura glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-light/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent-secondary/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Engineered Systems"
          subtitle="A catalog of machine learning architectures, chatbots, and full-stack software"
        />

        {/* Filter Toggles */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`filter-tab font-mono tracking-wide text-xs px-4 py-2 ${
                filter === tab.value ? "active shadow-[0_0_15px_rgba(0,242,254,0.15)]" : ""
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Project responsive grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
