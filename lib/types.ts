export type ID = string;

export type Role = { id: ID; name: string };
export type Member = { id: ID; name: string; roleId: ID; departmentId: ID; avatarColor: string };
export type Department = { id: ID; name: string; roles: Role[]; memberIds: ID[] };

export type ChecklistItem = { id: ID; label: string; done: boolean };
export type Step = { id: ID; label: string; done: boolean };
export type Evidence = { id: ID; label: string; uploadedBy: string; type: "photo" | "file" | "signature" };
export type Review = { id: ID; reviewer: string; status: "pending" | "approved" | "rejected"; note?: string };
export type Comment = { id: ID; author: string; text: string; at: string };
export type ActivityEntry = { id: ID; text: string; at: string };

export type Task = {
  id: ID;
  title: string;
  departmentId: ID;
  assignee: string;
  status: "open" | "in_review" | "verified" | "escalated";
  checklist: ChecklistItem[];
  steps: Step[];
  evidence: Evidence[];
  reviews: Review[];
  comments: Comment[];
  activity: ActivityEntry[];
};

export type PlaybookStep = { id: ID; label: string };
export type Playbook = {
  id: ID;
  title: string;
  department: string;
  status: "draft" | "shadow" | "active";
  successRate: number;
  steps: PlaybookStep[];
};

export type WorkflowStage = { id: ID; name: string; taskIds: ID[] };
export type Workflow = { id: ID; name: string; stages: WorkflowStage[] };

export type Lesson = { id: ID; title: string; durationMins: number };
export type TrainingProgress = { memberId: ID; lessonId: ID; percent: number };
export type Training = { id: ID; title: string; lessons: Lesson[] };

export type Decision = { id: ID; text: string; convertedTaskId?: ID };
export type Meeting = { id: ID; title: string; date: string; decisions: Decision[] };

export type AuditEntry = { id: ID; text: string; at: string; actor: string };

export type AIRecommendation = {
  id: ID;
  title: string;
  rationale: string;
  impact: "low" | "medium" | "high";
  department?: string;
  dismissed?: boolean;
};

export type ExecutiveAction = {
  id: ID;
  title: string;
  source: "meeting" | "review" | "escalation" | "ai";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  status: "pending" | "in_progress" | "done";
};

export type Organization = {
  id: ID;
  name: string;
  plan: string;
  createdAt: string;
};
