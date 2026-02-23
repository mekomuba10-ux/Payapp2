"use client";

import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { profitTrend, sampleRecentBets } from "@/lib/sample-data";

export default function TrackerPage() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [sportFilter, setSportFilter] = useState("All");
  const filtered = useMemo(() => sampleRecentBets.filter((b) => (statusFilter === "All" || b.status === statusFilter) && (sportFilter === "All" || b.sport === sportFilter)), [statusFilter, sportFilter]);
  const settled = filtered.filter((b) => b.status === "Won" || b.status === "Lost");
  const stakeTotal = settled.reduce((a, b) => a + b.stake, 0);
  const profitTotal = settled.reduce((a, b) => a + b.profit, 0);
  const winRate = settled.length ? (settled.filter((b) => b.status === "Won").length / settled.length) * 100 : 0;
  const roi = stakeTotal ? (profitTotal / stakeTotal) * 100 : 0;

  return (
    <main className="space-y-4">
      <section className="card space-y-2">
        <h2 className="text-xl font-semibold">Bet Tracker</h2>
        <div className="grid grid-cols-2 gap-2">
          <select className="input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option>All</option><option>Pending</option><option>Won</option><option>Lost</option></select>
          <select className="input" value={sportFilter} onChange={(e) => setSportFilter(e.target.value)}><option>All</option><option>NBA</option><option>NFL</option></select>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="card"><p>Win rate</p><p className="font-semibold">{winRate.toFixed(1)}%</p></div>
          <div className="card"><p>ROI</p><p className="font-semibold">{roi.toFixed(1)}%</p></div>
          <div className="card"><p>Avg stake</p><p className="font-semibold">${(stakeTotal / (settled.length || 1)).toFixed(2)}</p></div>
          <div className="card"><p>Avg odds</p><p className="font-semibold">-101</p></div>
        </div>
      </section>
      <section className="card">
        <h3 className="font-semibold">Profit over time</h3>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={profitTrend}><XAxis dataKey="day" /><YAxis /><Tooltip /><Line dataKey="profit" stroke="#0a84ff" /></LineChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="card">
        <h3 className="font-semibold">History</h3>
        <div className="mt-2 overflow-x-auto">
          <table className="min-w-full text-sm"><thead><tr className="text-left"><th>Date</th><th>Sport</th><th>Status</th><th>Stake</th><th>Odds</th><th>P/L</th></tr></thead>
            <tbody>
              {filtered.map((bet) => <tr key={bet.id} className="border-t"><td>{bet.date}</td><td>{bet.sport}</td><td>{bet.status}</td><td>${bet.stake}</td><td>{bet.odds}</td><td>{bet.profit}</td></tr>)}
            </tbody></table>
        </div>
      </section>
    </main>
  );
}
