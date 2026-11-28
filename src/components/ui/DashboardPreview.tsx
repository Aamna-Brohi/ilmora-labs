const rows = [
  ["Sample record 01", "Present", "Reviewed"],
  ["Sample record 02", "Present", "Pending"],
  ["Sample record 03", "Not recorded", "Pending"],
] as const;

export default function DashboardPreview({ className = "" }: { className?: string }) {
  return (
    <div className={`border border-white/20 bg-[#f4fafc] text-ink ${className}`} aria-label="Illustrative academy management interface">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#d6e6ee] bg-white px-5 py-4 sm:px-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-blue">Illustrative platform preview</p>
          <h3 className="mt-1 font-heading text-lg font-semibold text-navy">Class activity</h3>
        </div>
        <span className="text-xs font-medium text-muted">Sample data only</span>
      </div>
      <div className="overflow-x-auto px-4 py-3 sm:px-6">
        <table className="w-full min-w-[25rem] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#cfe3ec] text-[10px] font-bold uppercase tracking-[0.08em] text-muted sm:text-xs">
              <th scope="col" className="py-3 pr-4">Student record</th>
              <th scope="col" className="px-3 py-3">Attendance</th>
              <th scope="col" className="py-3 pl-3">Assessment</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([record, attendance, assessment]) => (
              <tr key={record} className="border-b border-[#e1edf2] last:border-0">
                <th scope="row" className="py-4 pr-4 font-medium text-navy">{record}</th>
                <td className="px-3 py-4 text-muted">{attendance}</td>
                <td className="py-4 pl-3 text-muted">{assessment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-[#d6e6ee] px-5 py-3 text-xs leading-relaxed text-muted sm:px-6">Example interface only. This planned platform is a concept, not a live commercial product.</p>
    </div>
  );
}
