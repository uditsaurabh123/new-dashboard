"use client";

import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";

export default function AuditPage() {
  const { state } = useStore();

  return (
    <>
      <PageHeader eyebrow="Governance" title="Audit Log" />

      <div className="panel rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-3 border-b border-line text-[11px] uppercase tracking-wider text-muted">
          <span>Event</span>
          <span>Actor</span>
          <span>When</span>
        </div>
        <div className="divide-y divide-line">
          {state.auditLog.map((entry) => (
            <div key={entry.id} className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-3.5 items-center">
              <p className="text-[13px] text-ink/90">{entry.text}</p>
              <span className="text-[12px] text-muted font-mono whitespace-nowrap">{entry.actor}</span>
              <span className="text-[12px] text-muted font-mono whitespace-nowrap">{entry.at}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11.5px] text-muted mt-3">
        This log updates automatically as actions happen across Tasks, Playbooks, Executive Actions, and Meetings.
      </p>
    </>
  );
}
