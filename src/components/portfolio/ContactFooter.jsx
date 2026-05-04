import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="bg-foreground text-background px-6 lg:px-16 py-20 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
      >
        <div className="lg:col-span-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            06 / Connect
          </span>
          <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter mt-4 leading-[0.9]">
            Ready to
            <br />
            Deploy?
          </h2>
          <p className="text-background/50 mt-6 max-w-md text-sm leading-relaxed">
            Open to full-time opportunities, freelance projects, and technical
            collaborations. Let's build something meaningful.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-end space-y-8">
          <a
            href="mailto:ph.thanadon.13@gmail.com"
            className="group flex items-center justify-between border-b border-background/20 pb-4 hover:border-primary transition-colors"
          >
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary" />
              <span className="text-lg lg:text-2xl font-light">
                ph.thanadon.13@gmail.com
              </span>
            </div>
            <ArrowUpRight className="h-5 w-5 text-background/40 group-hover:text-primary transition-colors" />
          </a>

          <a
            href="tel:+66922836511"
            className="group flex items-center justify-between border-b border-background/20 pb-4 hover:border-primary transition-colors"
          >
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-lg lg:text-2xl font-light">
                +66 92-283-6511
              </span>
            </div>
            <ArrowUpRight className="h-5 w-5 text-background/40 group-hover:text-primary transition-colors" />
          </a>

          <div className="pt-8 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/30">
              © {new Date().getFullYear()} Thanadon Jiranarongsiri
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/30">
              Bangkok, Thailand
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
