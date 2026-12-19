import type { EvalStatus } from "@/lib/data";

export const statusStyles: Record<EvalStatus, { badge: string; dot: string }> = {
  Live: { badge: "border-live/30 bg-live/5 text-live", dot: "bg-live" },
  Built: { badge: "border-ink/20 bg-ink/[0.03] text-ink", dot: "bg-ink" },
  "In progress": { badge: "border-warn/30 bg-warn/5 text-warn", dot: "bg-warn" },
};

export default function StatusBadge({
  status,
  className = "",
}: {
  status: EvalStatus;
  className?: string;
}) {
  const style = statusStyles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] ${style.badge} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}
