import { INDUSTRIES } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Industries() {
  return (
    <section className="bg-[#e8f4f8] py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <SectionHeading eyebrow="Industries we serve" title="Our initial target segments." />
      <ul className="mt-10 flex flex-wrap gap-3">
        {INDUSTRIES.map((x, i) => (
          <AnimatedReveal key={x} delay={i * 0.05}><li className="rounded-full border border-navy/20 bg-white px-5 py-3 font-heading text-[15px] font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white sm:text-base">{x}</li></AnimatedReveal>
        ))}
      </ul>
    </div></section>
  );
}
