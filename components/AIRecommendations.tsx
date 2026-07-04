import type { AIRecommendation } from "@/lib/types";

const impactStyles: Record<AIRecommendation["impact"], string> = {
  high: "bg-danger/10 text-danger border-danger/25",
  medium: "bg-warn/10 text-warn border-warn/25",
  low: "bg-muted/10 text-muted border-muted/25",
};

export default function AIRecommendations({
  items,
  onDismiss,
}: {
  items: AIRecommendation[];
  onDismiss?: (id: string) => void;
}) {
  return (
    <div className="panel rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[15px] font-medium">AI Recommendations</h2>
        <span className="text-[11px] text-ai font-mono flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-ai" />
          {items.length} active
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {items.length === 0 && (
          <p className="text-[12.5px] text-muted py-4 text-center">No open recommendations. Clear queue.</p>
        )}
        {items.map((rec) => (
          <div key={rec.id} className="rounded-lg border border-line p-3.5 bg-white/[0.015]">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13.5px] text-ink leading-snug">{rec.title}</p>
              <span
                className={`shrink-0 text-[10px] uppercase tracking-wide font-mono px-1.5 py-0.5 rounded border ${impactStyles[rec.impact]}`}
              >
                {rec.impact}
              </span>
            </div>
            <p className="text-[12px] text-muted mt-1.5 leading-relaxed">{rec.rationale}</p>
            <div className="flex items-center justify-between mt-2">
              {rec.department ? (
                <p className="text-[11px] text-ai/70 font-mono">{rec.department}</p>
              ) : <span />}
              {onDismiss && (
                <button
                  onClick={() => onDismiss(rec.id)}
                  className="text-[11px] text-muted hover:text-ink transition-colors"
                >
                  Dismiss
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
