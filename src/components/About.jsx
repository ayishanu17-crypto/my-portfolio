import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '../lib/motion';

const HIGHLIGHTS = [
  { label: 'Full-Stack Web', detail: 'React, Node.js, Tailwind, Firebase' },
  { label: 'AI/ML', detail: 'Model integration, intelligent interfaces' },
  { label: 'Performance', detail: 'Fast, accessible, production-ready' },
];

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-28 md:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2
            variants={fadeUp}
            className="font-display uppercase text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.9] tracking-tight text-ink"
          >
            About me
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-lg text-muted leading-relaxed"
          >
            Full-Stack Developer specializing in React, Node.js, and AI/ML-powered web
            applications. I build production-ready digital products that are fast,
            accessible, and ship clean, maintainable code. Currently a third-year
            Computer Science student focused on shipping work that works.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="p-6 rounded-xl border border-white/10 bg-white/5">
                <h3 className="mb-2 font-display uppercase text-xl tracking-tight text-ink">
                  {item.label}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </motion.div>
          <motion.a
            variants={fadeUp}
            href="#contact"
            className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white hover:text-black hover:border-white"
          >
            Get in touch
            <span aria-hidden="true">→</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
