"use client";

import { Award, Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { educationData, experienceData } from "@/data/experience";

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

export default function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="02"
          command="git log --stat --career"
          title="Experiencia Profesional"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="relative mt-10 flex flex-col gap-6 border-l border-neutral-800 pl-6 sm:pl-8"
        >
          {experienceData.map((exp) => (
            <motion.article
              key={exp.id}
              variants={item}
              className="group relative rounded-xl border border-neutral-800 bg-black/40 p-5 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.12)] sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-500/60 bg-neutral-950 transition-colors group-hover:bg-emerald-500/30 sm:-left-[39px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-mono text-base font-semibold text-neutral-100 sm:text-lg">
                    {exp.role}{" "}
                    <span className="text-emerald-400">| {exp.organization}</span>
                  </h3>
                  {exp.summary && (
                    <p className="mt-1 font-sans text-sm text-neutral-300">
                      {exp.summary}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-col items-start gap-1 font-mono text-xs text-neutral-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-400">
                    <Calendar className="h-3 w-3" />
                    {exp.period}
                  </span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1 text-neutral-400">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-4 flex flex-col gap-2 border-t border-neutral-800/80 pt-4">
                {exp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 font-sans text-xs leading-relaxed text-neutral-400 sm:text-sm"
                  >
                    <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/80" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        {/* Sub-bloque: Formación y Certificaciones */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12"
        >
          <motion.div
            variants={item}
            className="mb-5 flex items-center gap-2.5 border-b border-neutral-800 pb-3"
          >
            <GraduationCap className="h-5 w-5 text-emerald-400" />
            <h3 className="font-mono text-base font-semibold text-neutral-100 sm:text-lg">
              Formación y Certificaciones
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {educationData.map((edu) => (
              <motion.div
                key={`${edu.title}-${edu.institution}`}
                variants={item}
                className="flex items-start justify-between gap-3 rounded-xl border border-neutral-800 bg-black/40 p-4 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/40 hover:bg-neutral-900/60"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950 text-emerald-400">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-sm font-semibold text-neutral-100">
                      {edu.title}
                    </span>
                    <span className="font-sans text-xs text-neutral-400">
                      {edu.institution}
                    </span>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                    edu.status === "En curso"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  }`}
                >
                  {edu.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
