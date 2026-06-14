"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { experienceData, type TimelineItem } from "@/data/portfolio-data";
import { FiBriefcase, FiAward, FiBookOpen, FiStar } from "react-icons/fi";

const typeIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  internship: FiBriefcase,
  certification: FiAward,
  workshop: FiBookOpen,
  achievement: FiStar,
};

const typeColorMap: Record<string, string> = {
  internship: "bg-accent/15 text-accent border-accent/25",
  certification: "bg-accent-light/15 text-accent-light border-accent-light/25",
  workshop: "bg-accent-secondary/15 text-accent-light border-accent-secondary/25",
  achievement: "bg-purple-500/15 text-purple-400 border-purple-500/25",
};

const typeLabelMap: Record<string, string> = {
  internship: "Internship",
  certification: "Certification",
  workshop: "Workshop",
  achievement: "Honor",
};

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = typeIconMap[item.type] || FiBriefcase;
  const isLeft = index % 2 === 0;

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
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex items-start mb-12 md:mb-16 ${
        isLeft
          ? "md:flex-row md:pr-[calc(50%+2.5rem)] md:text-right"
          : "md:flex-row-reverse md:pl-[calc(50%+2.5rem)] md:text-left"
      } flex-row pl-12 md:pl-0`}
    >
      {/* Glow Timeline dot */}
      <div className="absolute left-5 md:left-1/2 w-4 h-4 rounded-full bg-accent border-2 border-background shadow-[0_0_12px_var(--accent)] -translate-x-1/2 top-7 z-15" />

      {/* Card body */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card spotlight-card p-6 w-full cursor-pointer select-none"
        style={{
          transition: "transform 0.15s ease-out, box-shadow 0.3s, border-color 0.3s",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="spotlight-glow" />
        
        <div className="relative z-10">
          <div
            className={`flex flex-wrap items-center gap-2 mb-3 ${
              isLeft ? "md:justify-end" : "md:justify-start"
            }`}
          >
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border font-mono ${typeColorMap[item.type]}`}
            >
              <Icon className="w-3 h-3" />
              {typeLabelMap[item.type]}
            </span>
            <span className="text-[11px] font-mono text-muted/80">{item.date}</span>
          </div>

          <h3 className="text-base font-bold tracking-tight text-foreground font-display mb-1">
            {item.title}
          </h3>
          <p className="text-sm font-semibold text-accent-light mb-3 font-display">{item.subtitle}</p>
          <p className="text-xs md:text-sm text-muted leading-relaxed font-sans">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/4 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Professional Journey"
          subtitle="My industry internships, enterprise deployments, and recognized achievements"
        />

        <div className="relative max-w-4xl mx-auto mt-16">
          {/* Vertical Center Track line */}
          <div className="absolute left-5 md:left-1/2 top-2 bottom-4 w-[2px] bg-gradient-to-b from-accent via-accent-secondary to-transparent md:-translate-x-1/2 shadow-[0_0_10px_rgba(0,242,254,0.15)]" />

          {experienceData.map((item, i) => (
            <TimelineCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
