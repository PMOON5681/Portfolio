import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    period: "06/2025 — 03/2026",
    title: "Developer Intern",
    company: "Gofive Co., Ltd.",
    location: "Bangkok, Thailand",
    bullets: [
      "Refactored the codebase from a modular to a component-based architecture, improving maintainability and reducing coupling between modules.",
      "Consolidated a multi-database setup into a single centralized database, streamlining data management and eliminating redundant data synchronization overhead.",
      "Contributed to Agile sprints with consistent delivery cadence, participating in stand-ups, sprint planning, and retrospectives.",
      "Supported internal knowledge-sharing initiatives by documenting technical decisions and onboarding patterns for fellow engineers.",
    ],
  },
  {
    period: "05/2024 — 06/2024",
    title: "42 Bangkok Piscine & Cadet",
    company: "King Mongkut's Institute of Technology Ladkrabang",
    location: "Bangkok, Thailand",
    bullets: [
      "Completed an intensive coding bootcamp focused on Linux systems, algorithm design, and low-level C programming.",
      "Collaborated on peer-evaluated team projects under strict deadlines, reinforcing debugging and code review skills in a high-pressure environment.",
    ],
  },
];

const bulletVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const bulletItem = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 lg:py-32 px-6 lg:px-16 border-t border-border"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            04 / History
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-4">
            Deployment History
          </h2>
        </div>

        <div className="space-y-16">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-t border-border pt-8"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-sm text-primary">
                  {exp.period}
                </span>
                <h3 className="text-xl font-bold mt-1">{exp.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {exp.company}
                  <br />
                  {exp.location}
                </p>
              </div>
              <motion.ul
                className="lg:col-span-8 space-y-4"
                variants={bulletVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
              >
                {exp.bullets.map((bullet, bi) => (
                  <motion.li
                    key={bi}
                    variants={bulletItem}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                    {bullet}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
