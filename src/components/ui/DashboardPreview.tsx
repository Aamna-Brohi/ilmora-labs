"use client";
import { motion, useReducedMotion } from "framer-motion";

const bars = [38, 52, 46, 64, 58, 74, 92];
const rows = [["Ayesha K.", "Paid", false], ["Bilal R.", "Overdue", true], ["Hira M.", "Paid", false]] as const;

export default function DashboardPreview({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`overflow-hidden rounded-xl border border-[#cfe3ec] bg-white text-sm text-ink shadow-[0_30px_60px_-28px_rgba(5,63,92,0.55)] ${className}`} role="img" aria-label="Illustrative academy dashboard preview with sample data">
      <div className="flex items-center gap-1.5 border-b border-[#d6e6ee] bg-[#eaf3f7] px-4 py-3 font-heading text-[13px] font-semibold text-navy">
        <i className="size-2 rounded-full bg-[#b9d3de]" /><i className="size-2 rounded-full bg-[#b9d3de]" /><i className="size-2 rounded-full bg-[#b9d3de]" /><span className="ml-2">Academy dashboard</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2.5">
          {[["Students", "248"], ["Fees collected", "86%"], ["Avg. score", "72%"]].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-[#f1f8fb] px-3 py-2"><small className="block text-xs text-muted">{k}</small><strong className="font-heading text-xl text-navy">{v}</strong></div>
          ))}
        </div>
        <div className="my-4 flex h-24 items-end gap-2">
          {bars.map((h, i) => (
            <motion.i key={i} className={`flex-1 rounded-t ${i === 6 ? "bg-gradient-to-b from-navy to-blue" : "bg-gradient-to-b from-blue to-[#bfe6f1]"}`}
              style={{ height: `${h}%`, originY: 1 }} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.9 + i * 0.07, duration: 0.8, ease: "easeOut" }} />
          ))}
        </div>
        {rows.map(([n, s, o]) => (
          <div key={n} className="flex items-center justify-between border-t border-[#e4eff4] py-2">
            <span>{n}</span><em className={`rounded-full px-2.5 py-0.5 text-xs font-bold not-italic ${o ? "bg-[#ffe3a6] text-[#7a4b00]" : "bg-aqua text-navy"}`}>{s}</em>
          </div>
        ))}
        <p className="mt-2 text-[11px] text-[#5d7886]">Sample data for illustration only</p>
      </div>
    </div>
  );
}
