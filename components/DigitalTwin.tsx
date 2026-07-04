type DigitalTwinSnapshot = {
  reliabilityScore: number;
  departments: { name: string; health: number }[];
  openEscalations: number;
  activeWorkflows: number;
};

function RadialGauge({ score }: { score: number }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
        <circle cx="55" cy="55" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle
          cx="55"
          cy="55"
          r={r}
          fill="none"
          stroke="#3DDC97"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl text-ink">{score}</span>
        <span className="text-[10px] text-muted uppercase tracking-wide">reliability</span>
      </div>
    </div>
  );
}

export default function DigitalTwin({ data }: { data: DigitalTwinSnapshot }) {
  return (
    <div className="panel rounded-xl p-5 flex flex-col gap-5">
      <h2 className="font-display text-[15px] font-medium">Digital Twin</h2>

      <div className="flex items-center gap-6">
        <RadialGauge score={data.reliabilityScore} />
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex justify-between text-[12.5px]">
            <span className="text-muted">Open escalations</span>
            <span className="font-mono text-warn">{data.openEscalations}</span>
          </div>
          <div className="flex justify-between text-[12.5px]">
            <span className="text-muted">Active workflows</span>
            <span className="font-mono text-ai">{data.activeWorkflows}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-1">
        <p className="text-[11px] uppercase tracking-wider text-muted">Department health</p>
        {data.departments.map((d) => (
          <div key={d.name} className="flex items-center gap-3">
            <span className="text-[12.5px] text-ink/80 w-24 shrink-0">{d.name}</span>
            <div className="h-1.5 flex-1 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className={`h-full rounded-full ${d.health >= 85 ? "bg-verify" : d.health >= 70 ? "bg-warn" : "bg-danger"}`}
                style={{ width: `${d.health}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-muted w-8 text-right">{d.health}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
