import { WHY } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WhyIlmora() {
  return (
    <section className="bg-white py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <SectionHeading eyebrow="Why ILMORA Labs" title="We understand the challenges smaller academies face.">Our work starts from the realities of academies and educational institutions, not from generic software templates.</SectionHeading>
      <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
        {WHY.map(([t, d], i) => (
          <AnimatedReveal key={t} delay={(i % 2) * 0.08}><li className="flex gap-5 border-t border-[#cfe3ec] py-6">
            <span className="font-heading text-sm font-bold text-blue">{String(i + 1).padStart(2, "0")}</span>
            <div><h3 className="text-lg font-semibold text-navy">{t}</h3><p className="mt-1.5 text-muted">{d}</p></div>
          </li></AnimatedReveal>
        ))}
      </ol>
    </div></section>
  );
}
