"use client";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";

const HERO_CAPABILITIES = [
  "Student and admission records",
  "Attendance and fee tracking",
  "Teacher, batch and class management",
  "MCQ assessments and result summaries",
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0.9, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay },
  });

  return (
    <section id="home" className="flex min-h-[calc(100svh-4rem)] items-center bg-navy py-24 text-white sm:py-28">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:gap-16">
        <div>
          <motion.p {...fade(0)} className="mb-5 text-xs font-bold tracking-[0.18em] text-aqua sm:text-sm">ILMORA LABS <span className="px-2 text-white/40" aria-hidden>|</span> EDUCATION TECHNOLOGY</motion.p>
          <motion.h1 {...fade(0.04)} className="type-hero max-w-[15ch] text-balance font-semibold">
            Empowering Education Through Digital Innovation.
          </motion.h1>
          <motion.p {...fade(0.08)} className="type-body mt-6 max-w-2xl leading-relaxed text-[#d3e6ee]">
            ILMORA Labs helps educational institutions modernize their operations through digital solutions, intelligent academic tools and software tailored to the everyday work of education teams.
          </motion.p>
          <motion.div {...fade(0.12)} className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
            <Button href="#contact">Book a Consultation</Button>
            <Button href="#services" variant="ghost">Explore Our Services</Button>
          </motion.div>
          <motion.p {...fade(0.16)} className="mt-6 text-sm text-[#a9c8d4]">Based in Sukkur, Sindh, Pakistan.</motion.p>
        </div>
        <aside className="border-l border-white/20 pl-6 sm:pl-8" aria-label="Everyday academy operations supported">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-aqua">Built around education operations</p>
          <ul>
            {HERO_CAPABILITIES.map((item, index) => (
              <motion.li {...fade(0.12 + index * 0.06)} key={item} className="border-t border-white/15 py-4 text-sm leading-relaxed text-white sm:text-base">
                <div className="flex gap-4">
                  <span className="font-heading text-xs font-semibold text-aqua">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
