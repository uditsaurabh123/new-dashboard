"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";

const navItems = [
  { label: "Organization", icon: "◈", href: "/organization" },
  { label: "Departments", icon: "▤", href: "/departments" },
  { label: "Tasks", icon: "▣", href: "/tasks" },
  { label: "AI Playbooks", icon: "◆", href: "/playbooks" },
  { label: "Workflows", icon: "⌁", href: "/workflows" },
  { label: "Training", icon: "▧", href: "/training" },
  { label: "Executive Dashboard", icon: "◉", href: "/dashboard" },
  { label: "Meetings", icon: "▦", href: "/meetings" },
  { label: "Audit Log", icon: "▥", href: "/audit" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { state, dispatch } = useStore();
  const openTasks = state.tasks.filter((t) => t.status !== "verified").length;

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-line px-4 py-6 sticky top-0 h-screen">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="h-7 w-7 rounded-md bg-verify/15 border border-verify/30 flex items-center justify-center">
          <span className="text-verify text-sm font-display">Y</span>
        </div>
        <span className="font-display font-semibold tracking-tight text-[15px]">WorkYodha</span>
      </div>

      <nav className="flex flex-col gap-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
                isActive
                  ? "bg-verify/10 text-ink border border-verify/25"
                  : "text-muted hover:text-ink hover:bg-white/[0.03] border border-transparent"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={`text-[13px] ${isActive ? "text-verify" : "text-muted group-hover:text-ink"}`}>
                  {item.icon}
                </span>
                {item.label}
              </span>
              {item.href === "/tasks" && openTasks > 0 && (
                <span className="text-[11px] text-muted font-mono">{openTasks}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-2">
        <div className="panel rounded-xl p-3.5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Data mode</p>
          <p className="text-[12.5px] font-mono text-ink/80">Dummy data · in-memory</p>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-warn animate-pulse" />
            <span className="text-[11px] text-muted">Not connected to Django</span>
          </div>
        </div>
        <button
          onClick={() => {
            if (confirm("Reset all dummy data back to the original seed?")) {
              dispatch({ type: "RESET_ALL" });
            }
          }}
          className="text-[12px] text-muted hover:text-ink border border-line rounded-lg py-2 transition-colors"
        >
          Reset demo data
        </button>
      </div>
    </aside>
  );
}
