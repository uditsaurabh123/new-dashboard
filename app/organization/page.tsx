"use client";

import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";
import { reliabilityScore } from "@/lib/derived";

export default function OrganizationPage() {
  const { state } = useStore();
  const { organization, departments, members, tasks } = state;

  return (
    <>
      <PageHeader eyebrow="Organization" title={organization.name} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="panel rounded-xl p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Plan</p>
          <p className="font-mono text-xl text-ink">{organization.plan}</p>
        </div>
        <div className="panel rounded-xl p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Created</p>
          <p className="font-mono text-xl text-ink">{organization.createdAt}</p>
        </div>
        <div className="panel rounded-xl p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Reliability Score</p>
          <p className="font-mono text-xl text-verify">{reliabilityScore(tasks)}%</p>
        </div>
      </div>

      <h2 className="font-display text-[15px] font-medium mb-4">Departments</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {departments.map((d) => {
          const deptMembers = members.filter((m) => m.departmentId === d.id);
          const deptTasks = tasks.filter((t) => t.departmentId === d.id);
          return (
            <div key={d.id} className="panel rounded-xl p-4 flex flex-col gap-3">
              <p className="font-display text-[14px] text-ink">{d.name}</p>
              <div className="flex gap-4 text-[12px] text-muted">
                <span>{deptMembers.length} members</span>
                <span>{d.roles.length} roles</span>
                <span>{deptTasks.length} tasks</span>
              </div>
              <div className="flex -space-x-2">
                {deptMembers.slice(0, 5).map((m) => (
                  <div
                    key={m.id}
                    title={m.name}
                    className="h-7 w-7 rounded-full border-2 border-void flex items-center justify-center text-[10px] font-mono text-void"
                    style={{ backgroundColor: m.avatarColor }}
                  >
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
