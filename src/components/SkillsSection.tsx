"use client";

import type { MouseEvent } from "react";
import { motion, type Variants } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function handleSkillMouseMove(event: MouseEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="03"
          command="systemctl status technical-capabilities.service"
          title="Stack & Competencias Técnicas"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {skillCategories.map((mod) => {
            const CategoryIcon = mod.icon;

            return (
              <motion.div
                key={mod.category}
                variants={item}
                className="flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-black/40 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              >
                <div className="flex flex-col border-b border-neutral-800 bg-neutral-900/90 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <CategoryIcon className="h-4 w-4 text-emerald-400" />
                    <span className="font-mono text-sm font-semibold text-neutral-100">
                      {mod.category}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-xs text-neutral-400">
                    {mod.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 p-4 sm:p-5">
                  {mod.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        onMouseMove={handleSkillMouseMove}
                        className="group relative flex items-center gap-3.5 overflow-hidden rounded-lg border border-neutral-800/80 bg-neutral-950/60 p-3 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/50 hover:bg-neutral-900/80 hover:shadow-[0_0_20px_rgba(16,185,129,0.08)] sm:p-3.5"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(16,185,129,0.15), transparent 70%)",
                          }}
                        />

                        {/* Logo destacado */}
                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-950/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/10 transition-all duration-300 group-hover:scale-105 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/20 group-hover:text-emerald-300 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]">
                          <SkillIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                        </div>

                        {/* Nombre y detalles técnicos */}
                        <div className="relative flex min-w-0 flex-1 flex-col">
                          <span className="font-mono text-sm font-semibold text-neutral-100 transition-colors group-hover:text-emerald-300">
                            {skill.name}
                          </span>
                          <p className="mt-0.5 font-sans text-xs leading-relaxed text-neutral-400 transition-colors group-hover:text-neutral-300">
                            {skill.highlight}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
