"use client";

import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import * as seed from "./seedData";
import type {
  Department, Task, Playbook, Workflow, Training, Meeting, AuditEntry,
  AIRecommendation, ExecutiveAction,
} from "./types";

type State = {
  organization: typeof seed.seedOrganization;
  departments: Department[];
  members: typeof seed.seedMembers;
  tasks: Task[];
  playbooks: Playbook[];
  workflows: Workflow[];
  training: Training[];
  trainingProgress: typeof seed.seedTrainingProgress;
  meetings: Meeting[];
  auditLog: AuditEntry[];
  recommendations: AIRecommendation[];
  executiveActions: ExecutiveAction[];
};

const initialState: State = {
  organization: seed.seedOrganization,
  departments: seed.seedDepartments,
  members: seed.seedMembers,
  tasks: seed.seedTasks,
  playbooks: seed.seedPlaybooks,
  workflows: seed.seedWorkflows,
  training: seed.seedTraining,
  trainingProgress: seed.seedTrainingProgress,
  meetings: seed.seedMeetings,
  auditLog: seed.seedAuditLog,
  recommendations: seed.seedRecommendations,
  executiveActions: seed.seedExecutiveActions,
};

type Action =
  | { type: "TOGGLE_CHECKLIST_ITEM"; taskId: string; itemId: string }
  | { type: "VERIFY_TASK"; taskId: string }
  | { type: "ADD_COMMENT"; taskId: string; text: string; author: string }
  | { type: "RESOLVE_EXEC_ACTION"; id: string }
  | { type: "DISMISS_RECOMMENDATION"; id: string }
  | { type: "PROMOTE_PLAYBOOK"; id: string }
  | { type: "UPDATE_LESSON_PROGRESS"; memberId: string; lessonId: string; percent: number }
  | { type: "CONVERT_DECISION_TO_TASK"; meetingId: string; decisionId: string }
  | { type: "MOVE_TASK_STAGE"; workflowId: string; taskId: string; toStageId: string }
  | { type: "ADD_MEMBER"; departmentId: string; name: string; roleId: string }
  | { type: "RESET_ALL" };

function audit(text: string, actor = "You"): AuditEntry {
  return { id: `au-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text, at: "just now", actor };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "TOGGLE_CHECKLIST_ITEM": {
      const tasks = state.tasks.map((t) =>
        t.id === action.taskId
          ? { ...t, checklist: t.checklist.map((c) => (c.id === action.itemId ? { ...c, done: !c.done } : c)) }
          : t
      );
      return { ...state, tasks };
    }
    case "VERIFY_TASK": {
      const task = state.tasks.find((t) => t.id === action.taskId);
      const tasks = state.tasks.map((t) => (t.id === action.taskId ? { ...t, status: "verified" as const } : t));
      return {
        ...state,
        tasks,
        auditLog: [audit(`Task '${task?.title}' marked verified`), ...state.auditLog],
      };
    }
    case "ADD_COMMENT": {
      const tasks = state.tasks.map((t) =>
        t.id === action.taskId
          ? { ...t, comments: [...t.comments, { id: `cm-${Date.now()}`, author: action.author, text: action.text, at: "just now" }] }
          : t
      );
      return { ...state, tasks };
    }
    case "RESOLVE_EXEC_ACTION": {
      const action_ = state.executiveActions.find((a) => a.id === action.id);
      return {
        ...state,
        executiveActions: state.executiveActions.map((a) => (a.id === action.id ? { ...a, status: "done" } : a)),
        auditLog: [audit(`Executive action resolved: '${action_?.title}'`), ...state.auditLog],
      };
    }
    case "DISMISS_RECOMMENDATION": {
      return {
        ...state,
        recommendations: state.recommendations.map((r) => (r.id === action.id ? { ...r, dismissed: true } : r)),
      };
    }
    case "PROMOTE_PLAYBOOK": {
      const pb = state.playbooks.find((p) => p.id === action.id);
      return {
        ...state,
        playbooks: state.playbooks.map((p) => (p.id === action.id ? { ...p, status: "active" } : p)),
        auditLog: [audit(`Playbook '${pb?.title}' promoted to active`), ...state.auditLog],
      };
    }
    case "UPDATE_LESSON_PROGRESS": {
      const existing = state.trainingProgress.find((p) => p.memberId === action.memberId && p.lessonId === action.lessonId);
      const trainingProgress = existing
        ? state.trainingProgress.map((p) =>
            p.memberId === action.memberId && p.lessonId === action.lessonId ? { ...p, percent: action.percent } : p
          )
        : [...state.trainingProgress, { memberId: action.memberId, lessonId: action.lessonId, percent: action.percent }];
      return { ...state, trainingProgress };
    }
    case "CONVERT_DECISION_TO_TASK": {
      const meeting = state.meetings.find((m) => m.id === action.meetingId);
      const decision = meeting?.decisions.find((d) => d.id === action.decisionId);
      if (!decision || decision.convertedTaskId) return state;

      const newTask: Task = {
        id: `t-${Date.now()}`,
        title: decision.text,
        departmentId: state.departments[0].id,
        assignee: "Unassigned",
        status: "open",
        checklist: [],
        steps: [],
        evidence: [],
        reviews: [],
        comments: [],
        activity: [{ id: `a-${Date.now()}`, text: `Created from meeting decision in '${meeting?.title}'`, at: "just now" }],
      };

      return {
        ...state,
        tasks: [newTask, ...state.tasks],
        meetings: state.meetings.map((m) =>
          m.id === action.meetingId
            ? { ...m, decisions: m.decisions.map((d) => (d.id === action.decisionId ? { ...d, convertedTaskId: newTask.id } : d)) }
            : m
        ),
        auditLog: [audit(`Decision converted to task: '${decision.text}'`), ...state.auditLog],
      };
    }
    case "MOVE_TASK_STAGE": {
      const workflows = state.workflows.map((w) => {
        if (w.id !== action.workflowId) return w;
        const stages = w.stages.map((s) => ({ ...s, taskIds: s.taskIds.filter((id) => id !== action.taskId) }));
        return {
          ...w,
          stages: stages.map((s) => (s.id === action.toStageId ? { ...s, taskIds: [...s.taskIds, action.taskId] } : s)),
        };
      });
      return { ...state, workflows };
    }
    case "ADD_MEMBER": {
      const id = `m-${Date.now()}`;
      const colors = ["#3DDC97", "#7C8CFF", "#F0A83C", "#F1667A"];
      return {
        ...state,
        members: [...state.members, { id, name: action.name, roleId: action.roleId, departmentId: action.departmentId, avatarColor: colors[state.members.length % colors.length] }],
        departments: state.departments.map((d) => (d.id === action.departmentId ? { ...d, memberIds: [...d.memberIds, id] } : d)),
        auditLog: [audit(`Member '${action.name}' added to department`), ...state.auditLog],
      };
    }
    case "RESET_ALL":
      return initialState;
    default:
      return state;
  }
}

const StoreContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

const STORAGE_KEY = "workyodha_store_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    if (typeof window === "undefined") return init;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? { ...init, ...JSON.parse(raw) } : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable — dashboard still works in-memory for the session
    }
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
