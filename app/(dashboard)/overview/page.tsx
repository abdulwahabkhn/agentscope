import {
  Activity,
  CircleCheckBig,
  Clock3,
  DollarSign,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type MetricTone = "positive" | "negative";

type Metric = {
  label: string;
  value: string;
  change: string;
  description: string;
  tone: MetricTone;
  icon: LucideIcon;
};

const metrics: Metric[] = [
  {
    label: "Total runs",
    value: "137,284",
    change: "+12.7%",
    description: "compared with last week",
    tone: "positive",
    icon: Activity,
  },
  {
    label: "Success rate",
    value: "94.6%",
    change: "+3.4%",
    description: "compared with last week",
    tone: "positive",
    icon: CircleCheckBig,
  },
  {
    label: "Average latency",
    value: "1.28s",
    change: "-8.6%",
    description: "faster than last week",
    tone: "positive",
    icon: Clock3,
  },
  {
    label: "Total cost",
    value: "$2,315.42",
    change: "+15.3%",
    description: "compared with last week",
    tone: "negative",
    icon: DollarSign,
  },
];

export default function OverviewPage() {
  return (
    <div className="min-h-full bg-slate-50 p-4 sm:p-6">
      <header className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
            AI operations at a glance
          </h1>

          <p className="mt-1 text-sm text-slate-600">
            Monitor your AI agents, runs, costs, and system health.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
          <span
            className="size-2 rounded-full bg-emerald-500"
            aria-hidden="true"
          />

          All systems operational
        </div>
      </header>

      <section
        aria-label="Agent performance metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            metric={metric}
          />
        ))}
      </section>
    </div>
  );
}

function MetricCard({
  metric,
}: {
  metric: Metric;
}) {
  const Icon = metric.icon;

  const changeColor =
    metric.tone === "positive"
      ? "text-emerald-600"
      : "text-red-600";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-600">
            {metric.label}
          </p>

          <p className="mt-2 text-2xl font-semibold text-slate-950">
            {metric.value}
          </p>
        </div>

        <div className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <Icon
            aria-hidden="true"
            size={20}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className={`font-medium ${changeColor}`}>
          {metric.change}
        </span>

        <span className="text-slate-500">
          {metric.description}
        </span>
      </div>
    </article>
  );
}
