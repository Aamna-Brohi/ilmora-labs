import { WHY } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WhyIlmora() {
  return (
    <section className="content-section bg-white"><div className="site-container grid gap-9 lg:grid-cols-[minmax(17rem,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <SectionHeading eyebrow="Why ILMORA Labs" title="Technology made practical for education teams.">Our work starts with the everyday realities of academies and educational institutions.</SectionHeading>
      <ol className="grid gap-x-10 md:grid-cols-2">
        {WHY.map(([t, d], i) => (
          <AnimatedReveal key={t} delay={(i % 2) * 0.08}><li className="flex gap-4 border-t border-[#d6e6ee] py-5">
            <span className="font-heading text-xs font-semibold text-blue">{String(i + 1).padStart(2, "0")}</span>
            <div><h3 className="text-lg font-semibold text-navy">{t}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-muted">{d}</p></div>
          </li></AnimatedReveal>
        ))}
      </ol>
    </div></section>
  );
}
