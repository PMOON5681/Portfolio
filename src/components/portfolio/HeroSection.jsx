import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, delay: 0.6 } },
};

export default function HeroSection({ heroImage }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Fiber optic technology abstract"
          className="w-full h-full object-cover opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
      </div>

      <motion.div
        className="relative z-10 px-6 lg:px-16 pb-12 lg:pb-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            {"// Full-Stack Developer"}
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-[11vw] lg:text-[9vw] leading-[0.85] font-black tracking-[-0.04em] text-foreground"
        >
          THANADON
          <br />
          <span className="text-muted-foreground/30">JIRAN.</span>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end border-t border-border pt-8"
        >
          <p className="lg:col-span-5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground leading-relaxed">
            {
              "Full-Stack Developer \u00B7 Backend Systems & Scalable Architecture"
            }
            <br />
            Bangkok, Thailand
          </p>
          <div className="lg:col-span-7 flex lg:justify-end">
            <p className="text-lg lg:text-xl max-w-lg lg:text-right font-light leading-relaxed text-foreground/80">
              Engineering reliable applications through clean architecture,
              type-safe APIs, and methodical problem-solving.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeVariant}
          className="mt-16 flex items-center gap-3"
        >
          <div className="w-[1px] h-12 bg-primary/40 animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
