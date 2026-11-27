"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { STAGES } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section className="bg-paper py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <SectionHeading eyebrow="How we create impact" title="From paper to practical insight." />
      <div ref={ref} className="relative mt-14 pl-10 md:pl-16">
        <div className="absolute bottom-0 left-3 top-0 w-0.5 bg-[#cfe3ec] md:left-5" aria-hidden>
          <motion.div className="w-full origin-top bg-amber" style={{ height: "100%", scaleY: reduce ? 1 : h }} />
        </div>
        {STAGES.map((s, i) => (
          <motion.div key={s.k} className="relative pb-14 last:pb-0" initial={reduce ? false : { opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-120px" }} transition={{ duration: 0.7 }}>
            <span className="absolute -left-[38px] top-2 grid size-7 place-items-center rounded-full bg-navy font-heading text-xs font-bold text-white md:-left-[54px]" aria-hidden>{i + 1}</span>
            <h3 className="text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">{s.k}</h3>
            <p className="mt-3 max-w-xl text-lg text-muted">{s.t}</p>
          </motion.div>
        ))}
      </div>
    </div></section>
  );
}
