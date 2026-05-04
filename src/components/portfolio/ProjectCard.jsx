import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ProjectCard({ project, index, reversed }) {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start`}
    >
      {/* Image with parallax */}
      <motion.div
        ref={imageRef}
        variants={itemVariants}
        className={`${reversed ? "lg:col-start-8 lg:col-end-13" : "lg:col-span-5"} aspect-[3/4] max-h-[55vh] bg-muted overflow-hidden grayscale hover:grayscale-0 transition-all duration-700`}
      >
        <motion.img
          src={project.image}
          alt={project.title}
          style={{ y: imageY }}
          className="w-full h-[115%] object-cover object-center"
        />
      </motion.div>

      {/* Content */}
      <div
        className={`${reversed ? "lg:col-start-1 lg:col-end-7 lg:row-start-1" : "lg:col-span-7"} space-y-6`}
      >
        <motion.div variants={itemVariants}>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Case Study {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mt-2">
            {project.title}
          </h3>
          <p className="font-mono text-primary mt-2 uppercase text-[11px] tracking-[0.15em]">
            {project.stack}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
              The Context
            </h4>
            <p className="text-sm leading-relaxed text-foreground/80">
              {project.problem}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
              The Architecture
            </h4>
            <p className="text-sm leading-relaxed text-foreground/80">
              {project.solution}
            </p>
          </div>
        </motion.div>

        {project.contributions && (
          <motion.div variants={itemVariants}>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Key Contributions
            </h4>
            <ul className="space-y-2">
              {project.contributions.map((c, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        <motion.div
          variants={itemVariants}
          className="p-5 bg-muted/50 border-l-2 border-foreground"
        >
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
            Outcome
          </h4>
          <p className="text-base font-medium text-foreground">
            {project.impact}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
