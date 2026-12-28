// Gamification badge definitions and evaluator for Grade 7 Estimation & Verification

export const BADGES = [
  {
    id: 'first_correct',
    name: 'Estimate Spark',
    icon: '✨',
    desc: 'Answer your first estimation question correctly',
  },
  {
    id: 'streak_3',
    name: 'Rounding Streak',
    icon: '🔥',
    desc: 'Achieve a streak of 3 correct answers in a row',
  },
  {
    id: 'streak_5',
    name: 'Sharp Estimator',
    icon: '⚡',
    desc: 'Achieve a streak of 5 correct answers in a row',
  },
  {
    id: 'streak_10',
    name: 'Estimation Virtuoso',
    icon: '🌟',
    desc: 'Reach a blazing streak of 10 correct answers',
  },
  {
    id: 'sim_all',
    name: 'Lab Certified',
    icon: '🧪',
    desc: 'Complete all 3 real-world simulation labs (A, B, and C)',
  },
  {
    id: 'world_3star',
    name: 'Triple Star Master',
    icon: '⭐',
    desc: 'Earn a full 3 stars in any Play world',
  },
  {
    id: 'boss_won',
    name: 'Error Buster',
    icon: '👑',
    desc: 'Win a Boss Battle challenge in any world',
  },
  {
    id: 'answered_20',
    name: 'Number Sense Pro',
    icon: '🧮',
    desc: 'Answer 20 estimation questions across the worlds',
  },
  {
    id: 'journey_complete',
    name: 'Chief Verifier',
    icon: '🎖️',
    desc: 'Complete the full Estimate & Verify mission',
  },
];

export function checkBadges(state = {}) {
  const unlocked = [];
  const currentBadges = state.badges || [];

  const {
    totalCorrect = 0,
    totalAnswered = 0,
    streak = 0,
    bestStreak = 0,
    simCompleted = {},
    worldStars = {},
    bossesDefeated = 0,
    journeyComplete = false,
  } = state;

  const effectiveStreak = Math.max(streak, bestStreak);
  const simDone = Boolean(simCompleted.A && simCompleted.B && simCompleted.C);
  const hasThreeStar = Object.values(worldStars).some((s) => (s || 0) >= 3);

  const checks = [
    ['first_correct', totalCorrect >= 1],
    ['streak_3', effectiveStreak >= 3],
    ['streak_5', effectiveStreak >= 5],
    ['streak_10', effectiveStreak >= 10],
    ['sim_all', simDone],
    ['world_3star', hasThreeStar],
    ['boss_won', bossesDefeated >= 1],
    ['answered_20', totalAnswered >= 20],
    ['journey_complete', journeyComplete],
  ];

  for (const [id, met] of checks) {
    if (met && !currentBadges.includes(id)) {
      const found = BADGES.find((b) => b.id === id);
      if (found) unlocked.push(found);
    }
  }

  return unlocked;
}
