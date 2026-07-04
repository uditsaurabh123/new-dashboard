import type {
  Organization, Department, Task, Playbook, Workflow, Training,
  Meeting, AuditEntry, AIRecommendation, ExecutiveAction,
} from "./types";

export const seedOrganization: Organization = {
  id: "org1",
  name: "Acme Manufacturing Co.",
  plan: "Growth",
  createdAt: "2024-11-02",
};

export const seedDepartments: Department[] = [
  {
    id: "d1", name: "Operations",
    roles: [{ id: "r1", name: "Ops Manager" }, { id: "r2", name: "Line Supervisor" }],
    memberIds: ["m1", "m2"],
  },
  {
    id: "d2", name: "Logistics",
    roles: [{ id: "r3", name: "Dispatcher" }, { id: "r4", name: "Warehouse Lead" }],
    memberIds: ["m3", "m4"],
  },
  {
    id: "d3", name: "HR",
    roles: [{ id: "r5", name: "HR Partner" }],
    memberIds: ["m5"],
  },
  {
    id: "d4", name: "Procurement",
    roles: [{ id: "r6", name: "Buyer" }],
    memberIds: ["m6"],
  },
];

export const seedMembers = [
  { id: "m1", name: "Ravi Shah", roleId: "r1", departmentId: "d1", avatarColor: "#3DDC97" },
  { id: "m2", name: "Neha Kapoor", roleId: "r2", departmentId: "d1", avatarColor: "#7C8CFF" },
  { id: "m3", name: "Arjun Mehta", roleId: "r3", departmentId: "d2", avatarColor: "#F0A83C" },
  { id: "m4", name: "Divya Rao", roleId: "r4", departmentId: "d2", avatarColor: "#F1667A" },
  { id: "m5", name: "Kabir Sethi", roleId: "r5", departmentId: "d3", avatarColor: "#3DDC97" },
  { id: "m6", name: "Simran Bhatia", roleId: "r6", departmentId: "d4", avatarColor: "#7C8CFF" },
];

export const seedTasks: Task[] = [
  {
    id: "t1", title: "Cold-chain temperature log — Shift A", departmentId: "d1", assignee: "Neha Kapoor",
    status: "in_review",
    checklist: [
      { id: "c1", label: "Record temp at 6am", done: true },
      { id: "c2", label: "Record temp at 12pm", done: true },
      { id: "c3", label: "Record temp at 6pm", done: false },
    ],
    steps: [{ id: "s1", label: "Calibrate sensor", done: true }, { id: "s2", label: "Log reading", done: true }],
    evidence: [{ id: "e1", label: "temp_log_shiftA.jpg", uploadedBy: "Neha Kapoor", type: "photo" }],
    reviews: [{ id: "rv1", reviewer: "Ravi Shah", status: "pending" }],
    comments: [{ id: "cm1", author: "Ravi Shah", text: "Waiting on the 6pm reading before I can sign off.", at: "2h ago" }],
    activity: [{ id: "a1", text: "Task created from SOP 'Cold Chain Handling'", at: "1d ago" }],
  },
  {
    id: "t2", title: "Vendor onboarding — Meridian Foods", departmentId: "d4", assignee: "Simran Bhatia",
    status: "open",
    checklist: [{ id: "c4", label: "Collect W9", done: false }, { id: "c5", label: "Verify insurance", done: false }],
    steps: [{ id: "s3", label: "Send onboarding packet", done: true }],
    evidence: [],
    reviews: [],
    comments: [],
    activity: [{ id: "a2", text: "Task assigned to Simran Bhatia", at: "3d ago" }],
  },
  {
    id: "t3", title: "Night shift evidence — Loading Dock 2", departmentId: "d2", assignee: "Arjun Mehta",
    status: "escalated",
    checklist: [{ id: "c6", label: "Photo of sealed pallets", done: false }],
    steps: [],
    evidence: [],
    reviews: [{ id: "rv2", reviewer: "Divya Rao", status: "rejected", note: "No evidence submitted for 3 consecutive nights." }],
    comments: [{ id: "cm2", author: "Divya Rao", text: "This is the third missed submission this week.", at: "5h ago" }],
    activity: [{ id: "a3", text: "Escalated after missed SLA", at: "5h ago" }],
  },
  {
    id: "t4", title: "ID verification — new hires batch #12", departmentId: "d3", assignee: "Kabir Sethi",
    status: "verified",
    checklist: [{ id: "c7", label: "Check govt ID", done: true }, { id: "c8", label: "Cross-check with HRMS", done: true }],
    steps: [{ id: "s4", label: "Run background check", done: true }],
    evidence: [{ id: "e2", label: "id_scans_batch12.pdf", uploadedBy: "Kabir Sethi", type: "file" }],
    reviews: [{ id: "rv3", reviewer: "HR Lead", status: "approved" }],
    comments: [],
    activity: [{ id: "a4", text: "Verified and closed", at: "1d ago" }],
  },
  {
    id: "t5", title: "QC sampling — Batch 4471", departmentId: "d1", assignee: "Ravi Shah",
    status: "verified",
    checklist: [{ id: "c9", label: "Pull 1-in-10 sample", done: true }],
    steps: [],
    evidence: [{ id: "e3", label: "qc_batch4471.jpg", uploadedBy: "Ravi Shah", type: "photo" }],
    reviews: [{ id: "rv4", reviewer: "Ops QA", status: "approved" }],
    comments: [],
    activity: [{ id: "a5", text: "Passed QC review", at: "2d ago" }],
  },
];

export const seedPlaybooks: Playbook[] = [
  {
    id: "p1", title: "Cold Chain Handling", department: "Operations", status: "active", successRate: 96,
    steps: [{ id: "ps1", label: "Calibrate sensors" }, { id: "ps2", label: "Log every 6 hours" }, { id: "ps3", label: "Escalate on breach" }],
  },
  {
    id: "p2", title: "Vendor Escalation v2", department: "Procurement", status: "shadow", successRate: 96,
    steps: [{ id: "ps4", label: "Flag late delivery" }, { id: "ps5", label: "Auto-notify buyer" }, { id: "ps6", label: "Escalate after 48h" }],
  },
  {
    id: "p3", title: "Vendor Onboarding", department: "Procurement", status: "active", successRate: 88,
    steps: [{ id: "ps7", label: "Send packet" }, { id: "ps8", label: "Collect compliance docs" }, { id: "ps9", label: "Approve vendor" }],
  },
  {
    id: "p4", title: "Night Shift Checklist", department: "Logistics", status: "draft", successRate: 0,
    steps: [{ id: "ps10", label: "Seal pallets" }, { id: "ps11", label: "Photo evidence" }],
  },
];

export const seedWorkflows: Workflow[] = [
  {
    id: "w1", name: "Vendor Onboarding Pipeline",
    stages: [
      { id: "ws1", name: "Intake", taskIds: ["t2"] },
      { id: "ws2", name: "Compliance Review", taskIds: [] },
      { id: "ws3", name: "Approved", taskIds: [] },
    ],
  },
  {
    id: "w2", name: "Daily Evidence Pipeline",
    stages: [
      { id: "ws4", name: "Submitted", taskIds: ["t1"] },
      { id: "ws5", name: "Under Review", taskIds: [] },
      { id: "ws6", name: "Verified", taskIds: ["t4", "t5"] },
    ],
  },
];

export const seedTraining: Training[] = [
  { id: "tr1", title: "Cold Chain Compliance", lessons: [{ id: "l1", title: "Why temperature logging matters", durationMins: 8 }, { id: "l2", title: "Using the sensor kit", durationMins: 12 }] },
  { id: "tr2", title: "New Hire Onboarding", lessons: [{ id: "l3", title: "Company policies", durationMins: 15 }, { id: "l4", title: "Safety basics", durationMins: 10 }] },
  { id: "tr3", title: "Escalation Handling", lessons: [{ id: "l5", title: "When to escalate", durationMins: 6 }] },
];

export const seedTrainingProgress = [
  { memberId: "m2", lessonId: "l1", percent: 100 },
  { memberId: "m2", lessonId: "l2", percent: 40 },
  { memberId: "m5", lessonId: "l3", percent: 100 },
  { memberId: "m5", lessonId: "l4", percent: 70 },
  { memberId: "m3", lessonId: "l5", percent: 20 },
];

export const seedMeetings: Meeting[] = [
  {
    id: "mt1", title: "Ops Weekly Sync", date: "Jul 2",
    decisions: [
      { id: "dc1", text: "Reduce QC sampling to 1-in-10 for stable product lines" },
      { id: "dc2", text: "Move night shift evidence checklist to mandatory photo proof" },
    ],
  },
  {
    id: "mt2", title: "Vendor Risk Review", date: "Jun 29",
    decisions: [{ id: "dc3", text: "Onboard Meridian Foods pending compliance docs" }],
  },
];

export const seedAuditLog: AuditEntry[] = [
  { id: "au1", text: "Task 'ID verification — new hires batch #12' verified", at: "1d ago", actor: "Kabir Sethi" },
  { id: "au2", text: "Task 'Night shift evidence — Loading Dock 2' escalated", at: "5h ago", actor: "System" },
  { id: "au3", text: "Playbook 'Cold Chain Handling' promoted to active", at: "9d ago", actor: "Ravi Shah" },
  { id: "au4", text: "Meeting 'Ops Weekly Sync' decisions logged", at: "2d ago", actor: "System" },
];

export const seedRecommendations: AIRecommendation[] = [
  { id: "r1", title: "Reassign 4 overdue evidence reviews in Logistics", rationale: "Reviewer backlog exceeds 48h SLA; reassigning to 2 available reviewers clears queue by EOD.", impact: "high", department: "Logistics" },
  { id: "r2", title: "Escalate recurring checklist failure in Onboarding SOP", rationale: "Step 'ID verification' has failed evidence review 5 times this week across 3 members.", impact: "high", department: "HR" },
  { id: "r3", title: "Promote draft playbook 'Vendor Escalation v2' to active", rationale: "Shadow-run for 9 days with 96% success rate against the current live playbook.", impact: "medium", department: "Procurement" },
];

export const seedExecutiveActions: ExecutiveAction[] = [
  { id: "a1", title: "Approve revised SOP for cold-chain handling", source: "review", priority: "high", dueDate: "Today", status: "pending" },
  { id: "a2", title: "Decision from Ops sync: reduce QC sampling to 1-in-10", source: "meeting", priority: "medium", dueDate: "Tomorrow", status: "pending" },
  { id: "a3", title: "Escalation: repeated missed evidence in Night Shift", source: "escalation", priority: "high", dueDate: "Today", status: "in_progress" },
  { id: "a4", title: "AI flagged: playbook drift in Vendor Onboarding", source: "ai", priority: "low", dueDate: "This week", status: "pending" },
];
