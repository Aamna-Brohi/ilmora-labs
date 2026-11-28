import { Check } from "lucide-react";
import { SERVICES } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="content-section bg-white"><div className="site-container">
      <SectionHeading eyebrow="What we offer" title="Five ways we help institutions modernize.">From a professional web presence to examination automation and custom software.</SectionHeading>
      <div className="mt-9">
        {SERVICES.map((s, i) => (
          <AnimatedReveal key={s.n} delay={Math.min(i * 0.09, 0.36)} y={10}>
            <article className={`grid gap-5 border-t border-[#d6e6ee] py-8 sm:py-9 lg:grid-cols-[3.5rem_minmax(15rem,0.9fr)_minmax(20rem,1.1fr)] lg:gap-8 ${i === 0 ? "border-t-2 !border-navy" : ""}`}>
              <span className="font-heading text-2xl font-semibold text-blue" aria-hidden>{s.n}</span>
              <div><h3 className="text-[clamp(1.25rem,1.8vw,1.75rem)] font-bold text-navy"><span className="sr-only">{s.n}. </span>{s.title}</h3><p className="mt-3 text-muted">{s.lead}</p></div>
              <ul className="grid gap-x-7 gap-y-2 border-t border-[#e4eff4] pt-4 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
                {s.items.map((it) => <li key={it} className="flex gap-2.5 text-[15px] leading-relaxed text-ink"><Check className="mt-0.5 size-4 shrink-0 text-blue" strokeWidth={2.5} aria-hidden />{it}</li>)}
              </ul>
            </article>
          </AnimatedReveal>
        ))}
      </div>
    </div></section>
  );
}
