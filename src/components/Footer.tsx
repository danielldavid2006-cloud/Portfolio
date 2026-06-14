"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio-data";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: "GitHub" },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: FiMail, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <footer className="relative border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="text-lg font-bold gradient-text"
            whileHover={{ scale: 1.05 }}
          >
            &lt;{personalInfo.name} /&gt;
          </motion.a>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-border text-muted hover:text-accent hover:border-accent transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted flex items-center gap-1">
            © {currentYear} Made with{" "}
            <FiHeart className="w-3.5 h-3.5 text-red-400 inline" /> by{" "}
            {personalInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
