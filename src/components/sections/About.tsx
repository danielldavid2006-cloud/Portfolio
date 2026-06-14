"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { aboutData } from "@/data/portfolio-data";
import { useCountUp } from "@/hooks/useCountUp";
import { FiCpu, FiCompass, FiAward, FiStar } from "react-icons/fi";

function StatCard({
  label,
  value,
  suffix,
  index,
}: {
  label: string;
  value: number;
  suffix: string;
  index: number;
}) {
  const { count, ref } = useCountUp(value, 2000);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="glass-card spotlight-card p-6 text-center border-b-[3px] border-b-accent/40"
      style={{ transition: "transform 0.2s, border-color 0.3s" }}
    >
      <div className="spotlight-glow" />
      <div className="relative z-10">
        <div className="text-3xl md:text-4xl font-extrabold gradient-text font-display mb-1.5 glow-text">
          {count}
          {suffix}
        </div>
        <p className="text-xs font-semibold text-muted font-mono tracking-wide uppercase">{label}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-accent-secondary/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Profile & Objectives"
          subtitle="A summary of my engineering core mission and technical statistics"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Core Summary & Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Bio Card */}
            <div className="glass-card spotlight-card p-6 md:p-8 relative">
              <div className="spotlight-glow" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
                    <FiCpu className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground">Who I Am</h3>
                </div>
                <p className="text-sm md:text-base text-muted/95 leading-relaxed font-sans">
                  {aboutData.summary}
                </p>
              </div>
            </div>

            {/* Objective Card */}
            <div className="glass-card spotlight-card p-6 md:p-8 relative">
              <div className="spotlight-glow" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-accent-secondary/10 border border-accent-secondary/20">
                    <FiCompass className="w-5 h-5 text-accent-light" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground">Engineering Focus</h3>
                </div>
                <p className="text-sm md:text-base text-muted/95 leading-relaxed font-sans">
                  {aboutData.objective}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {aboutData.stats.map((stat, i) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  index={i}
                />
              ))}
            </div>

            {/* Quick Achievements Summary */}
            <div className="glass-card spotlight-card p-6 md:p-8 relative overflow-hidden">
              <div className="spotlight-glow" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
                    <FiAward className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground">Hackathon & Awards</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FiStar className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground font-display">StartupTN Tenkasi Hackathon</h4>
                      <p className="text-xs text-muted/80 mt-0.5">Top 30 team placement out of 300+ entries. Awarded Special Mention by District Revenue Officer.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FiStar className="w-4 h-4 text-accent-light mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground font-display">Chatbot Systems Specialist</h4>
                      <p className="text-xs text-muted/80 mt-0.5">Built contextual RAG pipelines normalizing multiple data formats under QIBR Tech.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
