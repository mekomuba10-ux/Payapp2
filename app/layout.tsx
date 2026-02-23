import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Smart Slip",
  description: "Responsible bankroll and slip planning app"
};

const nav = [
  ["Home", "/"],
  ["Dashboard", "/dashboard"],
  ["Planner", "/session-planner"],
  ["Slip Builder", "/slip-builder"],
  ["Tracker", "/tracker"],
  ["Settings", "/settings"]
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto min-h-screen w-full max-w-5xl px-4 pb-24 pt-4">
          <header className="mb-4 rounded-2xl bg-white p-3 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold text-brand-700">Smart Slip</h1>
              <Link href="/onboarding" className="btn-secondary">Start</Link>
            </div>
            <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 text-sm">
              {nav.map(([label, href]) => (
                <Link key={href} href={href} className="rounded-lg bg-slate-100 px-3 py-1.5 whitespace-nowrap">{label}</Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
        <footer className="fixed bottom-0 left-0 right-0 bg-slate-950 px-4 py-2 text-center text-xs text-slate-100">
          Not financial advice. No guaranteed wins. Bet responsibly.
        </footer>
      </body>
    </html>
  );
}
