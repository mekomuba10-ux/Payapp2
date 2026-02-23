export type RiskProfile = "CONSERVATIVE" | "BALANCED" | "AGGRESSIVE";

const splits = {
  CONSERVATIVE: { safe: 0.7, medium: 0.25, fun: 0.05, unitPercent: 0.01, maxUnits: 3 },
  BALANCED: { safe: 0.6, medium: 0.3, fun: 0.1, unitPercent: 0.02, maxUnits: 4 },
  AGGRESSIVE: { safe: 0.5, medium: 0.35, fun: 0.15, unitPercent: 0.03, maxUnits: 5 }
};

export function planSession(profile: RiskProfile, bankroll: number, spend: number) {
  const cfg = splits[profile];
  const unitSize = bankroll * cfg.unitPercent;
  const cap = unitSize * cfg.maxUnits;

  const safeAmount = spend * cfg.safe;
  const mediumAmount = spend * cfg.medium;
  const funAmount = spend * cfg.fun;

  return {
    unitSize,
    maxStakePerBet: cap,
    safeAmount,
    mediumAmount,
    funAmount,
    safeStake: Math.min(safeAmount, cap),
    mediumStake: Math.min(mediumAmount, cap),
    funStake: Math.min(funAmount, cap)
  };
}
