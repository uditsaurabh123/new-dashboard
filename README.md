# WorkYodha — Execution Command Layer (Next.js, fully functional on dummy data)

A standalone Next.js 14 (App Router, TypeScript, Tailwind) app implementing your entire schema as working, interactive pages — no backend required to try it. Every module reads and writes to a shared in-memory store (persisted to `localStorage` so state survives refreshes), so actions in one module show up in another, just like the real thing will once it's wired to Django.

## Run it

```bash
npm install
npm run dev
```

Opens on http://localhost:3000 (redirects to `/dashboard`).

## What's functional right now

| Route | What you can actually do |
|---|---|
| `/organization` | View org info, reliability score, department summaries |
| `/departments` | Expand a department, see roles/members, **add a new member** |
| `/tasks` | Filter by status, open a task, **toggle checklist items**, **add comments**, **mark a task verified** |
| `/playbooks` | View playbook steps and success rate, **promote a draft/shadow playbook to active** |
| `/workflows` | Kanban-style stages, **move a task to the next stage** |
| `/training` | Per-lesson progress bars, **bump progress by 25%** |
| `/meetings` | View decisions, **convert a decision into a real Task** (shows up immediately in `/tasks` and `/workflows`) |
| `/dashboard` | Metrics computed live from task state, AI Recommendations (**dismissable**), Digital Twin (reliability gauge + department health, both recalculated from real task data), Executive Actions (**resolvable**) |
| `/audit` | A running log that **automatically records** verifications, escalations, playbook promotions, resolved actions, and decision conversions from everywhere else in the app |

Try this to see the cross-module wiring: go to `/meetings`, convert a decision to a task → it appears in `/tasks` as "open" → check off its items → mark it verified → watch the Reliability Score on `/dashboard` and `/organization` update, and see a new entry appear in `/audit`.

There's a **"Reset demo data"** button at the bottom of the sidebar if you want to wipe your changes and start over from the original seed.

## Architecture

- `lib/types.ts` — TypeScript types for every schema entity (Task, Playbook, Workflow, Meeting, etc.)
- `lib/seedData.ts` — the dummy data, structured exactly like your schema tree
- `lib/store.tsx` — a React Context + `useReducer` store. All mutations go through typed actions (`TOGGLE_CHECKLIST_ITEM`, `VERIFY_TASK`, `CONVERT_DECISION_TO_TASK`, etc.), each of which can cascade into other parts of the state (e.g. verifying a task also writes an audit entry)
- `lib/derived.ts` — computed values (reliability score, department health, dashboard metrics) derived from live task data rather than hardcoded
- `components/` — presentational pieces (MetricCard, DigitalTwin, AIRecommendations, ExecutiveActions, Sidebar, PageHeader)
- `app/<module>/page.tsx` — one route per schema branch, all client components reading from `useStore()`

## Swapping dummy data for your real Django API

This version intentionally has zero network calls, so you can hand it to anyone to click through today. When you're ready to connect it to Django:

1. Keep `lib/types.ts` as your contract — it already matches the schema.
2. Replace the `initialState` in `lib/store.tsx` with data fetched from your DRF endpoints (see the previous integration plan for the `dashboard` app's `models.py`/`serializers.py`/`views.py`).
3. Replace the reducer's local mutations with API calls (e.g. `VERIFY_TASK` should `POST /api/tasks/<id>/verify/` and update state from the response, not just flip a local flag).
4. The `dispatch`-based component API doesn't need to change — only what happens inside `store.tsx` does.

## Fonts

Uses system font stacks (no external font fetch) so it builds in network-restricted environments. Swap in `next/font/google` (Space Grotesk / Inter / IBM Plex Mono) in `app/layout.tsx` once you're building somewhere with internet access — the `font-display`/`font-body`/`font-mono` Tailwind classes are already wired up for it.
