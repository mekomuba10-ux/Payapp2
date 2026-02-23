"use client";

import { useState } from "react";
import { sampleProfile } from "@/lib/sample-data";

export default function SettingsPage() {
  const [bankroll, setBankroll] = useState(sampleProfile.bankroll);
  const [riskProfile, setRiskProfile] = useState(sampleProfile.riskProfile);
  const [unitPercent, setUnitPercent] = useState(sampleProfile.unitPercent * 100);
  const [maxUnits, setMaxUnits] = useState(sampleProfile.maxUnits);
  const [dailyLimit, setDailyLimit] = useState(sampleProfile.dailyLimit ?? 0);
  const [responsibleMode, setResponsibleMode] = useState(true);
  const [cooldownReminders, setCooldownReminders] = useState(true);

  return (
    <main className="card space-y-3">
      <h2 className="text-xl font-semibold">Settings</h2>
      <label className="text-sm">Bankroll <input className="input" type="number" value={bankroll} onChange={(e) => setBankroll(Number(e.target.value))} /></label>
      <div className="grid grid-cols-3 gap-2">
        <button className="btn-secondary" onClick={() => setBankroll((v) => v + 100)}>+ Deposit $100</button>
        <button className="btn-secondary" onClick={() => setBankroll((v) => v - 100)}>- Withdraw $100</button>
        <button className="btn-secondary" onClick={() => setBankroll(sampleProfile.bankroll)}>Reset</button>
      </div>
      <label className="text-sm">Risk profile
        <select className="input" value={riskProfile} onChange={(e) => setRiskProfile(e.target.value as typeof riskProfile)}>
          <option value="CONSERVATIVE">Conservative</option><option value="BALANCED">Balanced</option><option value="AGGRESSIVE">Aggressive</option>
        </select>
      </label>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-sm">Unit %<input className="input" type="number" value={unitPercent} onChange={(e) => setUnitPercent(Number(e.target.value))} /></label>
        <label className="text-sm">Max Units<input className="input" type="number" value={maxUnits} onChange={(e) => setMaxUnits(Number(e.target.value))} /></label>
      </div>
      <label className="text-sm">Daily limit<input className="input" type="number" value={dailyLimit} onChange={(e) => setDailyLimit(Number(e.target.value))} /></label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={responsibleMode} onChange={(e) => setResponsibleMode(e.target.checked)} /> Responsible mode (hard daily cap warnings)</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={cooldownReminders} onChange={(e) => setCooldownReminders(e.target.checked)} /> Cooldown reminder after 3 losses</label>
      <button className="btn-primary" onClick={() => localStorage.setItem("smartslip_profile", JSON.stringify({ bankroll, riskProfile, unitPercent: unitPercent/100, maxUnits, dailyLimit, responsibleMode, cooldownReminders }))}>Save settings</button>
    </main>
  );
}
