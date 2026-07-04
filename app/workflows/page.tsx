"use client";

import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";

export default function WorkflowsPage() {
  const { state, dispatch } = useStore();

  return (
    <>
      <PageHeader eyebrow="Automation" title="Workflows" />

      <div className="flex flex-col gap-8">
        {state.workflows.map((w) => (
          <div key={w.id}>
            <h2 className="font-display text-[14.5px] text-ink mb-3">{w.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {w.stages.map((stage) => (
                <div key={stage.id} className="panel rounded-xl p-4 flex flex-col gap-2.5 min-h-[140px]">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] uppercase tracking-wider text-muted">{stage.name}</p>
                    <span className="text-[11px] font-mono text-muted">{stage.taskIds.length}</span>
                  </div>
                  {stage.taskIds.map((taskId) => {
                    const task = state.tasks.find((t) => t.id === taskId);
                    if (!task) return null;
                    const nextStage = w.stages[w.stages.findIndex((s) => s.id === stage.id) + 1];
                    return (
                      <div key={taskId} className="rounded-lg border border-line p-2.5 bg-white/[0.02]">
                        <p className="text-[12.5px] text-ink leading-snug">{task.title}</p>
                        <p className="text-[11px] text-muted mt-1 font-mono">{task.assignee}</p>
                        {nextStage && (
                          <button
                            onClick={() =>
                              dispatch({ type: "MOVE_TASK_STAGE", workflowId: w.id, taskId, toStageId: nextStage.id })
                            }
                            className="mt-2 text-[11px] text-ai border border-ai/25 bg-ai/10 rounded-md px-2 py-1 hover:bg-ai/20 transition-colors"
                          >
                            Move to {nextStage.name} →
                          </button>
                        )}
                      </div>
                    );
                  })}
                  {stage.taskIds.length === 0 && (
                    <p className="text-[11.5px] text-muted italic">Empty</p>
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
