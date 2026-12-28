// 3 Story Slides (Sections A, B, C) aligned 1-to-1 with Simulation Stations A, B, C

export const storySlides = [
  {
    id: 1,
    section: 'A',
    title: 'Section A: The Estimation Toolkit',
    image: '/assets/images/story_1.jpg',
    imageEmoji: '🧮',
    imageBg: '#2d1b6b',
    character: 'Robo',
    characterEmoji: '🤖',
    bubble: 'Every strategy swaps tricky numbers for friendly ones BEFORE you compute!',
    narrative:
      'In Grade 7, we use four fast strategies to estimate before calculating: Rounding to the nearest dollar, ten, or hundred (remember 5 or more rounds up: 45 → 50); Front-End Estimation using the leading digits; Compatible Numbers that divide or multiply cleanly (243 ÷ 5 → 250 ÷ 5 = 50); and Clustering when values sit near the same target.',
    keyPoint: 'KEY POINT: Round or swap to friendly numbers first — follow the rounding rules!',
    badge: 'Section A · Slide 1 of 3',
  },
  {
    id: 2,
    section: 'B',
    title: 'Section B: The Golden Verify Rule',
    image: '/assets/images/story_2.jpg',
    imageEmoji: '⚖️',
    imageBg: '#1a0f4e',
    character: 'Maya',
    characterEmoji: '👧',
    bubble: 'If your exact answer lands far from your estimate, stop and audit the work!',
    narrative:
      'Estimation is also your built-in mistake detector! Suppose you estimate 396 + 512 as 400 + 500 = 900. If your calculator or paper work gives 908, that lands right in the Reasonable zone. But if a slipped digit gives 1,908 or 340, the Reasonableness Gauge flashes Too High or Too Low — telling you to recheck!',
    keyPoint: 'GOLDEN RULE: Compare Exact vs Estimate — a gap over ~20% signals a calculation error!',
    badge: 'Section B · Slide 2 of 3',
  },
  {
    id: 3,
    section: 'C',
    title: 'Section C: Real-World Budgets & Tips',
    image: '/assets/images/story_3.jpg',
    imageEmoji: '🎉',
    imageBg: '#160b36',
    character: 'Leo',
    characterEmoji: '👦',
    bubble: 'Round each receipt item first to check party budgets, tips, and remaining funds!',
    narrative:
      'Real life runs on multi-step estimates! When planning a $300 class party or checking a restaurant bill, round each cost to a friendly ten or dollar first, add the known items, and subtract from your total budget to see what remains. For tips or discounts, round the bill first — 20% of $47.60 becomes 20% of $50 = $10!',
    keyPoint: 'REAL-WORLD RULE: Round expenses and bills first to predict totals, tips, and leftover budget!',
    badge: 'Section C · Slide 3 of 3',
  },
];

export default storySlides;
