import { cn } from "@/lib/utils";
type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "ghost" | "dark" };
export function buttonClass(variant: Props["variant"] = "primary") {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 py-3 font-bold transition-colors active:scale-[0.98]",
    variant === "primary" && "bg-amber text-navy hover:bg-[#ffc247]",
    variant === "ghost" && "border-2 border-white/50 text-white hover:border-white hover:bg-white/10",
    variant === "dark" && "bg-navy text-white hover:bg-ink",
  );
}
export default function Button({ variant, className, ...p }: Props) {
  return <a {...p} className={cn(buttonClass(variant), className)} />;
}
