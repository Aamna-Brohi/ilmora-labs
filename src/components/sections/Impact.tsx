"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { STAGES } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section className="content-section bg-paper"><div className="site-container">
      <SectionHeading eyebrow="How we create impact" title="From paper to practical insight." />
      <div ref={ref} className="relative mt-9">
        <span className="absolute inset-x-0 top-3 hidden h-px bg-[#cfe3ec] md:block" aria-hidden>
          <motion.span className="block h-full w-full origin-left bg-amber" style={{ scaleX: reduce ? 1 : h }} />
        </span>
        <ol className="grid gap-7 md:grid-cols-3 md:gap-8" aria-label="How ILMORA helps academies">
          {STAGES.map((s, i) => (
            <motion.li key={s.k} className="relative border-t border-[#cfe3ec] pt-5 md:border-t-0 md:pt-0" initial={reduce ? false : { opacity: 0.92, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <span className="mb-5 grid size-7 place-items-center rounded-full bg-navy font-heading text-xs font-bold text-white md:mb-6" aria-hidden>{i + 1}</span>
              <h3 className="type-step font-bold text-navy">{s.k}</h3>
              <p className="type-body mt-2 leading-relaxed text-muted">{s.t}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </div></section>
  );
}
