import { cn } from "@/lib/utils";
export default function SectionHeading({ eyebrow, title, children, dark, className }: { eyebrow?: string; title: string; children?: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <p className={cn("mb-3 text-sm font-bold uppercase tracking-[0.16em]", dark ? "text-aqua" : "text-blue")}>{eyebrow}</p>}
      <h2 className={cn("text-3xl font-bold sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-navy")}>{title}</h2>
      {children && <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-[#cfe7f0]" : "text-muted")}>{children}</p>}
    </div>
  );
}
