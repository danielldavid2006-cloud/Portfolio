"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { skillsData, type Skill } from "@/data/portfolio-data";
import { FiCode, FiCpu, FiBarChart2, FiGlobe, FiChevronRight } from "react-icons/fi";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: FiCode,
  brain: FiCpu,
  chart: FiBarChart2,
  globe: FiGlobe,
};

// Sub-technologies mapping for each skill to show related scope
const relatedTechMap: Record<string, string[]> = {
  "Python": ["Scripting", "Automation", "PyTorch", "APIs"],
  "SQL": ["Queries", "Optimization", "Joins", "DDL"],
  "MySQL": ["Relational DB", "Schema Design", "DML"],
  "PostgreSQL": ["Relational DB", "JSONB Data", "PgVector"],
  "ChromaDB": ["Vector Embeddings", "RAG Systems", "Vector Indexing"],
  "Machine Learning": ["Supervised", "Unsupervised", "Regression", "Trees"],
  "Deep Learning": ["Neural Networks", "CNNs", "RNNs", "Transformers"],
  "NLP": ["Tokenization", "BERT", "Text Classification"],
  "Generative AI & LLMs": ["OpenAI APIs", "HuggingFace", "LangChain"],
  "Computer Vision": ["Object Detection", "FaceMesh", "Segmentation"],
  "RAG & Prompt Engineering": ["Vector Indexing", "System Prompts", "Few-Shot"],
  "Pandas & NumPy": ["DataFrames", "Matrix Ops", "Data Wrangling"],
  "Data Visualization": ["Dashboards", "Seaborn Visuals", "Charts"],
  "Matplotlib & Seaborn": ["Plotting", "Statistical Charts", "Custom Styling"],
  "Statistical Analysis & EDA": ["Hypothesis Testing", "Correlation", "Outliers"],
  "Power BI & Tableau": ["DAX Modeling", "KPI Cards", "Reports"],
  "HTML / CSS / JavaScript": ["ES6+ Scripts", "Responsive Layouts", "Flexbox/Grid"],
  "React.js": ["Components", "Hooks", "Context API", "State"],
  "FastAPI & Streamlit": ["REST APIs", "Interactive UI", "Endpoints"],
  "TensorFlow & Keras": ["Model Training", "TF.js", "Sequential Model"],
  "Scikit-learn & NLTK": ["Classification", "Preprocessing", "N-grams"],
  "Git & GitHub": ["Version Control", "Pull Requests", "CI/CD Actions"]
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  const getExperienceLevel = (level: number) => {
    if (level >= 90) return "Expert";
    if (level >= 80) return "Advanced";
    if (level >= 70) return "Intermediate";
    return "Familiar";
  };

  const activeCategory = skillsData[activeTab] || skillsData[0];
  const ActiveIcon = iconMap[activeCategory.icon] || FiCode;

  return (
    <section id="skills" className="relative overflow-hidden">
      {/* Background Accent Blur */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-accent/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent-secondary/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Neural Architectures & Stack"
          subtitle="A classification of algorithms, frameworks, and engineering disciplines in my workspace"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-6">
          
          {/* Left Side: Sidebar navigation tabs */}
          <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none snap-x w-full">
            {skillsData.map((category, index) => {
              const Icon = iconMap[category.icon] || FiCode;
              const isActive = activeTab === index;

              return (
                <button
                  key={category.title}
                  onClick={() => setActiveTab(index)}
                  className={`w-[280px] lg:w-full flex-shrink-0 snap-center flex items-center justify-between p-4 rounded-xl transition-all duration-300 border text-left group relative overflow-hidden cursor-pointer ${
                    isActive
                      ? "bg-surface/80 border-accent/40 shadow-[0_0_20px_rgba(0,242,254,0.08)]"
                      : "bg-surface/30 border-border/10 hover:border-accent-light/30 hover:bg-surface/50"
                  }`}
                >
                  {/* Left animated border highlight */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <div className="flex items-center gap-3.5 relative z-10">
                    <div className={`p-2.5 rounded-lg border transition-colors duration-300 ${
                      isActive
                        ? "bg-accent/15 border-accent/30 text-accent"
                        : "bg-surface border-border/20 text-muted group-hover:text-foreground"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className={`text-sm font-semibold tracking-tight block transition-colors duration-300 ${
                        isActive ? "text-foreground font-bold" : "text-muted group-hover:text-foreground"
                      }`}>
                        {category.title}
                      </span>
                      <span className="text-[10px] text-muted/50 font-mono block mt-0.5">
                        {category.skills.length} Expertise Areas
                      </span>
                    </div>
                  </div>

                  <FiChevronRight className={`w-4 h-4 hidden lg:block text-muted/30 transition-all duration-300 ${
                    isActive ? "translate-x-1 text-accent opacity-100" : "group-hover:translate-x-0.5 group-hover:opacity-75"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Side: Skills Details HUD panel */}
          <div className="lg:col-span-8 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="glass-card p-6 md:p-8 min-h-[480px] flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 border-b border-border/10 pb-5 mb-8">
                    <div className="p-3 rounded-xl bg-accent-secondary/15 border border-accent-secondary/25 text-accent-light">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-display text-foreground tracking-tight">
                        {activeCategory.title}
                      </h3>
                      <p className="text-xs text-muted/60 mt-0.5">
                        Core technical competencies and framework proficiency
                      </p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {activeCategory.skills.map((skill, index) => {
                      const levelText = getExperienceLevel(skill.level);
                      const relatedTechs = relatedTechMap[skill.name] || ["Frameworks", "Libraries"];

                      return (
                        <div
                          key={skill.name}
                          className="space-y-3 p-4 rounded-xl bg-surface/20 border border-border/10 hover:bg-surface/40 hover:border-accent/15 transition-all duration-300 group"
                        >
                          {/* Skill Info */}
                          <div className="flex justify-between items-baseline">
                            <span className="text-sm font-bold text-foreground tracking-tight font-display">
                              {skill.name}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className={`text-[9px] px-2 py-0.5 rounded-full font-semibold border ${
                                levelText === "Expert" ? "bg-accent/10 text-accent border-accent/20" :
                                levelText === "Advanced" ? "bg-accent-light/10 text-accent-light border-accent-light/20" :
                                "bg-accent-secondary/10 text-accent-secondary border-accent-secondary/20"
                              }`}>
                                {levelText}
                              </span>
                              <span className="text-[11px] font-mono font-bold text-muted/80">
                                {skill.level}%
                              </span>
                            </div>
                          </div>

                          {/* Glowing Progress Ribbon */}
                          <div className="h-1.5 w-full rounded-full bg-[#03050f] border border-border/10 overflow-hidden relative">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
                              className="h-full bg-gradient-to-r from-accent via-accent-light to-accent-secondary relative rounded-full"
                            >
                              {/* Pulsing leading indicator tag */}
                              <div className="absolute right-0 top-0 bottom-0 w-2 bg-white shadow-[0_0_8px_#fff,0_0_15px_#00f2fe]" />
                            </motion.div>
                          </div>

                          {/* Scope / Sub-technologies */}
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {relatedTechs.map((tech) => (
                              <span
                                key={tech}
                                className="text-[9px] px-2 py-0.5 rounded bg-surface border border-border/10 text-foreground/70 font-mono hover:text-accent hover:border-accent/30 transition-all duration-200 cursor-default"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="text-[10px] text-muted/40 font-mono text-right mt-8 pt-4 border-t border-border/5">
                  SYSTEM STATUS: ONLINE // METRIC ACCURACY VERIFIED
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>


    </section>
  );
}
