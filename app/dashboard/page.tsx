"use client";

import { KpiCard } from "@/components/kpi-card";
import { sampleProfile, sampleRecentBets } from "@/lib/sample-data";

export default function DashboardPage() {
  const profile = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("smartslip_profile") || "null") ?? sampleProfile : sampleProfile;
  const todaySpend = 30;
  const remaining = (profile.dailyLimit ?? 0) - todaySpend;

  return (
    <main className="space-y-4">
      <section className="grid gap-3 md:grid-cols-3">
        <div className="card"><p className="text-xs text-slate-500">Current bankroll</p><p className="text-2xl font-semibold">${profile.bankroll.toFixed(2)}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Planned spend today</p><p className="text-2xl font-semibold">${todaySpend.toFixed(2)}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Remaining vs limit</p><p className="text-2xl font-semibold">${remaining.toFixed(2)}</p></div>
      </section>
      <section className="grid grid-cols-3 gap-2">
        <a href="/session-planner" className="btn-secondary text-center">Plan a Session</a>
        <a href="/slip-builder" className="btn-secondary text-center">Build a Slip</a>
        <a href="/tracker" className="btn-secondary text-center">Log a Bet</a>
      </section>
      <section className="grid gap-3 grid-cols-2 md:grid-cols-5">
        <KpiCard label="Net profit (7d)" value="$42" />
        <KpiCard label="Net profit (30d)" value="$185" />
        <KpiCard label="All-time" value="$512" />
        <KpiCard label="Win rate" value="56%" />
        <KpiCard label="ROI" value="12.4%" />
        <KpiCard label="Avg odds" value="-104" />
        <KpiCard label="Max drawdown" value="-$120" />
      </section>
      <section className="card">
        <h3 className="font-semibold">Recent bets</h3>
        <div className="mt-2 space-y-2 text-sm">
          {sampleRecentBets.map((bet) => (
            <div key={bet.id} className="flex justify-between border-b border-slate-100 pb-2">
              <span>{bet.date} · {bet.sport} · {bet.marketType}</span>
              <span className="font-medium">{bet.status} ({bet.profit >= 0 ? "+" : ""}${bet.profit})</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
