"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TEAM } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Team() {
  const reduce = useReducedMotion();
  return (
    <section id="team" className="content-section bg-paper"><div className="site-container">
      <SectionHeading eyebrow="Our team" title="The people behind ILMORA Labs." />
      <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
        {TEAM.map((m, i) => (
          <motion.li key={m.name} className="group" initial={reduce ? false : { y: 8 }} whileInView={{ y: 0 }} whileHover={reduce ? undefined : { y: -3 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.08 }}>
            <motion.div className="relative aspect-[4/5] overflow-hidden bg-[#dcecf2]" initial={reduce ? false : { opacity: 0.9, scale: 0.985 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.55, delay: i * 0.08 }}>
              <Image src={`/images/team/${m.img}.webp`} alt={`${m.name}, ${m.role} at ILMORA Labs`} fill sizes="(min-width:1024px) 200px, (min-width:768px) 30vw, 46vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
            </motion.div>
            <h3 className="mt-3 font-heading text-lg font-semibold text-navy">{m.name}</h3>
            <p className="text-[15px] leading-snug text-muted">{m.role}</p>
          </motion.li>
        ))}
      </ul>
    </div></section>
  );
}
