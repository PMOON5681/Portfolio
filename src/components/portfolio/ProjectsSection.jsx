import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection({ projects }) {
  return (
    <section
      id="projects"
      className="py-24 lg:py-32 px-6 lg:px-16 border-t border-border"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16 lg:mb-24"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
          03 / Projects
        </span>
        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-4">
          System Case Studies
        </h2>
      </motion.div>

      <div className="space-y-32 lg:space-y-40">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={i}
            reversed={i % 2 !== 0}
          />
        ))}
      </div>
    </section>
  );
}
