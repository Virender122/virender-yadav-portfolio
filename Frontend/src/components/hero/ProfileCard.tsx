import type { PointerEvent } from "react";
import { Cpu, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { motion, useMotionValue } from "motion/react";
import { portfolioData } from "../../data/portfolioData";

interface ProfileCardProps {
  onNavClick: (section: string) => void;
}

/** Right column: profile and contact information over the hero background. */
export default function ProfileCard({ onNavClick }: ProfileCardProps) {
  const { name, role, email, phone, location, linkedIn, gitHub } = portfolioData;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="group relative flex min-h-[640px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-cyber-bg-secondary/65 shadow-2xl backdrop-blur-md transition-[border-color] duration-300 hover:border-cyber-cyan/40 lg:col-span-5"
    >
      {/* Top badge */}
      <div className="relative z-10 p-6 sm:p-8">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyber-cyan/30 bg-cyber-bg-primary/60 px-3 py-1.5 backdrop-blur-md">
          <Cpu className="h-4 w-4 animate-spin-slow text-cyber-cyan" />
          <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-cyber-cyan sm:text-xs">
            Open to Full-time Roles
          </span>
        </div>
      </div>

      {/* Profile content */}
      <div className="relative z-10 space-y-4 p-6 text-left sm:p-8">
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
              {name}
            </span>
          </h1>
          <h2 className="font-display text-sm font-semibold tracking-wide text-text-secondary sm:text-base">{role}</h2>
          <p className="font-sans text-xs leading-relaxed text-text-secondary sm:text-sm">
            Building scalable web apps with React, Node.js, MongoDB & AWS.
          </p>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-3 font-mono text-xs text-text-secondary">
          <div className="flex items-center gap-2">
            <Mail className="h-3 w-3 flex-shrink-0 text-cyber-cyan" />
            <a href={`mailto:${email}`} className="truncate transition-colors hover:text-white">
              {email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3 flex-shrink-0 text-cyber-purple" />
            <a href={`tel:${phone}`} className="transition-colors hover:text-white">
              +91 {phone}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 flex-shrink-0 text-cyber-lime" />
            <span>{location}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 sm:flex-nowrap">
          <button
            onClick={() => onNavClick("projects")}
            className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple px-4 py-2.5 font-display text-sm font-bold text-on-accent shadow-neon-cyan transition-all duration-300 hover:scale-[1.02] hover:shadow-neon-purple active:scale-[0.98]"
          >
            View Projects
          </button>
          <button
            onClick={() => onNavClick("contact")}
            className="flex-1 cursor-pointer rounded-xl border border-white/15 bg-cyber-bg-primary/40 px-4 py-2.5 font-display text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-cyber-cyan/50 hover:bg-white/5"
          >
            Contact Me
          </button>
          <div className="flex items-center gap-2">
            <a
              href={linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-cyber-bg-secondary/80 text-text-secondary transition-all duration-300 hover:border-cyber-cyan/60 hover:text-cyber-cyan"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={gitHub}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-cyber-bg-secondary/80 text-text-secondary transition-all duration-300 hover:border-cyber-purple/60 hover:text-cyber-purple"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
