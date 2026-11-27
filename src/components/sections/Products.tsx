import { CAPABILITIES } from "@/lib/content";
import Button from "@/components/ui/Button";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import DashboardPreview from "@/components/ui/DashboardPreview";

export default function Products() {
  return (
    <section id="products" className="bg-navy py-20 text-white lg:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
      <AnimatedReveal>
        <SectionHeading dark eyebrow="Our flagship product" title="Academy Management & Academic Intelligence Platform">A centralized platform designed to help academies manage their students, administrative operations, examinations and academic performance.</SectionHeading>
        <ul className="mt-8 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {CAPABILITIES.map((c) => <li key={c} className="flex items-center gap-2.5 border-b border-white/15 pb-2 text-[15px]"><span className="size-1.5 rounded-full bg-amber" aria-hidden />{c}</li>)}
        </ul>
        <p className="mt-6 text-sm text-[#8fb8c9]">The preview shows an illustrative interface with sample data. It is a product concept, not a live commercial deployment.</p>
        <Button href="#services" className="mt-6">Explore Our Solutions</Button>
      </AnimatedReveal>
      <AnimatedReveal delay={0.15}><DashboardPreview /></AnimatedReveal>
    </div></section>
  );
}
