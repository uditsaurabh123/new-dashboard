"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";

export default function DepartmentsPage() {
  const { state, dispatch } = useStore();
  const [expanded, setExpanded] = useState<string | null>(state.departments[0]?.id ?? null);
  const [newName, setNewName] = useState("");

  return (
    <>
      <PageHeader eyebrow="Organization" title="Departments" />

      <div className="flex flex-col gap-3">
        {state.departments.map((d) => {
          const deptMembers = state.members.filter((m) => m.departmentId === d.id);
          const isOpen = expanded === d.id;
          return (
            <div key={d.id} className="panel rounded-xl overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : d.id)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <div>
                  <p className="font-display text-[14.5px] text-ink">{d.name}</p>
                  <p className="text-[12px] text-muted mt-0.5">{deptMembers.length} members · {d.roles.length} roles</p>
                </div>
                <span className="text-muted text-sm">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 border-t border-line pt-4 flex flex-col gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Roles</p>
                    <div className="flex flex-wrap gap-2">
                      {d.roles.map((r) => (
                        <span key={r.id} className="text-[12px] px-2.5 py-1 rounded-md border border-line text-ink/80">
                          {r.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted mb-2">Members</p>
                    <div className="flex flex-col gap-2">
                      {deptMembers.map((m) => {
                        const role = d.roles.find((r) => r.id === m.roleId);
                        return (
                          <div key={m.id} className="flex items-center gap-3 text-[13px]">
                            <div
                              className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-mono text-void shrink-0"
                              style={{ backgroundColor: m.avatarColor }}
                            >
                              {m.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <span className="text-ink">{m.name}</span>
                            <span className="text-muted">{role?.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="New member name"
                      className="flex-1 bg-white/[0.03] border border-line rounded-lg px-3 py-1.5 text-[13px] text-ink placeholder:text-muted focus:outline-none focus:border-verify/40"
                    />
                    <button
                      onClick={() => {
                        if (!newName.trim() || d.roles.length === 0) return;
                        dispatch({ type: "ADD_MEMBER", departmentId: d.id, name: newName.trim(), roleId: d.roles[0].id });
                        setNewName("");
                      }}
                      className="text-[12.5px] text-verify border border-verify/25 bg-verify/10 rounded-lg px-3 py-1.5 hover:bg-verify/20 transition-colors shrink-0"
                    >
                      Add member
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
