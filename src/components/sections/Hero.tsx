"use client";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import DashboardPreview from "@/components/ui/DashboardPreview";

function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, pts: { x: number; y: number; vx: number; vy: number }[] = [];
    const size = () => {
      const r = cv.parentElement!.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
      pts = Array.from({ length: W < 700 ? 24 : 54 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 }));
    };
    const draw = () => {
      cx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
        cx.fillStyle = "rgba(159,231,245,.55)"; cx.beginPath(); cx.arc(p.x, p.y, 1.8, 0, 6.3); cx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
          if (d < 17000) { cx.strokeStyle = `rgba(159,231,245,${0.22 * (1 - d / 17000)})`; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
        }
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    const onR = () => { size(); if (reduce) draw(); };
    addEventListener("resize", onR);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", onR); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const line = (t: string, i: number) => (
    <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block" initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{t}</motion.span></span>
  );
  const fade = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d } }) as const;
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden bg-navy pb-16 pt-28 text-white">
      <Network />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1 className="text-[clamp(34px,5.4vw,68px)] font-bold" aria-label="Empowering Education Through Digital Innovation.">
            {line("Empowering Education", 0)}{line("Through Digital", 1)}{line("Innovation.", 2)}
          </h1>
          <motion.p {...fade(0.7)} className="mb-8 mt-6 max-w-xl text-lg leading-relaxed text-[#cfe7f0]">We help educational institutions move beyond manual processes through intelligent software, digital infrastructure and technology-driven solutions.</motion.p>
          <motion.div {...fade(0.85)} className="flex flex-wrap gap-3.5">
            <Button href="#contact">Book a Consultation</Button><Button href="#services" variant="ghost">Explore Our Solutions</Button>
          </motion.div>
        </div>
        <motion.div className="hidden lg:block" initial={reduce ? false : { opacity: 0, x: 90, rotateY: -30 }} animate={{ opacity: 1, x: 0, rotateY: -10 }} transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 1200 }}>
          <DashboardPreview className="ml-auto max-w-[520px]" />
        </motion.div>
      </div>
    </section>
  );
}
