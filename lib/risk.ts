export type LegInput = {
  game: string;
  marketType: string;
  pick: string;
  impliedProb: number;
};

const marketMap: Record<string, number> = {
  moneyline: 6,
  spread: 8,
  total: 10,
  "player points": 16,
  "player rebounds": 10,
  "player assists": 10,
  pra: 12,
  "3pt made": 20,
  "steals/blocks": 22,
  "anytime td": 30,
  "first basket": 30,
  longshots: 30
};

const legRisk = [0, 0, 8, 16, 26, 38];

export function scoreSlipRisk(legs: LegInput[]) {
  let risk = 10;
  const warnings: string[] = [];
  const suggestions: string[] = [];
  const legCount = legs.length;

  risk += legCount >= 6 ? 50 : legRisk[legCount] ?? 0;

  const gameCount: Record<string, number> = {};
  const playerPropCount: Record<string, number> = {};

  for (const leg of legs) {
    const mt = leg.marketType.toLowerCase();
    const marketRisk = Object.entries(marketMap).find(([key]) => mt.includes(key))?.[1] ?? 10;
    risk += marketRisk;

    const p = leg.impliedProb;
    if (p < 0.25) risk += 30;
    else if (p < 0.35) risk += 18;
    else if (p < 0.45) risk += 10;

    gameCount[leg.game] = (gameCount[leg.game] || 0) + 1;

    const player = leg.pick.split(" ")[0]?.toLowerCase();
    if (mt.includes("player") && player) {
      playerPropCount[player] = (playerPropCount[player] || 0) + 1;
    }
  }

  const maxGameLegs = Math.max(0, ...Object.values(gameCount));
  if (maxGameLegs >= 3) {
    risk += 18;
    warnings.push("Three or more legs come from one game, making outcomes highly correlated.");
  } else if (maxGameLegs >= 2) {
    risk += 8;
    warnings.push("Two legs are from the same game, which increases correlation risk.");
  }

  if (Object.values(playerPropCount).some((count) => count >= 2)) {
    risk += 10;
    warnings.push("Multiple props on the same player increase variance.");
  }

  const hasTeamUnder = legs.some((l) => l.pick.toLowerCase().includes("team under"));
  const hasPlayerOver = legs.some((l) => l.pick.toLowerCase().includes("points over"));
  if (hasTeamUnder && hasPlayerOver) {
    risk += 12;
    warnings.push("Team under and player points over in the same game can conflict.");
  }

  if (legCount > 3) suggestions.push("Reduce to 2-3 legs for a steadier risk profile.");
  if (legs.some((l) => l.marketType.toLowerCase().includes("3pt") || l.marketType.toLowerCase().includes("steals"))) {
    suggestions.push("Replace high-variance prop legs with moneyline or spread alternatives.");
  }

  risk = Math.min(100, Math.max(1, Math.round(risk)));

  const bucket = risk <= 25 ? "Low" : risk <= 55 ? "Medium" : risk <= 75 ? "High" : "Extreme";
  return { score: risk, bucket, warnings, suggestions };
}
