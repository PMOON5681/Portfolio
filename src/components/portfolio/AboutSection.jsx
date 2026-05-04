import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 px-6 lg:px-16 border-t border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <motion.div
          className="lg:col-span-4"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            01 / About
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-4">
            System
            <br />
            Overview
          </h2>
        </motion.div>

        <motion.div
          className="lg:col-span-8 space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.p
            variants={itemVariants}
            className="text-lg lg:text-xl font-light leading-relaxed text-foreground/80"
          >
            Full-stack developer completing a Bachelor of Engineering in
            Computer Engineering at Mahanakorn University of Technology
            (graduating April 2026). My core stack spans Go, Node.js, Python,
            and SQL on the backend, with React and Flutter on the frontend —
            covering the full product lifecycle from API design to user
            interface.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-base leading-relaxed text-muted-foreground"
          >
            At Gofive Co., Ltd. (June 2025 to March 2026), I re-architected the
            codebase from a modular to a component-based structure and
            consolidated a fragmented multi-database setup into a single
            centralized data store, reducing maintenance overhead and
            establishing clearer data ownership across services. I contributed
            across full Agile sprint cycles, from planning through
            retrospective.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-base leading-relaxed text-muted-foreground"
          >
            Prior to that, I completed the 42 Bangkok Piscine and Cadet program
            at KMITL, an intensive peer-evaluated bootcamp grounded in low-level
            C programming, Linux administration, and algorithmic problem-solving
            under tight deadlines. I hold a C1 Advanced English certification
            (EF SET 62/100) and communicate fluently in both Thai and English.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-border mt-8"
          >
            {[
              { value: "~1yr", label: "Professional Exp." },
              { value: "C1", label: "English (EF SET)" },
              { value: "B.Eng", label: "Computer Eng." },
            ].map((stat, i) => (
              <div key={i}>
                <span className="text-3xl font-bold text-foreground">
                  {stat.value}
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
