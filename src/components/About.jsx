import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '../lib/motion';

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-40">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        {/* Circular profile photo placeholder — swap <span> for your <img src="me.png" /> */}
        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-6 md:mb-8 border border-white/10 bg-white/5">
          <img src="me.png" alt="Ayisha Shaik" className="w-full h-full object-cover" />
        </div>

        {/* Large introduction heading */}
        <motion.h1
          variants={fadeUp}
          className="text-[clamp(2.5rem,7vw,3.5rem)] font-display font-bold leading-[1.1] tracking-tight text-ink uppercase mb-6 md:mb-8"
        >
          Hi I'm Ayisha, Full-Stack Developer
        </motion.h1>

        {/* About paragraph */}
        <motion.p
          variants={fadeUp}
          className="text-lg text-muted leading-relaxed mb-10 md:mb-12"
        >
          I'm a freelance full-stack developer building production-ready web
          applications with React, Node.js, and AI/ML. I focus on clean code,
          accessibility, and shipping work that works — from idea to live
          product. Most of my learning has come from building under pressure,
          whether it's a 48-hour hackathon or a client project with a tight
          deadline. Currently a third-year Computer Science student, always
          open to collaborating on interesting products and opportunities.
        </motion.p>

        {/* Minimal Get in touch button */}
        <motion.a
          variants={fadeUp}
          href="#contact"
          className="mt-8 md:mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-ink hover:bg-white hover:text-black transition-all duration-300"
        >
          Get in touch
          <span aria-hidden="true">→</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
