"use client";

import { useMemo, useState } from "react";
import { parseOdds } from "@/lib/odds";
import { scoreSlipRisk } from "@/lib/risk";
import { RiskBadge } from "@/components/risk-badge";

type Leg = { sport: string; game: string; marketType: string; pick: string; oddsInput: string; notes: string };

const blankLeg: Leg = { sport: "NBA", game: "", marketType: "Moneyline", pick: "", oddsInput: "-110", notes: "" };

export default function SlipBuilderPage() {
  const [stake, setStake] = useState(15);
  const [book, setBook] = useState("DraftKings");
  const [legs, setLegs] = useState<Leg[]>([blankLeg]);

  const enriched = useMemo(() => legs.map((leg) => ({ ...leg, odds: parseOdds(leg.oddsInput) })), [legs]);
  const validLegs = enriched.filter((leg) => leg.odds).map((leg) => ({ game: leg.game || "Unknown", marketType: leg.marketType, pick: leg.pick, impliedProb: leg.odds!.impliedProb }));
  const parlayProb = validLegs.reduce((acc, l) => acc * l.impliedProb, 1);
  const decimalCombo = enriched.reduce((acc, l) => acc * (l.odds?.decimal ?? 1), 1);
  const payout = stake * decimalCombo;
  const risk = scoreSlipRisk(validLegs);

  const updateLeg = (idx: number, patch: Partial<Leg>) => setLegs((current) => current.map((leg, i) => (i === idx ? { ...leg, ...patch } : leg)));

  return (
    <main className="space-y-4">
      <section className="card space-y-3">
        <h2 className="text-xl font-semibold">Slip Builder</h2>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-sm">Stake<input className="input" type="number" value={stake} onChange={(e) => setStake(Number(e.target.value))} /></label>
          <label className="text-sm">Book<input className="input" value={book} onChange={(e) => setBook(e.target.value)} /></label>
        </div>
        {legs.map((leg, idx) => (
          <div key={idx} className="rounded-xl border border-slate-200 p-3">
            <p className="mb-2 text-sm font-medium">Leg {idx + 1}</p>
            <div className="grid gap-2 md:grid-cols-2">
              <input className="input" placeholder="Sport" value={leg.sport} onChange={(e) => updateLeg(idx, { sport: e.target.value })} />
              <input className="input" placeholder="Game/Match" value={leg.game} onChange={(e) => updateLeg(idx, { game: e.target.value })} />
              <input className="input" placeholder="Market type" value={leg.marketType} onChange={(e) => updateLeg(idx, { marketType: e.target.value })} />
              <input className="input" placeholder="Pick" value={leg.pick} onChange={(e) => updateLeg(idx, { pick: e.target.value })} />
              <input className="input" placeholder="Odds (+120, -110, 2.10)" value={leg.oddsInput} onChange={(e) => updateLeg(idx, { oddsInput: e.target.value })} />
              <input className="input" placeholder="Notes" value={leg.notes} onChange={(e) => updateLeg(idx, { notes: e.target.value })} />
            </div>
            <p className="mt-2 text-xs text-slate-600">Implied probability: {enriched[idx].odds ? `${(enriched[idx].odds!.impliedProb * 100).toFixed(1)}%` : "Enter valid odds"}</p>
          </div>
        ))}
        <button className="btn-secondary" onClick={() => setLegs([...legs, blankLeg])}>+ Add leg</button>
      </section>

      <section className="card space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Slip Analysis</h3>
          <RiskBadge bucket={risk.bucket} />
        </div>
        <p className="text-sm">Risk score: <strong>{risk.score}/100</strong></p>
        <p className="text-sm">Combined implied probability: {(parlayProb * 100).toFixed(2)}%</p>
        <p className="text-sm">Estimated payout: ${payout.toFixed(2)}</p>
        <p className="text-sm">Book: {book}</p>
        <ul className="list-disc pl-5 text-sm text-amber-800">{risk.warnings.map((w) => <li key={w}>{w}</li>)}</ul>
        <ul className="list-disc pl-5 text-sm text-slate-700">{risk.suggestions.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
    </main>
  );
}
