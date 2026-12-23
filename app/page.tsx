

import Link from "next/link";
import KpiCards from "@/components/kpis/KpiCards";

const modules = [
  {
    number: "01",
    title: "MASTER DATA & PRICING",
    description:
      "Manage master records, products, hubs, pricing rules and business configurations.",
    icon: "database",
    color: "blue",
    href: "/master-data",
  },
  {
    number: "02",
    title: "B2B KYC & ORDER APPROVALS",
    description:
      "Review B2B customer verification, validate documents and manage order approvals.",
    icon: "shield-check",
    color: "emerald",
    href: "/approvals",
  },
  {
    number: "03",
    title: "MONITOR-READ-ONLY OPS VISIBILITY",
    description:
      "Monitor operational performance, order movements, hub activities and channel status.",
    icon: "activity",
    color: "amber",
    href: "/operations",
  },
  {
    number: "04",
    title: "FINANCE, CLAIMS & AUDIT",
    description:
      "View financial transactions, settlements, claims, reconciliation and audit records.",
    icon: "wallet",
    color: "violet",
    href: "/finance",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" className="h-6 w-6">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  ),
  "shield-check": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" className="h-6 w-6">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  activity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" className="h-6 w-6">
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </svg>
  ),
  wallet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" className="h-6 w-6">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M16 14h.01" />
      <path d="M7 5V3h10v2" />
    </svg>
  ),
};

const colorStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600 ring-blue-100",
  emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  amber: "bg-amber-50 text-amber-600 ring-amber-100",
  violet: "bg-violet-50 text-violet-600 ring-violet-100",
};

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#f7f1eb]">

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <span className="text-xl font-bold">E</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                ERP ADMIN
              </h1>
              <p className="text-xs text-slate-500">
                Management Portal
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            <Link href="/" className="text-sm font-semibold text-blue-600">
              Dashboard
            </Link>
            <Link href="/master-data" className="text-sm text-slate-600 hover:text-blue-600">
              Master Data
            </Link>
            <Link href="/approvals" className="text-sm text-slate-600 hover:text-blue-600">
              Approvals
            </Link>
            <Link href="/operations" className="text-sm text-slate-600 hover:text-blue-600">
              Operations
            </Link>
            <Link href="/finance" className="text-sm text-slate-600 hover:text-blue-600">
              Finance & Audit
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
            >
              <span className="text-lg">♧</span>
            </button>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                A
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Administrator
                </p>
                <p className="text-xs text-slate-500">Super Admin</p>
              </div>
            </div>
          </div>

        </div>
      </nav>

      {/* Dashboard Content */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-9">
          <p className="mb-2 text-sm font-medium text-blue-600">
            OVERVIEW
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Admin Dashboard
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Welcome back! Manage and monitor your business operations
            from one centralized platform.
          </p>
        </div>

        {/* KPI Cards */}
        <KpiCards />

        {/* Module Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

          {modules.map((module) => (
            <Link
              key={module.number}
              href={module.href}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="mb-6 flex items-center justify-between">

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ring-1 ${colorStyles[module.color]}`}
                >
                  {iconMap[module.icon]}
                </div>

                <span className="text-sm font-semibold text-slate-300">
                  {module.number}
                </span>

              </div>

              <h3 className="text-lg font-bold leading-7 text-slate-800 group-hover:text-blue-600">
                {module.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {module.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-sm font-semibold text-blue-600">
                  Open Module
                </span>
                <span className="text-xl text-blue-600 transition group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}

        </div>

        <footer className="mt-12 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          ERP Admin Portal © 2026. All rights reserved.
        </footer>

      </section>
    </main>
  );
}

