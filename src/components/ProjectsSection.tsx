"use client";

import { motion, type Variants } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { projectsData } from "@/data/projects";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function ProjectsSection() {
  return (
    <section
      id="proyectos"
      className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="04"
          command="cat ./case-studies/index.md"
          title="Proyectos Destacados"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-10 flex flex-col gap-8"
        >
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} variants={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
