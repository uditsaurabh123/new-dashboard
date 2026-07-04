import type { Task, Department } from "./types";

export function reliabilityScore(tasks: Task[]) {
  if (tasks.length === 0) return 100;
  const verified = tasks.filter((t) => t.status === "verified").length;
  return Math.round((verified / tasks.length) * 100);
}

export function computeMetrics(tasks: Task[]) {
  const verified = tasks.filter((t) => t.status === "verified").length;
  const escalated = tasks.filter((t) => t.status === "escalated").length;
  const inReview = tasks.filter((t) => t.status === "in_review").length;

  return [
    { id: "m1", label: "Reliability Score", value: reliabilityScore(tasks), unit: "%", trend: "up" as const },
    { id: "m2", label: "Tasks Verified", value: verified, trend: "up" as const },
    { id: "m3", label: "Open Escalations", value: escalated, trend: escalated > 0 ? ("down" as const) : ("flat" as const) },
    { id: "m4", label: "In Review", value: inReview, trend: "flat" as const },
    { id: "m5", label: "Total Tasks", value: tasks.length, trend: "flat" as const },
  ];
}

export function departmentHealth(dept: Department, tasks: Task[]) {
  const deptTasks = tasks.filter((t) => t.departmentId === dept.id);
  if (deptTasks.length === 0) return 100;
  const verified = deptTasks.filter((t) => t.status === "verified").length;
  const escalated = deptTasks.filter((t) => t.status === "escalated").length;
  return Math.max(0, Math.round((verified / deptTasks.length) * 100 - escalated * 10));
}

export function computeDigitalTwin(departments: Department[], tasks: Task[], activeWorkflows: number) {
  return {
    reliabilityScore: reliabilityScore(tasks),
    openEscalations: tasks.filter((t) => t.status === "escalated").length,
    activeWorkflows,
    departments: departments.map((d) => ({ name: d.name, health: departmentHealth(d, tasks) })),
  };
}
