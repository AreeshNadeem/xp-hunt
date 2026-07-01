/**
 * Leveling curve: each level needs a bit more XP than the last.
 * Level N requires roughly 100 * N XP to clear (simple, predictable, easy to
 * tune later once real usage data comes in).
 */
export function xpForLevel(level: number): number {
  return level * 100;
}

export function levelFromTotalXp(totalXp: number): {
  level: number;
  xpIntoLevel: number;
  xpToNextLevel: number;
  progress: number; // 0..1
} {
  let level = 1;
  let remaining = totalXp;

  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level += 1;
  }

  const xpToNextLevel = xpForLevel(level);
  return {
    level,
    xpIntoLevel: remaining,
    xpToNextLevel,
    progress: xpToNextLevel === 0 ? 0 : remaining / xpToNextLevel,
  };
}

export function difficultyStars(difficulty: 1 | 2 | 3 | 4 | 5): { filled: number; empty: number } {
  return { filled: difficulty, empty: 5 - difficulty };
}
