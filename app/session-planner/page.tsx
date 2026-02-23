"use client";

import { useMemo, useState } from "react";
import { planSession, RiskProfile } from "@/lib/planner";
import { sampleProfile } from "@/lib/sample-data";

const betTypeHints = {
  safe: "1–2 legs max, moneyline / spread, low-variance props like rebounds/assists.",
  medium: "2–3 legs max, mixed markets, avoid high-variance props.",
  fun: "Up to 4 legs max. Keep stake low due to high variance."
};

export default function SessionPlannerPage() {
  const base = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("smartslip_profile") || "null") ?? sampleProfile : sampleProfile;
  const [spend, setSpend] = useState(30);
  const [wonToday, setWonToday] = useState(50);
  const result = useMemo(() => planSession(base.riskProfile as RiskProfile, base.bankroll, spend), [base.bankroll, base.riskProfile, spend]);

  return (
    <main className="space-y-4">
      <section className="card space-y-3">
        <h2 className="text-xl font-semibold">Session Planner</h2>
        <label className="block text-sm">How much do you want to bet today?
          <input className="input" type="number" value={spend} onChange={(e) => setSpend(Number(e.target.value))} />
        </label>
        <label className="block text-sm">How much did you win today? (notes only)
          <input className="input" type="number" value={wonToday} onChange={(e) => setWonToday(Number(e.target.value))} />
        </label>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <div className="card"><h3 className="font-semibold">Safe: ${result.safeAmount.toFixed(2)}</h3><p className="text-sm text-slate-600">{betTypeHints.safe}</p><p className="mt-2 text-sm">Suggested stake per bet: ${result.safeStake.toFixed(2)}</p></div>
        <div className="card"><h3 className="font-semibold">Medium: ${result.mediumAmount.toFixed(2)}</h3><p className="text-sm text-slate-600">{betTypeHints.medium}</p><p className="mt-2 text-sm">Suggested stake per bet: ${result.mediumStake.toFixed(2)}</p></div>
        <div className="card"><h3 className="font-semibold">Fun: ${result.funAmount.toFixed(2)}</h3><p className="text-sm text-slate-600">{betTypeHints.fun}</p><p className="mt-2 text-sm">Suggested stake per bet: ${result.funStake.toFixed(2)}</p></div>
      </section>

      <section className="card">
        <p className="text-sm">Unit size: ${result.unitSize.toFixed(2)} · Max suggested bet: ${result.maxStakePerBet.toFixed(2)} · Note: won ${wonToday.toFixed(2)} today.</p>
        <a href={`/slip-builder?stake=${result.mediumStake.toFixed(2)}`} className="btn-primary mt-3 inline-block">Send to Slip Builder</a>
      </section>
    </main>
  );
}
