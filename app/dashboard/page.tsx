"use client";

import MetricCard from "@/components/MetricCard";
import AIRecommendations from "@/components/AIRecommendations";
import DigitalTwin from "@/components/DigitalTwin";
import ExecutiveActions from "@/components/ExecutiveActions";
import PageHeader from "@/components/PageHeader";
import { useStore } from "@/lib/store";
import { computeMetrics, computeDigitalTwin } from "@/lib/derived";

export default function ExecutiveDashboardPage() {
  const { state, dispatch } = useStore();
  const metrics = computeMetrics(state.tasks);
  const activeWorkflows = state.workflows.length;
  const digitalTwin = computeDigitalTwin(state.departments, state.tasks, activeWorkflows);
  const recommendations = state.recommendations.filter((r) => !r.dismissed);

  return (
    <>
      <PageHeader eyebrow={state.organization.name} title="Executive Dashboard" />

      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5 mb-6">
        {metrics.map((m) => (
          <MetricCard key={m.id} metric={m} />
        ))}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-1">
          <DigitalTwin data={digitalTwin} />
        </div>
        <div className="xl:col-span-1">
          <AIRecommendations
            items={recommendations}
            onDismiss={(id) => dispatch({ type: "DISMISS_RECOMMENDATION", id })}
          />
        </div>
        <div className="xl:col-span-1">
          <ExecutiveActions
            actions={state.executiveActions}
            onResolve={(id) => dispatch({ type: "RESOLVE_EXEC_ACTION", id })}
          />
        </div>
      </section>
    </>
  );
}
