import { INDUSTRIES } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Industries() {
  return (
    <section className="content-section bg-[#e8f4f8]"><div className="site-container">
      <SectionHeading eyebrow="Who we work with" title="Digital services for a range of education providers." />
      <ul className="mt-9 grid border-t border-navy/20 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((x, i) => (
          <AnimatedReveal key={x} delay={Math.min(i * 0.06, 0.3)}><li className="flex min-h-20 items-start gap-4 border-b border-navy/20 py-5">
            <span className="font-heading text-xs font-semibold text-blue">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-heading text-base font-semibold leading-snug text-navy">{x}</span>
          </li></AnimatedReveal>
        ))}
      </ul>
    </div></section>
  );
}
