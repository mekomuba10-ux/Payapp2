import Link from "next/link";

const cards = [
  { title: "Bankroll & Units", copy: "Set bankroll, unit rules, and daily limits to prevent overexposure." },
  { title: "Slip Builder + Risk Score", copy: "Build tickets with leg-by-leg probability and a transparent 1-100 risk score." },
  { title: "Tracker", copy: "Log results, view ROI and streaks, and improve discipline over time." }
];

export default function HomePage() {
  return (
    <main className="space-y-4">
      <section className="card">
        <h2 className="text-2xl font-semibold">Disciplined betting starts with a plan.</h2>
        <p className="mt-2 text-sm text-slate-600">Smart Slip helps you size bets, build safer slips, and track long-term performance.</p>
        <Link href="/dashboard" className="btn-primary mt-4 inline-block">Start</Link>
      </section>
      <section className="grid gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.title} className="card">
            <h3 className="font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{card.copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
