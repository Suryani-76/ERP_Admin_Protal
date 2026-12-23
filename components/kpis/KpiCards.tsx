import { kpis } from "./kpiData";

export default function KpiCards() {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}
