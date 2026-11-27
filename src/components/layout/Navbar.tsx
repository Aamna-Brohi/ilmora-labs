"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/content";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("keydown", k); };
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow ${scrolled ? "border-[#d6e6ee] shadow-[0_8px_24px_-16px_rgba(5,63,92,0.4)]" : "border-transparent"}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" aria-label="ILMORA Labs home"><Image src="/images/logo.png" alt="ILMORA Labs" width={700} height={206} priority className="h-9 w-auto" /></a>
        <ul className="hidden items-center gap-7 text-[15px] font-medium text-muted lg:flex">
          {NAV.map(([l, h]) => <li key={h}><a href={h} className="transition hover:text-navy">{l}</a></li>)}
        </ul>
        <Button href="#contact" className="hidden !min-h-10 !px-5 !py-2 lg:inline-flex">Book a Consultation</Button>
        <button className="grid size-11 place-items-center rounded-lg text-navy lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-[#d6e6ee] bg-white px-5 pb-5 lg:hidden">
          <ul>{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-[#e4eff4] py-3.5 font-medium text-navy">{l}</a></li>)}</ul>
          <Button href="#contact" onClick={() => setOpen(false)} className="mt-4 w-full">Book a Consultation</Button>
        </div>
      )}
    </header>
  );
}
