# Smart Slip

Smart Slip is a mobile-first bankroll and slip-planning app for sports bettors. It focuses on disciplined staking, risk scoring, and record keeping—not guaranteed picks.

## Features

- **Onboarding** with bankroll, risk profile, unit sizing defaults, and optional daily spend limit.
- **Dashboard** with bankroll snapshot, spend vs daily limit, KPI cards, and recent bets.
- **Session Planner** to split today's spend into Safe / Medium / Fun buckets with suggested stakes.
- **Slip Builder** with multi-leg editing, odds parsing (American and decimal), implied probability auto-calc, parlay estimate, and 1–100 risk scoring.
- **Bet Tracker** with status/sport filters, ROI and win-rate summary, and profit-over-time chart.
- **Settings** for bankroll management, risk rules, daily limit, and responsible-mode toggles.
- **Prisma models + seed data** for demo mode.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite (dev)
- Recharts

## Quick Start

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run seed
npm run dev
```

Visit `http://localhost:3000`.

## Prisma Models

- User
- Profile
- SessionPlan
- Slip
- SlipLeg
- BetResult

Schema is defined in `prisma/schema.prisma`.

## Deploy (Vercel-ready)

1. Push repository to GitHub.
2. Import project in Vercel.
3. Set environment variable:
   - `DATABASE_URL` (use Postgres URL in production)
4. Run migrations in CI/deploy step:
   ```bash
   npx prisma migrate deploy
   ```
5. Optional: seed demo data in non-production environments:
   ```bash
   npm run seed
   ```

## Responsible Use

Smart Slip does **not** provide locks or guaranteed outcomes. It is a planning and risk-management tool only.
