import type { ExecutiveAction } from "@/lib/types";

const sourceLabel: Record<ExecutiveAction["source"], string> = {
  meeting: "Meeting decision",
  review: "Review gate",
  escalation: "Escalation",
  ai: "AI flagged",
};

const priorityDot: Record<ExecutiveAction["priority"], string> = {
  high: "bg-danger",
  medium: "bg-warn",
  low: "bg-muted",
};

export default function ExecutiveActions({
  actions,
  onResolve,
}: {
  actions: ExecutiveAction[];
  onResolve: (id: string) => void;
}) {
  const pending = actions.filter((a) => a.status !== "done").length;

  return (
    <div className="panel rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[15px] font-medium">Executive Actions</h2>
        <span className="text-[11px] text-muted font-mono">{pending} pending</span>
      </div>

      <div className="flex flex-col divide-y divide-line">
        {actions.map((action) => (
          <div key={action.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${priorityDot[action.priority]}`} />
            <div className="flex-1 min-w-0">
              <p
                className={`text-[13.5px] leading-snug truncate ${
                  action.status === "done" ? "text-muted line-through" : "text-ink"
                }`}
              >
                {action.title}
              </p>
              <p className="text-[11px] text-muted mt-0.5 font-mono">
                {sourceLabel[action.source]} · {action.dueDate}
              </p>
            </div>
            {action.status !== "done" ? (
              <button
                onClick={() => onResolve(action.id)}
                className="text-[11.5px] text-verify border border-verify/25 bg-verify/10 rounded-md px-2.5 py-1 hover:bg-verify/20 transition-colors shrink-0"
              >
                Resolve
              </button>
            ) : (
              <span className="text-[11px] text-verify shrink-0">Done</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
