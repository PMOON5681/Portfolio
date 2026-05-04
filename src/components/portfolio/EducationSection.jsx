import { motion } from "framer-motion";

const EDUCATION = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    school: "Mahanakorn University of Technology",
    location: "Bangkok, Thailand",
    year: "2026",
  },
  {
    degree: "High School Certificate",
    field: "Science-Math Bilingual",
    school: "Sarasas Witaed Thonburi",
    location: "Bangkok, Thailand",
    year: "2022",
  },
];

export default function EducationSection() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-16 bg-muted/50 border-t border-border">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            05 / Education
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-4">
            Knowledge Base
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="border border-border bg-background p-6 lg:p-8"
            >
              <span className="font-mono text-primary text-sm">{edu.year}</span>
              <h3 className="text-xl font-bold mt-2">{edu.degree}</h3>
              <p className="text-sm text-muted-foreground mt-1">{edu.field}</p>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm font-medium">{edu.school}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground mt-1">
                  {edu.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
