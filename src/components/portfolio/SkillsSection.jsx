import { motion } from "framer-motion";

const SKILL_GROUPS = [
  {
    label: "Core Systems",
    tag: "Backend",
    items: [
      "Go (Golang)",
      "Node.js",
      "Python",
      "Java",
      "RESTful API Design",
      "SQL / Database Design",
    ],
  },
  {
    label: "Interface Layer",
    tag: "Frontend",
    items: [
      "React",
      "Flutter / Dart",
      "HTML / CSS / JS",
      "Component Architecture",
      "Responsive Design",
    ],
  },
  {
    label: "Infrastructure",
    tag: "Tools & Ops",
    items: [
      "Git / Version Control",
      "Linux Administration",
      "Agile / Scrum",
      "C / C++ / C#",
      "API Integration",
      "System Optimization",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 lg:py-32 px-6 lg:px-16 bg-foreground text-background"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            02 / Stack
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-4">
            Technology Ecosystem
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1, duration: 0.4 }}
              className="border-t border-background/20 pt-6"
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="text-sm font-semibold tracking-tight">
                  {group.label}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  {group.tag}
                </span>
              </div>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />
                    <span className="font-mono text-sm text-background/70 group-hover:text-background transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
