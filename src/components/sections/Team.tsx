"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TEAM } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Team() {
  const reduce = useReducedMotion();
  return (
    <section id="team" className="bg-paper py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <SectionHeading eyebrow="Our team" title="The people behind ILMORA Labs." />
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
        {TEAM.map((m, i) => (
          <motion.li key={m.name} className="group" initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.08 }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#dcecf2]">
              <Image src={`/images/team/${m.img}.webp`} alt={`${m.name}, ${m.role} at ILMORA Labs`} fill sizes="(min-width:1024px) 200px, (min-width:768px) 30vw, 46vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
            </div>
            <h3 className="mt-3 font-heading text-lg font-semibold text-navy">{m.name}</h3>
            <p className="text-[15px] leading-snug text-muted">{m.role}</p>
          </motion.li>
        ))}
      </ul>
    </div></section>
  );
}
