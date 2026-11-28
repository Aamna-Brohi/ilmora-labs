import { CAPABILITIES } from "@/lib/content";
import Button from "@/components/ui/Button";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import DashboardPreview from "@/components/ui/DashboardPreview";

export default function Products() {
  return (
    <section id="products" className="content-section bg-navy text-white"><div className="site-container grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(25rem,1.05fr)] lg:gap-14">
      <AnimatedReveal>
        <SectionHeading dark eyebrow="Planned academy management platform" title="A clearer view of everyday academy work.">Our planned Flagship Academy Management &amp; Academic Intelligence Platform is designed to help academy teams organize student details, attendance, fee records, classes, teachers and exam results.</SectionHeading>
        <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {CAPABILITIES.map((c) => <li key={c} className="flex items-center gap-2.5 border-b border-white/15 pb-2 text-[15px]"><span className="size-1.5 rounded-full bg-amber" aria-hidden />{c}</li>)}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-[#b8d2dc]">The preview uses illustrative sample data. The platform is a concept, not a live commercial product.</p>
        <Button href="#services" className="mt-6">Explore Our Solutions</Button>
      </AnimatedReveal>
      <AnimatedReveal delay={0.05} y={8} className="min-w-0"><DashboardPreview className="min-w-0" /></AnimatedReveal>
    </div></section>
  );
}
