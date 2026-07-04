"use client";

import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";
import type { Playbook } from "@/lib/types";

const statusStyles: Record<Playbook["status"], string> = {
  draft: "bg-muted/10 text-muted border-muted/25",
  shadow: "bg-ai/10 text-ai border-ai/25",
  active: "bg-verify/10 text-verify border-verify/25",
};

export default function PlaybooksPage() {
  const { state, dispatch } = useStore();

  return (
    <>
      <PageHeader eyebrow="Automation" title="AI Playbooks" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.playbooks.map((p) => (
          <div key={p.id} className="panel rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[14.5px] text-ink">{p.title}</h2>
                <p className="text-[12px] text-muted mt-0.5">{p.department}</p>
              </div>
              <span className={`shrink-0 text-[10px] uppercase tracking-wide font-mono px-1.5 py-0.5 rounded border ${statusStyles[p.status]}`}>
                {p.status}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {p.steps.map((s, i) => (
                <div key={s.id} className="flex items-center gap-2 text-[12.5px] text-ink/80">
                  <span className="text-muted font-mono w-4">{i + 1}.</span> {s.label}
                </div>
              ))}
            </div>

            {p.status !== "draft" && (
              <div className="flex items-center gap-2 text-[12px] text-muted">
                <span>Success rate</span>
                <div className="h-1.5 flex-1 rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full bg-verify rounded-full" style={{ width: `${p.successRate}%` }} />
                </div>
                <span className="font-mono text-ink/80">{p.successRate}%</span>
              </div>
            )}

            {p.status !== "active" && (
              <button
                onClick={() => dispatch({ type: "PROMOTE_PLAYBOOK", id: p.id })}
                className="self-start text-[12px] text-verify border border-verify/25 bg-verify/10 rounded-lg px-3 py-1.5 hover:bg-verify/20 transition-colors"
              >
                Promote to active
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
