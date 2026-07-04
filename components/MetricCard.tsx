export type Metric = {
  id: string;
  label: string;
  value: number;
  unit?: string;
  delta?: number;
  trend?: "up" | "down" | "flat";
};

export default function MetricCard({ metric }: { metric: Metric }) {
  const { label, value, unit, delta, trend } = metric;
  const deltaColor =
    trend === "up" ? "text-verify" : trend === "down" ? "text-danger" : "text-muted";
  const arrow = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";

  return (
    <div className="panel rounded-xl p-4 flex flex-col gap-3">
      <p className="text-[12px] text-muted">{label}</p>
      <div className="flex items-end justify-between">
        <span className="font-mono text-2xl font-medium text-ink">
          {value}
          {unit && <span className="text-sm text-muted ml-0.5">{unit}</span>}
        </span>
        {delta !== undefined && (
          <span className={`text-[12px] font-mono ${deltaColor}`}>
            {arrow} {Math.abs(delta)}%
          </span>
        )}
      </div>
    </div>
  );
}
