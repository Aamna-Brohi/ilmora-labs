import AnimatedReveal from "@/components/ui/AnimatedReveal";
const pts = [["Paper records", "Student data scattered across registers and loose files."], ["Manual fee tracking", "Dues followed up by memory, notebooks and phone calls."], ["Slow examination work", "Papers checked by hand and marks copied into registers."]];
export default function Introduction() {
  return (
    <section className="bg-paper py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5">
      <AnimatedReveal><h2 className="max-w-4xl text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">Technology That Transforms How Institutions Operate.</h2></AnimatedReveal>
      <AnimatedReveal delay={0.1}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">Many educational institutions still depend on paper records, manual fee management and time-consuming examination processes. ILMORA Labs provides practical solutions to modernize these operations.</p></AnimatedReveal>
      <div className="mt-12 grid border-t-[3px] border-navy md:grid-cols-3">
        {pts.map(([t, d], i) => <AnimatedReveal key={t} delay={i * 0.1} className="py-7 md:px-7 md:first:pl-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-[#cfe3ec]"><h3 className="mb-2 text-xl font-semibold text-navy">{t}</h3><p className="text-muted">{d}</p></AnimatedReveal>)}
      </div>
    </div></section>
  );
}
