/**
 * Thin client for talking to the WorkYodha Django REST Framework backend.
 *
 * Set NEXT_PUBLIC_API_BASE_URL in .env.local, e.g.:
 *   NEXT_PUBLIC_API_BASE_URL=https://api.workyodha.com
 * or for local dev against `python manage.py runserver`:
 *   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
 *
 * Auth: assumes DRF SimpleJWT (or any Bearer-token scheme). Swap getToken()
 * for however you store the session (cookie, next-auth, etc).
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("wy_access_token");
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new ApiError(res.status, text || res.statusText);
  }

  // DRF returns 204 for some actions; guard against empty body parsing.
  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return undefined as T;
  return res.json() as Promise<T>;
}

/**
 * Expected DRF endpoints (adjust paths to match your urls.py).
 * These map 1:1 to the schema: Executive Dashboard -> Metrics,
 * AI Recommendations, Digital Twin, Executive Actions.
 */
export const api = {
  metrics: () => request<Metric[]>("/api/dashboard/metrics/"),
  recommendations: () => request<AIRecommendation[]>("/api/dashboard/ai-recommendations/"),
  digitalTwin: () => request<DigitalTwinSnapshot>("/api/dashboard/digital-twin/"),
  executiveActions: () => request<ExecutiveAction[]>("/api/dashboard/executive-actions/"),
  resolveAction: (id: string) =>
    request<ExecutiveAction>(`/api/dashboard/executive-actions/${id}/resolve/`, {
      method: "POST",
    }),
};

// ---- Types mirrored from the schema ----

export type Metric = {
  id: string;
  label: string;
  value: number;
  unit?: string;
  delta?: number; // percentage change, signed
  trend?: "up" | "down" | "flat";
};

export type AIRecommendation = {
  id: string;
  title: string;
  rationale: string;
  impact: "low" | "medium" | "high";
  department?: string;
};

export type DigitalTwinSnapshot = {
  reliabilityScore: number; // 0-100
  departments: { name: string; health: number }[];
  openEscalations: number;
  activeWorkflows: number;
};

export type ExecutiveAction = {
  id: string;
  title: string;
  source: "meeting" | "review" | "escalation" | "ai";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  status: "pending" | "in_progress" | "done";
};
