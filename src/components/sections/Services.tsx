import { Check } from "lucide-react";
import { SERVICES } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <SectionHeading eyebrow="What we offer" title="Five ways we help institutions modernize.">From a professional web presence to examination automation and custom software.</SectionHeading>
      <div className="mt-14">
        {SERVICES.map((s, i) => (
          <AnimatedReveal key={s.n}>
            <article className={`grid gap-6 border-t border-[#cfe3ec] py-10 lg:grid-cols-[auto_1fr_1.1fr] lg:gap-12 ${i === 0 ? "border-t-[3px] !border-navy" : ""}`}>
              <span className="font-heading text-5xl font-bold text-aqua sm:text-6xl lg:text-7xl" aria-hidden>{s.n}</span>
              <div><h3 className="text-2xl font-bold text-navy lg:text-[28px]"><span className="sr-only">{s.n}. </span>{s.title}</h3><p className="mt-3 text-muted">{s.lead}</p></div>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {s.items.map((it) => <li key={it} className="flex gap-2.5 text-[15px] text-ink"><Check className="mt-0.5 size-4 shrink-0 text-amber" strokeWidth={3} aria-hidden />{it}</li>)}
              </ul>
            </article>
          </AnimatedReveal>
        ))}
      </div>
    </div></section>
  );
}
