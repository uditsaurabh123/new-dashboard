"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";
import type { Task } from "@/lib/types";

const statusStyles: Record<Task["status"], string> = {
  open: "bg-muted/10 text-muted border-muted/25",
  in_review: "bg-warn/10 text-warn border-warn/25",
  verified: "bg-verify/10 text-verify border-verify/25",
  escalated: "bg-danger/10 text-danger border-danger/25",
};

const statusLabel: Record<Task["status"], string> = {
  open: "Open",
  in_review: "In review",
  verified: "Verified",
  escalated: "Escalated",
};

export default function TasksPage() {
  const { state, dispatch } = useStore();
  const [filter, setFilter] = useState<Task["status"] | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(state.tasks[0]?.id ?? null);
  const [commentText, setCommentText] = useState("");

  const filtered = filter === "all" ? state.tasks : state.tasks.filter((t) => t.status === filter);
  const selected = state.tasks.find((t) => t.id === selectedId) ?? null;
  const dept = selected ? state.departments.find((d) => d.id === selected.departmentId) : null;

  return (
    <>
      <PageHeader eyebrow="Execution" title="Tasks" />

      <div className="flex gap-2 mb-5">
        {(["all", "open", "in_review", "verified", "escalated"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`text-[12.5px] px-3 py-1.5 rounded-full border transition-colors ${
              filter === s ? "border-verify/30 bg-verify/10 text-verify" : "border-line text-muted hover:text-ink"
            }`}
          >
            {s === "all" ? "All" : statusLabel[s]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        <div className="xl:col-span-2 flex flex-col gap-2">
          {filtered.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedId(t.id)}
              className={`text-left panel rounded-xl p-4 transition-colors ${
                selectedId === t.id ? "border-verify/30" : "hover:border-white/15"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13.5px] text-ink leading-snug">{t.title}</p>
                <span className={`shrink-0 text-[10px] uppercase tracking-wide font-mono px-1.5 py-0.5 rounded border ${statusStyles[t.status]}`}>
                  {statusLabel[t.status]}
                </span>
              </div>
              <p className="text-[11.5px] text-muted mt-1.5 font-mono">{t.assignee}</p>
            </button>
          ))}
          {filtered.length === 0 && <p className="text-[13px] text-muted py-6 text-center">No tasks in this filter.</p>}
        </div>

        <div className="xl:col-span-3">
          {selected ? (
            <div className="panel rounded-xl p-5 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[16px] text-ink leading-snug">{selected.title}</h2>
                  <p className="text-[12px] text-muted mt-1 font-mono">{dept?.name} · {selected.assignee}</p>
                </div>
                <span className={`shrink-0 text-[10px] uppercase tracking-wide font-mono px-1.5 py-0.5 rounded border ${statusStyles[selected.status]}`}>
                  {statusLabel[selected.status]}
                </span>
              </div>

              {selected.checklist.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Checklist</p>
                  <div className="flex flex-col gap-1.5">
                    {selected.checklist.map((c) => (
                      <label key={c.id} className="flex items-center gap-2.5 text-[13px] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={c.done}
                          onChange={() => dispatch({ type: "TOGGLE_CHECKLIST_ITEM", taskId: selected.id, itemId: c.id })}
                          className="accent-[#3DDC97] h-3.5 w-3.5"
                        />
                        <span className={c.done ? "text-muted line-through" : "text-ink"}>{c.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {selected.evidence.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Evidence</p>
                  <div className="flex flex-col gap-1.5">
                    {selected.evidence.map((e) => (
                      <div key={e.id} className="flex items-center gap-2 text-[12.5px] text-ink/80">
                        <span className="text-muted">📎</span> {e.label}
                        <span className="text-muted">· {e.uploadedBy}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selected.reviews.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Reviews</p>
                  {selected.reviews.map((r) => (
                    <div key={r.id} className="text-[12.5px] text-ink/80 flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          r.status === "approved" ? "bg-verify" : r.status === "rejected" ? "bg-danger" : "bg-warn"
                        }`}
                      />
                      {r.reviewer} — {r.status}
                      {r.note && <span className="text-muted">· {r.note}</span>}
                    </div>
                  ))}
                </div>
              )}

              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Comments</p>
                <div className="flex flex-col gap-2 mb-2">
                  {selected.comments.map((c) => (
                    <div key={c.id} className="text-[12.5px]">
                      <span className="text-ink font-medium">{c.author}</span>{" "}
                      <span className="text-muted">· {c.at}</span>
                      <p className="text-ink/80 mt-0.5">{c.text}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment"
                    className="flex-1 bg-white/[0.03] border border-line rounded-lg px-3 py-1.5 text-[13px] text-ink placeholder:text-muted focus:outline-none focus:border-verify/40"
                  />
                  <button
                    onClick={() => {
                      if (!commentText.trim()) return;
                      dispatch({ type: "ADD_COMMENT", taskId: selected.id, text: commentText.trim(), author: "You" });
                      setCommentText("");
                    }}
                    className="text-[12.5px] text-ink border border-line rounded-lg px-3 py-1.5 hover:bg-white/[0.04] transition-colors"
                  >
                    Post
                  </button>
                </div>
              </div>

              {selected.status !== "verified" && (
                <button
                  onClick={() => dispatch({ type: "VERIFY_TASK", taskId: selected.id })}
                  className="self-start text-[12.5px] text-verify border border-verify/25 bg-verify/10 rounded-lg px-3.5 py-2 hover:bg-verify/20 transition-colors"
                >
                  Mark verified
                </button>
              )}

              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Activity</p>
                <div className="flex flex-col gap-1">
                  {selected.activity.map((a) => (
                    <p key={a.id} className="text-[12px] text-muted">{a.text} · {a.at}</p>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="panel rounded-xl p-10 text-center text-muted text-[13px]">Select a task to view details.</div>
          )}
        </div>
      </div>
    </>
  );
}
