"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/content";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onHashChange = () => {
      const hash = window.location.hash;
      if (NAV.some(([, href]) => href === hash)) setActive(hash);
    };
    window.addEventListener("keydown", k);
    window.addEventListener("hashchange", onHashChange);
    const hash = window.location.hash;
    if (NAV.some(([, href]) => href === hash)) setActive(hash);
    const sections = [...document.querySelectorAll("main section")];
    const anchors = NAV.map(([, href]) => document.querySelector<HTMLElement>(href)).filter((section): section is HTMLElement => section !== null);
    let observer: IntersectionObserver | null = null;
    const observeSections = () => {
      observer?.disconnect();
      const marker = Math.max(80, Math.min(Math.round(window.innerHeight * 0.25), window.innerHeight - 1));
      const currentSection = () => {
        const current = anchors
          .map((section) => ({ section, top: section.getBoundingClientRect().top }))
          .filter(({ top }) => top <= marker)
          .sort((a, b) => a.top - b.top)
          .pop();
        if (current) setActive(`#${current.section.id}`);
      };
      const nextObserver = new IntersectionObserver(currentSection, {
        rootMargin: `-${marker}px 0px -${window.innerHeight - marker - 1}px 0px`,
        threshold: 0,
      });
      observer = nextObserver;
      sections.forEach((section) => nextObserver.observe(section));
      currentSection();
    };
    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("keydown", k);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", observeSections);
      observer?.disconnect();
    };
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow ${scrolled ? "border-[#d6e6ee] shadow-[0_8px_24px_-16px_rgba(5,63,92,0.4)]" : "border-transparent"}`}>
      <nav aria-label="Main" className="site-container flex h-16 items-center justify-between">
        <a href="#home" aria-label="ILMORA Labs home"><Image src="/images/logo.png" alt="ILMORA Labs" width={700} height={206} priority sizes="122px" className="h-9 w-auto" /></a>
        <ul className="hidden items-center gap-7 text-[15px] font-medium text-muted lg:flex">
          {NAV.map(([l, h]) => <li key={h}><a href={h} aria-current={active === h ? "location" : undefined} className={`transition hover:text-navy ${active === h ? "font-bold text-navy" : ""}`}>{l}</a></li>)}
        </ul>
        <div className="hidden lg:block"><Button href="#contact" className="!min-h-10 !px-5 !py-2">Book a Consultation</Button></div>
        <button className="grid size-11 place-items-center rounded-lg text-navy lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#d6e6ee] bg-white px-5 pb-5 shadow-lg lg:hidden">
          <ul>{NAV.map(([l, h]) => <li key={h}><a href={h} aria-current={active === h ? "location" : undefined} onClick={() => setOpen(false)} className={`block border-b border-[#e4eff4] py-3.5 ${active === h ? "font-bold text-blue" : "font-medium text-navy"}`}>{l}</a></li>)}</ul>
          <Button href="#contact" onClick={() => setOpen(false)} className="mt-4 w-full">Book a Consultation</Button>
        </div>
      )}
    </header>
  );
}
