"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CONTACT, NAV, SERVICES, TAGLINE } from "@/lib/content";

export default function Footer() {
  const reduce = useReducedMotion();
  return (
    <motion.footer className="bg-[#032e44] text-[#8fb8c9]" initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1.4fr_1.2fr]">
        <div>
          <span className="inline-block rounded-lg bg-white px-3 py-2"><Image src="/images/logo.png" alt="ILMORA Labs" width={700} height={206} className="h-8 w-auto" /></span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">ILMORA Labs is an early-stage educational technology and software company building practical digital tools for academies in Pakistan.</p>
        </div>
        <nav aria-label="Footer"><h3 className="mb-3 font-heading text-sm font-semibold text-white">Navigate</h3>
          <ul className="space-y-2 text-sm">{NAV.map(([l, h]) => <li key={h}><a className="hover:text-white" href={h}>{l}</a></li>)}</ul></nav>
        <div><h3 className="mb-3 font-heading text-sm font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm">{SERVICES.map((s) => <li key={s.n}><a className="hover:text-white" href="#services">{s.title}</a></li>)}</ul></div>
        <div><h3 className="mb-3 font-heading text-sm font-semibold text-white">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a className="hover:text-white" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
            <li><a className="hover:text-white" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li>{CONTACT.location}</li></ul></div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-sm">
          <span>© 2026 ILMORA Labs. All Rights Reserved.</span><span>{TAGLINE}</span>
        </div>
      </div>
    </motion.footer>
  );
}
