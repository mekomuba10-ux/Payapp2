"use client";

import { useState } from "react";

const profiles = {
  CONSERVATIVE: { unitPercent: 1, maxUnits: 3 },
  BALANCED: { unitPercent: 2, maxUnits: 4 },
  AGGRESSIVE: { unitPercent: 3, maxUnits: 5 }
};

export default function OnboardingPage() {
  const [bankroll, setBankroll] = useState(1000);
  const [riskProfile, setRiskProfile] = useState<keyof typeof profiles>("BALANCED");
  const [dailyLimit, setDailyLimit] = useState(75);
  const [saved, setSaved] = useState(false);

  const cfg = profiles[riskProfile];

  return (
    <main className="card space-y-4">
      <h2 className="text-xl font-semibold">Onboarding</h2>
      <label className="block text-sm">Starting bankroll
        <input className="input" type="number" value={bankroll} onChange={(e) => setBankroll(Number(e.target.value))} />
      </label>
      <label className="block text-sm">Risk profile
        <select className="input" value={riskProfile} onChange={(e) => setRiskProfile(e.target.value as keyof typeof profiles)}>
          <option value="CONSERVATIVE">Conservative</option>
          <option value="BALANCED">Balanced</option>
          <option value="AGGRESSIVE">Aggressive</option>
        </select>
      </label>
      <label className="block text-sm">Daily spend limit (optional)
        <input className="input" type="number" value={dailyLimit} onChange={(e) => setDailyLimit(Number(e.target.value))} />
      </label>
      <div className="rounded-xl bg-slate-100 p-3 text-sm">
        <p>Default unit rule: 1u = {cfg.unitPercent}% of bankroll</p>
        <p>Max bet: {cfg.maxUnits}u</p>
      </div>
      <button className="btn-primary" onClick={() => {
        localStorage.setItem("smartslip_profile", JSON.stringify({ bankroll, riskProfile, dailyLimit, unitPercent: cfg.unitPercent / 100, maxUnits: cfg.maxUnits }));
        setSaved(true);
      }}>Save settings</button>
      {saved && <p className="text-sm text-emerald-700">Saved! Continue to dashboard.</p>}
    </main>
  );
}
