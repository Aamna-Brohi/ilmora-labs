"use client";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
export default function SectionHeading({ eyebrow, title, children, dark, className }: { eyebrow?: string; title: string; children?: React.ReactNode; dark?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const reveal = reduce ? false : { opacity: 0.92, y: 8 };
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <p className={cn("mb-3 text-sm font-bold uppercase tracking-[0.16em]", dark ? "text-aqua" : "text-blue")}>{eyebrow}</p>}
      <motion.h2 initial={reveal} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45 }} className={cn("type-section font-bold", dark ? "text-white" : "text-navy")}>{title}</motion.h2>
      {children && <motion.p initial={reduce ? false : { opacity: 0.92, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: 0.1 }} className={cn("type-body mt-4 leading-relaxed", dark ? "text-[#cfe7f0]" : "text-muted")}>{children}</motion.p>}
    </div>
  );
}
