import { VALUES } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="content-section bg-white"><div className="site-container">
      <SectionHeading eyebrow="About ILMORA Labs" title="A technology company focused on education.">ILMORA Labs is a Pakistan-based technology and EdTech company. We provide digital transformation services and practical software solutions for private academies, coaching centres and test-preparation institutes across Sindh.</SectionHeading>
      <div className="mt-10 grid gap-8 border-t border-[#d6e6ee] pt-8 md:grid-cols-2 md:gap-12">
        {[["Our mission", "Make useful technology accessible to education teams, including smaller academies that still rely on paper records and manual work."], ["Our vision", "Become a trusted technology partner to academies and educational institutions across Pakistan."]].map(([t, d], i) => (
          <AnimatedReveal key={t} delay={i * 0.1}><div className="border-l-2 border-amber pl-5"><h3 className="font-heading text-xl font-semibold text-navy">{t}</h3><p className="mt-2 leading-relaxed text-muted">{d}</p></div></AnimatedReveal>
        ))}
      </div>
      <h3 className="mb-4 mt-10 font-heading text-xs font-bold uppercase tracking-[0.15em] text-blue">Core values</h3>
      <ul className="grid grid-cols-2 border-t border-navy sm:grid-cols-3 lg:grid-cols-6">
        {VALUES.map((v) => <li key={v} className="border-b border-[#d6e6ee] py-4 pr-3 font-heading text-base font-semibold text-navy">{v}</li>)}
      </ul>
    </div></section>
  );
}
