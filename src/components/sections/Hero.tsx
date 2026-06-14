"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalInfo } from "@/data/portfolio-data";
import { FiDownload, FiMail, FiArrowRight } from "react-icons/fi";
import { SiPython, SiPytorch, SiTensorflow, SiReact, SiFastapi, SiPostgresql } from "react-icons/si";

// Particle background drawn on canvas - Interactive Neural Net
function InteractiveNeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();

    interface Particle {
      x: number;
      y: number;
      ox: number; // Original x
      oy: number; // Original y
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }

    const particles: Particle[] = [];
    const count = Math.min(100, Math.floor((canvas.width * canvas.height) / 10000));

    const colors = [
      "rgba(0, 242, 254, ",   // Cyan
      "rgba(79, 172, 254, ",   // Electric Blue
      "rgba(127, 86, 217, ",   // Purple
    ];

    for (let i = 0; i < count; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      particles.push({
        x,
        y,
        ox: x,
        oy: y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.15,
      });
    }

    let animFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mActive = mouseRef.current.active;

      particles.forEach((p, i) => {
        // Constant drift
        p.x += p.vx;
        p.y += p.vy;

        // Mouse interaction: push away slightly
        if (mActive) {
          const dxM = p.x - mx;
          const dyM = p.y - my;
          const distM = Math.sqrt(dxM * dxM + dyM * dyM);
          if (distM < 160) {
            const force = (160 - distM) / 160;
            // Push away
            p.x += (dxM / distM) * force * 2;
            p.y += (dyM / distM) * force * 2;
          }
        }

        // Boundary checks
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Limit range from original position to avoid drifting completely away
        const dxO = p.x - p.ox;
        const dyO = p.y - p.oy;
        const distO = Math.sqrt(dxO * dxO + dyO * dyO);
        if (distO > 200) {
          p.x = p.ox;
          p.y = p.oy;
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Connect node to mouse if close
        if (mActive) {
          const dxMouse = p.x - mx;
          const dyMouse = p.y - my;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
          if (distMouse < 180) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(0, 242, 254, ${0.12 * (1 - distMouse / 180)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Draw connections between nodes
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(127, 86, 217, ${0.1 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      resizeCanvas();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const cleanup = animate();
    return cleanup;
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-70"
    />
  );
}

// Floating Tech Badge component
function FloatingTechBadge({ icon: Icon, label, className, delay = 0 }: { icon: React.ComponentType<{ className?: string }>; label: string; className: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay }}
      className={`absolute glass flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-accent/20 shadow-lg select-none cursor-default hover:border-accent hover:scale-105 transition-all z-20 ${className}`}
    >
      <Icon className="w-4 h-4 text-accent" />
      <span className="text-xs font-semibold text-foreground/90 font-display">{label}</span>
    </motion.div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax/Tilt effect values based on mouse relative coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 lg:py-0"
    >
      <InteractiveNeuralBackground />

      {/* Decorative Aurora Glow Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-accent/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] bg-accent-secondary/6 rounded-full blur-[160px] pointer-events-none" />

      <div className="section-container relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Professional pitch */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Welcome Tag */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-accent/20 bg-surface text-accent backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Intelligence Systems Architect
            </span>
          </motion.div>

          {/* Name Display */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4 tracking-tight"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text font-display glow-text block mt-1">
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted/90 max-w-xl mb-6 font-sans leading-relaxed"
          >
            I design and train high-performance deep learning models, RAG pipelines, and intelligent interfaces to solve complex analytical problems.
          </motion.p>

          {/* Typing Animation roles */}
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-2xl font-mono mb-10 h-10 flex items-center"
          >
            <span className="text-accent mr-2 font-bold">&gt;_</span>
            <TypeAnimation
              sequence={personalInfo.roles.flatMap((role) => [role, 2200])}
              wrapper="span"
              speed={55}
              repeat={Infinity}
              className="gradient-text font-semibold"
            />
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary"
            >
              <span>Explore Systems</span>
              <FiArrowRight className="w-4 h-4 ml-1" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              className="btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiDownload className="w-4 h-4" />
              Resume.pdf
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-secondary text-muted hover:text-foreground"
            >
              <FiMail className="w-4 h-4" />
              Connect
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Large Hologram portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          {/* Parallax outer bounding area */}
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] flex items-center justify-center cursor-pointer select-none"
          >
            {/* Hologram Rings */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Ring 1 - Outermost dashed */}
              <svg className="absolute w-[112%] h-[112%] hologram-ring-1 opacity-20 text-accent" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4,8" />
              </svg>
              {/* Ring 2 - Tech HUD lines */}
              <svg className="absolute w-[105%] h-[105%] hologram-ring-2 opacity-35 text-accent-light" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="30,15,5,15,40,20" />
                <path d="M 50,2 A 48,48 0 0,1 98,50" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.5" />
              </svg>
              {/* Ring 3 - Innermost solid/glow */}
              <svg className="absolute w-[98%] h-[98%] hologram-ring-3 opacity-40 text-accent" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.3" />
                <circle cx="50" cy="50" r="44.5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8,60" />
              </svg>
            </div>

            {/* Glowing avatar frame */}
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-accent via-accent-light to-accent-secondary p-[2.5px] shadow-[0_0_50px_rgba(0,242,254,0.25)] hologram-container overflow-hidden">
              <div className="w-full h-full rounded-full bg-[#050816] flex items-center justify-center overflow-hidden relative">
                {/* Profile image with subtle futuristic visual overlays */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/avatar.jpg"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-center opacity-85 hover:scale-105 transition-transform duration-700"
                />
                
                {/* Ambient glow in image frame */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/15 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Floating Tech Icons on Parallax field */}
            <FloatingTechBadge icon={SiPython} label="Python" className="top-[5%] -left-[10%] animate-float" delay={0.3} />
            <FloatingTechBadge icon={SiPytorch} label="PyTorch" className="top-[60%] -left-[18%] animate-float-delayed" delay={0.4} />
            <FloatingTechBadge icon={SiTensorflow} label="TensorFlow" className="bottom-[5%] left-[12%] animate-float" delay={0.5} />
            <FloatingTechBadge icon={SiFastapi} label="FastAPI" className="top-[18%] -right-[12%] animate-float-delayed" delay={0.6} />
            <FloatingTechBadge icon={SiReact} label="React.js" className="bottom-[20%] -right-[15%] animate-float" delay={0.7} />
            <FloatingTechBadge icon={SiPostgresql} label="PostgreSQL" className="top-[80%] right-[10%] animate-float-delayed" delay={0.8} />

          </motion.div>
        </motion.div>

      </div>

      {/* Floating Ambient Grid / Matrix particles */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,242,254,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,242,254,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
    </section>
  );
}
