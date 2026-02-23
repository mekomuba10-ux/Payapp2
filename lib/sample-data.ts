export const sampleProfile = {
  bankroll: 1000,
  riskProfile: "BALANCED" as const,
  unitPercent: 0.02,
  maxUnits: 4,
  dailyLimit: 75,
  responsibleMode: true,
  cooldownReminders: true
};

export const sampleRecentBets = [
  { id: "1", date: "2026-02-20", sport: "NBA", marketType: "Spread", stake: 20, odds: -110, status: "Won", profit: 18.2 },
  { id: "2", date: "2026-02-21", sport: "NFL", marketType: "Moneyline", stake: 25, odds: +125, status: "Lost", profit: -25 },
  { id: "3", date: "2026-02-22", sport: "NBA", marketType: "Player Rebounds", stake: 15, odds: +120, status: "Pending", profit: 0 }
];

export const profitTrend = [
  { day: "Mon", profit: 10 },
  { day: "Tue", profit: -5 },
  { day: "Wed", profit: 20 },
  { day: "Thu", profit: 12 },
  { day: "Fri", profit: 4 },
  { day: "Sat", profit: 18 },
  { day: "Sun", profit: 6 }
];
