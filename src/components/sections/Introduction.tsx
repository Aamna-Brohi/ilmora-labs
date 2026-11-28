import AnimatedReveal from "@/components/ui/AnimatedReveal";
const pts = [["Student records", "Find student details without searching through piles of registers."], ["Attendance and fees", "Keep daily attendance and fee records organized in one place."], ["Exam results", "Spend less time checking MCQs and copying marks by hand."]];
export default function Introduction() {
  return (
    <section className="content-section bg-paper"><div className="site-container">
      <AnimatedReveal><h2 className="type-section max-w-4xl font-bold text-navy">Less paperwork. More time for teaching.</h2></AnimatedReveal>
      <AnimatedReveal delay={0.1}><p className="type-body mt-5 max-w-3xl leading-relaxed text-muted">Running an academy means keeping up with students, parents, teachers, fees and exams. We build practical digital tools to help local education teams manage that work with less manual effort.</p></AnimatedReveal>
      <div className="mt-10 grid border-t border-navy md:grid-cols-3">
        {pts.map(([t, d], i) => <AnimatedReveal key={t} delay={i * 0.1} className="py-7 md:px-7 md:first:pl-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-[#cfe3ec]"><h3 className="mb-2 text-xl font-semibold text-navy">{t}</h3><p className="text-muted">{d}</p></AnimatedReveal>)}
      </div>
    </div></section>
  );
}
