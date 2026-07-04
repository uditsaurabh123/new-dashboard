"use client";

import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";

export default function MeetingsPage() {
  const { state, dispatch } = useStore();

  return (
    <>
      <PageHeader eyebrow="Governance" title="Meetings" />

      <div className="flex flex-col gap-4">
        {state.meetings.map((m) => (
          <div key={m.id} className="panel rounded-xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[14.5px] text-ink">{m.title}</h2>
              <span className="text-[12px] text-muted font-mono">{m.date}</span>
            </div>
            <div className="flex flex-col gap-2">
              {m.decisions.map((d) => (
                <div key={d.id} className="flex items-center justify-between gap-3 rounded-lg border border-line p-3 bg-white/[0.015]">
                  <p className="text-[13px] text-ink/90 leading-snug">{d.text}</p>
                  {d.convertedTaskId ? (
                    <span className="text-[11px] text-verify shrink-0">Task created</span>
                  ) : (
                    <button
                      onClick={() => dispatch({ type: "CONVERT_DECISION_TO_TASK", meetingId: m.id, decisionId: d.id })}
                      className="text-[11.5px] text-ai border border-ai/25 bg-ai/10 rounded-md px-2.5 py-1 hover:bg-ai/20 transition-colors shrink-0"
                    >
                      Convert to task
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
