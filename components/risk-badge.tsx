export function RiskBadge({ bucket }: { bucket: string }) {
  const styles = {
    Low: "bg-emerald-100 text-emerald-800",
    Medium: "bg-amber-100 text-amber-800",
    High: "bg-orange-100 text-orange-900",
    Extreme: "bg-red-100 text-red-900"
  }[bucket] ?? "bg-slate-100 text-slate-800";

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>{bucket} Risk</span>;
}
