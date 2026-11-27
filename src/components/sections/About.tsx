import { VALUES } from "@/lib/content";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <SectionHeading eyebrow="About ILMORA Labs" title="Building the Digital Future of Education.">ILMORA Labs is an early-stage technology company working at the intersection of software and education. Our initial focus is on academies in Sukkur, Khairpur and Jacobabad, Sindh.</SectionHeading>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {[["Our mission", "To empower educational institutions, particularly underserved academies, through accessible, affordable and intelligent digital solutions."], ["Our vision", "To become a trusted educational technology and digital transformation partner for academies and educational institutions across Pakistan."]].map(([t, d], i) => (
          <AnimatedReveal key={t} delay={i * 0.1}><div className="border-l-4 border-amber pl-6"><h3 className="font-heading text-xl font-semibold text-navy">{t}</h3><p className="mt-2 text-lg leading-relaxed text-muted">{d}</p></div></AnimatedReveal>
        ))}
      </div>
      <h3 className="mb-4 mt-14 font-heading text-sm font-bold uppercase tracking-[0.16em] text-blue">Core values</h3>
      <ul className="grid grid-cols-2 border-t-[3px] border-navy sm:grid-cols-3 lg:grid-cols-6">
        {VALUES.map((v) => <li key={v} className="border-b border-[#cfe3ec] py-5 pr-3 font-heading text-lg font-semibold text-navy">{v}</li>)}
      </ul>
    </div></section>
  );
}
