export const americanToDecimal = (odds: number): number =>
  odds > 0 ? 1 + odds / 100 : 1 + 100 / Math.abs(odds);

export const americanToProbability = (odds: number): number =>
  odds > 0 ? 100 / (odds + 100) : Math.abs(odds) / (Math.abs(odds) + 100);

export const parseOdds = (input: string): { american?: number; decimal: number; impliedProb: number } | null => {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("+") || trimmed.startsWith("-") || /^\d+$/.test(trimmed)) {
    const american = Number(trimmed);
    if (Number.isFinite(american) && american !== 0 && Math.abs(american) >= 100) {
      return {
        american,
        decimal: americanToDecimal(american),
        impliedProb: americanToProbability(american)
      };
    }
  }

  const decimal = Number(trimmed);
  if (Number.isFinite(decimal) && decimal > 1) {
    return { decimal, impliedProb: 1 / decimal };
  }

  return null;
};
