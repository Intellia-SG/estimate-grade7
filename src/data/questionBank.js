// 100 Verified, Mathematically Sound Grade 7 Questions across 10 Worlds (10 Questions per World)

export const staticQuestionBank = {
  // WORLD 1: Round & Estimate Sums (nearest ten; 5+ rounds UP)
  1: [
    {
      id: "w1_q1", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 78 + 45 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [78, 45], operation: "+", roundedOperands: [80, 50] },
      options: [140, 130, 120, 110], correctAnswer: 130,
      hint: "78 rounds to 80 and 45 ends in 5 so it rounds UP to 50. Then add.",
      explanation: "78 rounds to 80, and 45 rounds up to 50. 80 + 50 = 130."
    },
    {
      id: "w1_q2", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 63 + 29 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [63, 29], operation: "+", roundedOperands: [60, 30] },
      options: [100, 80, 110, 90], correctAnswer: 90,
      hint: "Round 63 to the nearest ten and 29 to the nearest ten, then add.",
      explanation: "63 rounds to 60, 29 rounds to 30. 60 + 30 = 90."
    },
    {
      id: "w1_q3", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 154 + 37 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [154, 37], operation: "+", roundedOperands: [150, 40] },
      options: [200, 190, 210, 180], correctAnswer: 190,
      hint: "Round 154 to the nearest ten and 37 to the nearest ten, then add.",
      explanation: "154 rounds to 150, 37 rounds to 40. 150 + 40 = 190."
    },
    {
      id: "w1_q4", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 88 + 56 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [88, 56], operation: "+", roundedOperands: [90, 60] },
      options: [170, 140, 150, 160], correctAnswer: 150,
      hint: "Round 88 to the nearest ten and 56 to the nearest ten, then add.",
      explanation: "88 rounds to 90, 56 rounds to 60. 90 + 60 = 150."
    },
    {
      id: "w1_q5", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 212 + 67 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [212, 67], operation: "+", roundedOperands: [210, 70] },
      options: [270, 280, 290, 300], correctAnswer: 280,
      hint: "Round 212 to the nearest ten and 67 to the nearest ten, then add.",
      explanation: "212 rounds to 210, 67 rounds to 70. 210 + 70 = 280."
    },
    {
      id: "w1_q6", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 47 + 94 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [47, 94], operation: "+", roundedOperands: [50, 90] },
      options: [130, 160, 140, 150], correctAnswer: 140,
      hint: "Round 47 to the nearest ten and 94 to the nearest ten, then add.",
      explanation: "47 rounds to 50, 94 rounds to 90. 50 + 90 = 140."
    },
    {
      id: "w1_q7", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 126 + 183 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [126, 183], operation: "+", roundedOperands: [130, 180] },
      options: [320, 330, 300, 310], correctAnswer: 310,
      hint: "Round 126 to the nearest ten and 183 to the nearest ten, then add.",
      explanation: "126 rounds to 130, 183 rounds to 180. 130 + 180 = 310."
    },
    {
      id: "w1_q8", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 59 + 71 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [59, 71], operation: "+", roundedOperands: [60, 70] },
      options: [150, 130, 120, 140], correctAnswer: 130,
      hint: "Round 59 to the nearest ten and 71 to the nearest ten, then add.",
      explanation: "59 rounds to 60, 71 rounds to 70. 60 + 70 = 130."
    },
    {
      id: "w1_q9", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 238 + 145 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [238, 145], operation: "+", roundedOperands: [240, 150] },
      options: [390, 370, 380, 400], correctAnswer: 390,
      hint: "238 rounds to 240 and 145 ends in 5 so it rounds UP to 150.",
      explanation: "238 rounds to 240, and 145 rounds up to 150. 240 + 150 = 390."
    },
    {
      id: "w1_q10", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 33 + 168 (round each number to the nearest ten first).",
      diagram: { type: "estimate", operands: [33, 168], operation: "+", roundedOperands: [30, 170] },
      options: [210, 220, 190, 200], correctAnswer: 200,
      hint: "Round 33 to the nearest ten and 168 to the nearest ten, then add.",
      explanation: "33 rounds to 30, 168 rounds to 170. 30 + 170 = 200."
    }
  ],

  // WORLD 2: Nearest Hundred Estimation
  2: [
    {
      id: "w2_q1", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 432 + 251.",
      diagram: { type: "estimate", operands: [432, 251], operation: "+", roundedOperands: [400, 300] },
      options: [680, 700, 800, 600], correctAnswer: 700,
      hint: "432 is closer to 400, and 251 is closer to 300. Add the hundreds.",
      explanation: "432 rounds to 400, 251 rounds to 300. 400 + 300 = 700."
    },
    {
      id: "w2_q2", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 376 + 124.",
      diagram: { type: "estimate", operands: [376, 124], operation: "+", roundedOperands: [400, 100] },
      options: [510, 600, 400, 500], correctAnswer: 500,
      hint: "Round 376 and 124 to the nearest hundred, then add.",
      explanation: "376 rounds to 400, 124 rounds to 100. 400 + 100 = 500."
    },
    {
      id: "w2_q3", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 589 + 213.",
      diagram: { type: "estimate", operands: [589, 213], operation: "+", roundedOperands: [600, 200] },
      options: [810, 700, 800, 900], correctAnswer: 800,
      hint: "Round 589 and 213 to the nearest hundred, then add.",
      explanation: "589 rounds to 600, 213 rounds to 200. 600 + 200 = 800."
    },
    {
      id: "w2_q4", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 714 + 158.",
      diagram: { type: "estimate", operands: [714, 158], operation: "+", roundedOperands: [700, 200] },
      options: [1000, 870, 900, 800], correctAnswer: 900,
      hint: "Round 714 and 158 to the nearest hundred, then add.",
      explanation: "714 rounds to 700, 158 rounds to 200. 700 + 200 = 900."
    },
    {
      id: "w2_q5", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 263 + 347.",
      diagram: { type: "estimate", operands: [263, 347], operation: "+", roundedOperands: [300, 300] },
      options: [700, 610, 500, 600], correctAnswer: 600,
      hint: "Round 263 and 347 to the nearest hundred, then add.",
      explanation: "263 rounds to 300, 347 rounds to 300. 300 + 300 = 600."
    },
    {
      id: "w2_q6", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 495 + 301.",
      diagram: { type: "estimate", operands: [495, 301], operation: "+", roundedOperands: [500, 300] },
      options: [800, 900, 700, 810], correctAnswer: 800,
      hint: "Round 495 and 301 to the nearest hundred, then add.",
      explanation: "495 rounds to 500, 301 rounds to 300. 500 + 300 = 800."
    },
    {
      id: "w2_q7", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 618 + 229.",
      diagram: { type: "estimate", operands: [618, 229], operation: "+", roundedOperands: [600, 200] },
      options: [800, 850, 900, 700], correctAnswer: 800,
      hint: "Round 618 and 229 to the nearest hundred, then add.",
      explanation: "618 rounds to 600, 229 rounds to 200. 600 + 200 = 800."
    },
    {
      id: "w2_q8", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 342 + 456.",
      diagram: { type: "estimate", operands: [342, 456], operation: "+", roundedOperands: [300, 500] },
      options: [810, 800, 900, 700], correctAnswer: 800,
      hint: "Round 342 and 456 to the nearest hundred, then add.",
      explanation: "342 rounds to 300, 456 rounds to 500. 300 + 500 = 800."
    },
    {
      id: "w2_q9", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 573 + 186.",
      diagram: { type: "estimate", operands: [573, 186], operation: "+", roundedOperands: [600, 200] },
      options: [760, 800, 700, 900], correctAnswer: 800,
      hint: "Round 573 and 186 to the nearest hundred, then add.",
      explanation: "573 rounds to 600, 186 rounds to 200. 600 + 200 = 800."
    },
    {
      id: "w2_q10", worldId: 2, difficulty: "Easy-Med", fact: "round_hundred",
      prompt: "Estimate by rounding each number to the nearest hundred: 827 + 143.",
      diagram: { type: "estimate", operands: [827, 143], operation: "+", roundedOperands: [800, 100] },
      options: [970, 1000, 800, 900], correctAnswer: 900,
      hint: "Round 827 and 143 to the nearest hundred, then add.",
      explanation: "827 rounds to 800, 143 rounds to 100. 800 + 100 = 900."
    }
  ],

  // WORLD 3: Estimating Products
  3: [
    {
      id: "w3_q1", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 29 × 41 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [29, 41], operation: "×", roundedOperands: [30, 40] },
      options: [1200, 1100, 1300, 1400], correctAnswer: 1200,
      hint: "Round 29 and 41 to the nearest ten, then multiply the friendly numbers.",
      explanation: "29 rounds to 30, 41 rounds to 40. 30 × 40 = 1200."
    },
    {
      id: "w3_q2", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 52 × 18 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [52, 18], operation: "×", roundedOperands: [50, 20] },
      options: [1100, 1000, 1200, 900], correctAnswer: 1000,
      hint: "Round 52 and 18 to the nearest ten, then multiply the friendly numbers.",
      explanation: "52 rounds to 50, 18 rounds to 20. 50 × 20 = 1000."
    },
    {
      id: "w3_q3", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 37 × 63 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [37, 63], operation: "×", roundedOperands: [40, 60] },
      options: [2600, 2500, 2300, 2400], correctAnswer: 2400,
      hint: "Round 37 and 63 to the nearest ten, then multiply the friendly numbers.",
      explanation: "37 rounds to 40, 63 rounds to 60. 40 × 60 = 2400."
    },
    {
      id: "w3_q4", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 24 × 89 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [24, 89], operation: "×", roundedOperands: [20, 90] },
      options: [1700, 1800, 2000, 1900], correctAnswer: 1800,
      hint: "Round 24 and 89 to the nearest ten, then multiply the friendly numbers.",
      explanation: "24 rounds to 20, 89 rounds to 90. 20 × 90 = 1800."
    },
    {
      id: "w3_q5", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 46 × 32 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [46, 32], operation: "×", roundedOperands: [50, 30] },
      options: [1400, 1500, 1600, 1700], correctAnswer: 1500,
      hint: "Round 46 and 32 to the nearest ten, then multiply the friendly numbers.",
      explanation: "46 rounds to 50, 32 rounds to 30. 50 × 30 = 1500."
    },
    {
      id: "w3_q6", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 78 × 21 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [78, 21], operation: "×", roundedOperands: [80, 20] },
      options: [1800, 1700, 1500, 1600], correctAnswer: 1600,
      hint: "Round 78 and 21 to the nearest ten, then multiply the friendly numbers.",
      explanation: "78 rounds to 80, 21 rounds to 20. 80 × 20 = 1600."
    },
    {
      id: "w3_q7", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 93 × 17 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [93, 17], operation: "×", roundedOperands: [90, 20] },
      options: [1800, 1900, 2000, 1700], correctAnswer: 1800,
      hint: "Round 93 and 17 to the nearest ten, then multiply the friendly numbers.",
      explanation: "93 rounds to 90, 17 rounds to 20. 90 × 20 = 1800."
    },
    {
      id: "w3_q8", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 56 × 44 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [56, 44], operation: "×", roundedOperands: [60, 40] },
      options: [2400, 2500, 2300, 2600], correctAnswer: 2400,
      hint: "Round 56 and 44 to the nearest ten, then multiply the friendly numbers.",
      explanation: "56 rounds to 60, 44 rounds to 40. 60 × 40 = 2400."
    },
    {
      id: "w3_q9", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 68 × 29 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [68, 29], operation: "×", roundedOperands: [70, 30] },
      options: [2000, 2200, 2300, 2100], correctAnswer: 2100,
      hint: "Round 68 and 29 to the nearest ten, then multiply the friendly numbers.",
      explanation: "68 rounds to 70, 29 rounds to 30. 70 × 30 = 2100."
    },
    {
      id: "w3_q10", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 33 × 57 (round each factor to the nearest ten first).",
      diagram: { type: "estimate", operands: [33, 57], operation: "×", roundedOperands: [30, 60] },
      options: [1900, 1800, 1700, 2000], correctAnswer: 1800,
      hint: "Round 33 and 57 to the nearest ten, then multiply the friendly numbers.",
      explanation: "33 rounds to 30, 57 rounds to 60. 30 × 60 = 1800."
    }
  ],

  // WORLD 4: Compatible Numbers for Division (friendly mental math multiples)
  4: [
    {
      id: "w4_q1", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 248 ÷ 5 (swap 248 for a nearby compatible multiple of 5).",
      diagram: { type: "estimate", operands: [248, 5], operation: "÷", roundedOperands: [250, 5] },
      options: [40, 50, 60, 45], correctAnswer: 50,
      hint: "248 is right next to 250, which divides cleanly by 5.",
      explanation: "248 is close to 250, and 250 ÷ 5 = 50."
    },
    {
      id: "w4_q2", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 92 ÷ 29 (round to nearby compatible numbers).",
      diagram: { type: "estimate", operands: [92, 29], operation: "÷", roundedOperands: [90, 30] },
      options: [3, 2, 4, 5], correctAnswer: 3,
      hint: "92 is close to 90 and 29 is close to 30. Divide 90 ÷ 30.",
      explanation: "92 ≈ 90 and 29 ≈ 30. 90 ÷ 30 = 3."
    },
    {
      id: "w4_q3", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 178 ÷ 9 (swap 178 for a nearby compatible multiple of 9).",
      diagram: { type: "estimate", operands: [178, 9], operation: "÷", roundedOperands: [180, 9] },
      options: [22, 25, 20, 18], correctAnswer: 20,
      hint: "178 is very close to 180, a friendly multiple of 9.",
      explanation: "178 ≈ 180, and 180 ÷ 9 = 20."
    },
    {
      id: "w4_q4", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 244 ÷ 6 (swap 244 for a nearby compatible multiple of 6).",
      diagram: { type: "estimate", operands: [244, 6], operation: "÷", roundedOperands: [240, 6] },
      options: [30, 50, 40, 45], correctAnswer: 40,
      hint: "244 is close to 240, and 24 ÷ 6 = 4.",
      explanation: "244 ≈ 240, and 240 ÷ 6 = 40."
    },
    {
      id: "w4_q5", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 142 ÷ 7 (swap 142 for a nearby compatible multiple of 7).",
      diagram: { type: "estimate", operands: [142, 7], operation: "÷", roundedOperands: [140, 7] },
      options: [30, 20, 15, 25], correctAnswer: 20,
      hint: "142 is close to 140, and 14 ÷ 7 = 2.",
      explanation: "142 ≈ 140, and 140 ÷ 7 = 20."
    },
    {
      id: "w4_q6", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 324 ÷ 8 (swap 324 for a nearby compatible multiple of 8).",
      diagram: { type: "estimate", operands: [324, 8], operation: "÷", roundedOperands: [320, 8] },
      options: [35, 45, 40, 30], correctAnswer: 40,
      hint: "324 is close to 320, and 32 ÷ 8 = 4.",
      explanation: "324 ≈ 320, and 320 ÷ 8 = 40."
    },
    {
      id: "w4_q7", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 203 ÷ 4 (swap 203 for a nearby compatible multiple of 4).",
      diagram: { type: "estimate", operands: [203, 4], operation: "÷", roundedOperands: [200, 4] },
      options: [50, 40, 55, 60], correctAnswer: 50,
      hint: "203 is close to 200, and 20 ÷ 4 = 5.",
      explanation: "203 ≈ 200, and 200 ÷ 4 = 50."
    },
    {
      id: "w4_q8", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 287 ÷ 29 (round to nearby compatible numbers).",
      diagram: { type: "estimate", operands: [287, 29], operation: "÷", roundedOperands: [300, 30] },
      options: [9, 11, 12, 10], correctAnswer: 10,
      hint: "287 is close to 300 (or 290) and 29 is close to 30.",
      explanation: "287 ≈ 300 and 29 ≈ 30. 300 ÷ 30 = 10."
    },
    {
      id: "w4_q9", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 122 ÷ 11 (swap 122 for a nearby compatible multiple of 11).",
      diagram: { type: "estimate", operands: [122, 11], operation: "÷", roundedOperands: [121, 11] },
      options: [11, 12, 10, 13], correctAnswer: 11,
      hint: "11 × 11 = 121, which is right next to 122.",
      explanation: "122 is close to 121, and 121 ÷ 11 = 11."
    },
    {
      id: "w4_q10", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 361 ÷ 18 (swap 361 for a nearby compatible multiple of 18).",
      diagram: { type: "estimate", operands: [361, 18], operation: "÷", roundedOperands: [360, 18] },
      options: [20, 18, 22, 25], correctAnswer: 20,
      hint: "36 ÷ 18 = 2, so 360 ÷ 18 is very easy.",
      explanation: "361 ≈ 360, and 360 ÷ 18 = 20."
    }
  ],

  // WORLD 5: Reading the Reasonableness Gauge
  5: [
    {
      id: "w5_q1", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 900. Your exact calculated answer came out to 908. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 900, exact: 908 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 908 to the estimate 900. Is it close, much smaller, or much larger?",
      explanation: "908 is very close to the estimate 900, so it is Reasonable."
    },
    {
      id: "w5_q2", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 900. Your exact calculated answer came out to 1908. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 900, exact: 1908 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too High",
      hint: "Compare 1908 to the estimate 900. Is it close, much smaller, or much larger?",
      explanation: "1908 is more than double the estimate 900, so it is Too High."
    },
    {
      id: "w5_q3", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 500. Your exact calculated answer came out to 340. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 500, exact: 340 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too Low",
      hint: "Compare 340 to the estimate 500. Is it close, much smaller, or much larger?",
      explanation: "340 is over 30% below the estimate 500, so it is Too Low."
    },
    {
      id: "w5_q4", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 1200. Your exact calculated answer came out to 1185. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 1200, exact: 1185 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 1185 to the estimate 1200. Is it close, much smaller, or much larger?",
      explanation: "1185 is very close to the estimate 1200, so it is Reasonable."
    },
    {
      id: "w5_q5", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 240. Your exact calculated answer came out to 610. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 240, exact: 610 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too High",
      hint: "Compare 610 to the estimate 240. Is it close, much smaller, or much larger?",
      explanation: "610 is much larger than the estimate 240, so it is Too High."
    },
    {
      id: "w5_q6", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 800. Your exact calculated answer came out to 795. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 800, exact: 795 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 795 to the estimate 800. Is it close, much smaller, or much larger?",
      explanation: "795 is very close to the estimate 800, so it is Reasonable."
    },
    {
      id: "w5_q7", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 60. Your exact calculated answer came out to 12. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 60, exact: 12 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too Low",
      hint: "Compare 12 to the estimate 60. Is it close, much smaller, or much larger?",
      explanation: "12 is much smaller than the estimate 60, so it is Too Low."
    },
    {
      id: "w5_q8", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 350. Your exact calculated answer came out to 351. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 350, exact: 351 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 351 to the estimate 350. Is it close, much smaller, or much larger?",
      explanation: "351 is right next to the estimate 350, so it is Reasonable."
    },
    {
      id: "w5_q9", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 1500. Your exact calculated answer came out to 2450. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 1500, exact: 2450 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too High",
      hint: "Compare 2450 to the estimate 1500. Is it close, much smaller, or much larger?",
      explanation: "2450 is much larger than the estimate 1500, so it is Too High."
    },
    {
      id: "w5_q10", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 90. Your exact calculated answer came out to 88. Is the exact answer reasonable?",
      diagram: { type: "gauge", estimate: 90, exact: 88 },
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 88 to the estimate 90. Is it close, much smaller, or much larger?",
      explanation: "88 is very close to the estimate 90, so it is Reasonable."
    }
  ],

  // WORLD 6: Mixing Estimation Strategies (nearest ten; 5+ rounds UP)
  6: [
    {
      id: "w6_q1", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 480 − 125 + 90 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [480, 125, 90], operations: ["−", "+"], roundedOperands: [480, 130, 90] },
      options: [450, 440, 460, 470], correctAnswer: 440,
      hint: "125 ends in 5 so it rounds up to 130: 480 − 130 + 90.",
      explanation: "480 − 130 + 90 = 350 + 90 = 440."
    },
    {
      id: "w6_q2", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 650 − 210 − 80 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [650, 210, 80], operations: ["−", "−"], roundedOperands: [650, 210, 80] },
      options: [380, 350, 360, 370], correctAnswer: 360,
      hint: "Subtract in order: 650 − 210 = 440, then subtract 80.",
      explanation: "650 − 210 − 80 = 360."
    },
    {
      id: "w6_q3", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 325 − 140 + 65 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [325, 140, 65], operations: ["−", "+"], roundedOperands: [330, 140, 70] },
      options: [260, 240, 250, 270], correctAnswer: 260,
      hint: "325 rounds up to 330 and 65 rounds up to 70: 330 − 140 + 70.",
      explanation: "330 − 140 + 70 = 190 + 70 = 260."
    },
    {
      id: "w6_q4", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 712 − 238 − 96 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [712, 238, 96], operations: ["−", "−"], roundedOperands: [710, 240, 100] },
      options: [360, 390, 370, 380], correctAnswer: 370,
      hint: "Round each number to the nearest ten: 710 − 240 − 100.",
      explanation: "710 − 240 − 100 = 370."
    },
    {
      id: "w6_q5", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 295 − 88 + 54 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [295, 88, 54], operations: ["−", "+"], roundedOperands: [300, 90, 50] },
      options: [260, 250, 280, 270], correctAnswer: 260,
      hint: "Round each number to the nearest ten: 300 − 90 + 50.",
      explanation: "300 − 90 + 50 = 260."
    },
    {
      id: "w6_q6", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 540 − 175 − 60 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [540, 175, 60], operations: ["−", "−"], roundedOperands: [540, 180, 60] },
      options: [290, 310, 320, 300], correctAnswer: 300,
      hint: "Round each number to the nearest ten: 540 − 180 − 60.",
      explanation: "540 − 180 − 60 = 300."
    },
    {
      id: "w6_q7", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 388 − 124 + 77 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [388, 124, 77], operations: ["−", "+"], roundedOperands: [390, 120, 80] },
      options: [350, 360, 370, 340], correctAnswer: 350,
      hint: "Round each number to the nearest ten: 390 − 120 + 80.",
      explanation: "390 − 120 + 80 = 350."
    },
    {
      id: "w6_q8", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 615 − 203 − 88 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [615, 203, 88], operations: ["−", "−"], roundedOperands: [620, 200, 90] },
      options: [350, 330, 320, 340], correctAnswer: 330,
      hint: "Round each number to the nearest ten: 620 − 200 − 90.",
      explanation: "620 − 200 − 90 = 330."
    },
    {
      id: "w6_q9", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 470 − 132 + 95 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [470, 132, 95], operations: ["−", "+"], roundedOperands: [470, 130, 100] },
      options: [440, 450, 430, 460], correctAnswer: 440,
      hint: "Round each number to the nearest ten: 470 − 130 + 100.",
      explanation: "470 − 130 + 100 = 440."
    },
    {
      id: "w6_q10", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 560 − 190 − 73 (round every number to the nearest ten first, then combine in order).",
      diagram: { type: "estimate", operands: [560, 190, 73], operations: ["−", "−"], roundedOperands: [560, 190, 70] },
      options: [300, 290, 310, 320], correctAnswer: 300,
      hint: "Round each number to the nearest ten: 560 − 190 − 70.",
      explanation: "560 − 190 − 70 = 300."
    }
  ],

  // WORLD 7: Percent & Decimal Estimation Twins
  7: [
    {
      id: "w7_q1", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $47.60. Estimate a 20% tip by first rounding the bill to about $50.",
      diagram: { type: "percent", base: 47.6, percent: 20, roundedBase: 50 },
      options: [20, 5, 15, 10], correctAnswer: 10,
      hint: "Round $47.60 to about $50, then find 20% of $50.",
      explanation: "$47.60 rounds to $50. 20% of $50 = $10."
    },
    {
      id: "w7_q2", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $82.30. Estimate a 15% tip by first rounding the bill to about $80.",
      diagram: { type: "percent", base: 82.3, percent: 15, roundedBase: 80 },
      options: [17, 7, 22, 12], correctAnswer: 12,
      hint: "Round $82.30 to about $80, then find 15% of $80 (10% + half of 10%).",
      explanation: "$82.30 rounds to $80. 10% is $8, 5% is $4, so 15% = $12."
    },
    {
      id: "w7_q3", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $118.90. Estimate a 10% tip by first rounding the bill to about $120.",
      diagram: { type: "percent", base: 118.9, percent: 10, roundedBase: 120 },
      options: [7, 12, 22, 17], correctAnswer: 12,
      hint: "Round $118.90 to about $120, then find 10% of $120.",
      explanation: "$118.90 rounds to $120. 10% of $120 = $12."
    },
    {
      id: "w7_q4", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $63.75. Estimate a 25% tip by first rounding the bill to about $60.",
      diagram: { type: "percent", base: 63.75, percent: 25, roundedBase: 60 },
      options: [10, 25, 20, 15], correctAnswer: 15,
      hint: "Round $63.75 to about $60, then find 25% (one-fourth) of $60.",
      explanation: "$63.75 rounds to $60. 25% of $60 = $15."
    },
    {
      id: "w7_q5", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $96.40. Estimate a 20% tip by first rounding the bill to about $100.",
      diagram: { type: "percent", base: 96.4, percent: 20, roundedBase: 100 },
      options: [25, 15, 30, 20], correctAnswer: 20,
      hint: "Round $96.40 to about $100, then find 20% of $100.",
      explanation: "$96.40 rounds to $100. 20% of $100 = $20."
    },
    {
      id: "w7_q6", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $38.60. Estimate a 15% tip by first rounding the bill to about $40.",
      diagram: { type: "percent", base: 38.6, percent: 15, roundedBase: 40 },
      options: [4, 6, 8, 10], correctAnswer: 6,
      hint: "Round $38.60 to $40, then find 10% ($4) plus 5% ($2).",
      explanation: "$38.60 rounds to $40. 15% of $40 = $4 + $2 = $6."
    },
    {
      id: "w7_q7", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $149.50. Estimate a 10% tip by first rounding the bill to about $150.",
      diagram: { type: "percent", base: 149.5, percent: 10, roundedBase: 150 },
      options: [10, 20, 25, 15], correctAnswer: 15,
      hint: "Round $149.50 to about $150, then find 10% of $150.",
      explanation: "$149.50 rounds to $150. 10% of $150 = $15."
    },
    {
      id: "w7_q8", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $72.85. Estimate a 20% tip by first rounding the bill to about $70.",
      diagram: { type: "percent", base: 72.85, percent: 20, roundedBase: 70 },
      options: [14, 24, 9, 19], correctAnswer: 14,
      hint: "Round $72.85 to about $70, then find 20% of $70.",
      explanation: "$72.85 rounds to $70. 20% of $70 = $14."
    },
    {
      id: "w7_q9", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $58.10. Estimate a 25% tip by first rounding the bill to about $60.",
      diagram: { type: "percent", base: 58.1, percent: 25, roundedBase: 60 },
      options: [15, 20, 25, 10], correctAnswer: 15,
      hint: "Round $58.10 to about $60, then find 25% of $60.",
      explanation: "$58.10 rounds to $60. 25% of $60 = $15."
    },
    {
      id: "w7_q10", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $105.60. Estimate a 15% tip by first rounding the bill to about $100.",
      diagram: { type: "percent", base: 105.6, percent: 15, roundedBase: 100 },
      options: [20, 10, 15, 25], correctAnswer: 15,
      hint: "Round $105.60 to about $100, then find 15% of $100.",
      explanation: "$105.60 rounds to $100. 15% of $100 = $15."
    }
  ],

  // WORLD 8: Multi-Step Estimation Challenge
  8: [
    {
      id: "w8_q1", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (198 × 4) + 305 — round the larger numbers to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [198, 4, 305], operations: ["×", "+"], roundedOperands: [200, 4, 310] },
      options: [1110, 1050, 1150, 1200], correctAnswer: 1110,
      hint: "198 rounds to 200 and 305 rounds up to 310. Compute (200 × 4) + 310.",
      explanation: "(200 × 4) + 310 = 800 + 310 = 1110."
    },
    {
      id: "w8_q2", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (52 × 19) + 410 — round 52 and 19 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [52, 19, 410], operations: ["×", "+"], roundedOperands: [50, 20, 410] },
      options: [1310, 1410, 1360, 1460], correctAnswer: 1410,
      hint: "52 rounds to 50 and 19 rounds to 20. Compute (50 × 20) + 410.",
      explanation: "(50 × 20) + 410 = 1000 + 410 = 1410."
    },
    {
      id: "w8_q3", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (287 × 3) − 150 — round 287 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [287, 3, 150], operations: ["×", "−"], roundedOperands: [290, 3, 150] },
      options: [670, 820, 720, 770], correctAnswer: 720,
      hint: "First estimate 290 × 3 = 870, then subtract 150.",
      explanation: "(290 × 3) − 150 = 870 − 150 = 720."
    },
    {
      id: "w8_q4", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (61 × 8) + 220 — round 61 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [61, 8, 220], operations: ["×", "+"], roundedOperands: [60, 8, 220] },
      options: [800, 700, 750, 650], correctAnswer: 700,
      hint: "First estimate 60 × 8 = 480, then add 220.",
      explanation: "(60 × 8) + 220 = 480 + 220 = 700."
    },
    {
      id: "w8_q5", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (145 × 6) − 90 — round 145 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [145, 6, 90], operations: ["×", "−"], roundedOperands: [150, 6, 90] },
      options: [750, 810, 850, 900], correctAnswer: 810,
      hint: "145 ends in 5 so it rounds up to 150. Multiply 150 × 6, then subtract 90.",
      explanation: "(150 × 6) − 90 = 900 − 90 = 810."
    },
    {
      id: "w8_q6", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (33 × 29) + 275 — round every number to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [33, 29, 275], operations: ["×", "+"], roundedOperands: [30, 30, 280] },
      options: [1250, 1180, 1150, 1200], correctAnswer: 1180,
      hint: "33 → 30, 29 → 30, 275 → 280. Compute (30 × 30) + 280.",
      explanation: "(30 × 30) + 280 = 900 + 280 = 1180."
    },
    {
      id: "w8_q7", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (78 × 12) − 340 — round 78 and 12 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [78, 12, 340], operations: ["×", "−"], roundedOperands: [80, 10, 340] },
      options: [460, 560, 620, 520], correctAnswer: 460,
      hint: "78 → 80, 12 → 10. Compute (80 × 10) − 340.",
      explanation: "(80 × 10) − 340 = 800 − 340 = 460."
    },
    {
      id: "w8_q8", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (24 × 47) + 190 — round 24 and 47 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [24, 47, 190], operations: ["×", "+"], roundedOperands: [20, 50, 190] },
      options: [1130, 1190, 1230, 1090], correctAnswer: 1190,
      hint: "24 → 20, 47 → 50. Compute (20 × 50) + 190.",
      explanation: "(20 × 50) + 190 = 1000 + 190 = 1190."
    },
    {
      id: "w8_q9", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (112 × 5) − 260 — round 112 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [112, 5, 260], operations: ["×", "−"], roundedOperands: [110, 5, 260] },
      options: [240, 290, 390, 340], correctAnswer: 290,
      hint: "First estimate 110 × 5 = 550, then subtract 260.",
      explanation: "(110 × 5) − 260 = 550 − 260 = 290."
    },
    {
      id: "w8_q10", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (39 × 21) + 180 — round 39 and 21 to the nearest ten before combining.",
      diagram: { type: "estimate", operands: [39, 21, 180], operations: ["×", "+"], roundedOperands: [40, 20, 180] },
      options: [980, 1020, 1120, 940], correctAnswer: 980,
      hint: "39 → 40, 21 → 20. Compute (40 × 20) + 180.",
      explanation: "(40 × 20) + 180 = 800 + 180 = 980."
    }
  ],

  // WORLD 9: Estimation Word Problems
  9: [
    {
      id: "w9_q1", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A road trip covers two legs of 287 km and 164 km. Estimate the total distance (round each to the nearest ten).",
      diagram: { type: "estimate", operands: [287, 164], operation: "+", roundedOperands: [290, 160] },
      options: [440, 470, 450, 460], correctAnswer: 450,
      hint: "Round 287 and 164 to the nearest ten, then add the friendly numbers.",
      explanation: "287 rounds to 290, 164 rounds to 160. 290 + 160 = 450."
    },
    {
      id: "w9_q2", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A fundraiser sold 342 tickets on Friday and 219 tickets on Saturday. Estimate the total tickets (nearest ten).",
      diagram: { type: "estimate", operands: [342, 219], operation: "+", roundedOperands: [340, 220] },
      options: [550, 580, 560, 570], correctAnswer: 560,
      hint: "Round 342 and 219 to the nearest ten, then add the friendly numbers.",
      explanation: "342 rounds to 340, 219 rounds to 220. 340 + 220 = 560."
    },
    {
      id: "w9_q3", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A recipe needs 158 g of flour and 96 g of sugar. Estimate the total dry ingredients (nearest ten).",
      diagram: { type: "estimate", operands: [158, 96], operation: "+", roundedOperands: [160, 100] },
      options: [270, 260, 280, 250], correctAnswer: 260,
      hint: "Round 158 and 96 to the nearest ten, then add the friendly numbers.",
      explanation: "158 rounds to 160, 96 rounds to 100. 160 + 100 = 260."
    },
    {
      id: "w9_q4", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A basketball team scored 47 points in half 1 and 38 points in half 2. Estimate total points (nearest ten).",
      diagram: { type: "estimate", operands: [47, 38], operation: "+", roundedOperands: [50, 40] },
      options: [110, 80, 100, 90], correctAnswer: 90,
      hint: "Round 47 and 38 to the nearest ten, then add the friendly numbers.",
      explanation: "47 rounds to 50, 38 rounds to 40. 50 + 40 = 90."
    },
    {
      id: "w9_q5", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A warehouse shipped 263 boxes on Monday and 178 boxes on Tuesday. Estimate total boxes (nearest ten).",
      diagram: { type: "estimate", operands: [263, 178], operation: "+", roundedOperands: [260, 180] },
      options: [460, 450, 440, 430], correctAnswer: 440,
      hint: "Round 263 and 178 to the nearest ten, then add the friendly numbers.",
      explanation: "263 rounds to 260, 178 rounds to 180. 260 + 180 = 440."
    },
    {
      id: "w9_q6", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A charity walk raised $412 in the morning and $295 in the afternoon. Estimate total raised (nearest ten).",
      diagram: { type: "estimate", operands: [412, 295], operation: "+", roundedOperands: [410, 300] },
      options: [710, 720, 700, 730], correctAnswer: 710,
      hint: "Round 412 to 410 and 295 up to 300, then add.",
      explanation: "412 rounds to 410, 295 rounds up to 300. 410 + 300 = 710."
    },
    {
      id: "w9_q7", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A farmer picked 84 kg of apples and 57 kg of pears. Estimate the total kilograms (nearest ten).",
      diagram: { type: "estimate", operands: [84, 57], operation: "+", roundedOperands: [80, 60] },
      options: [150, 160, 140, 130], correctAnswer: 140,
      hint: "Round 84 and 57 to the nearest ten, then add the friendly numbers.",
      explanation: "84 rounds to 80, 57 rounds to 60. 80 + 60 = 140."
    },
    {
      id: "w9_q8", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A theatre sold 326 adult tickets and 144 child tickets. Estimate the total tickets sold (nearest ten).",
      diagram: { type: "estimate", operands: [326, 144], operation: "+", roundedOperands: [330, 140] },
      options: [460, 480, 490, 470], correctAnswer: 470,
      hint: "Round 326 and 144 to the nearest ten, then add the friendly numbers.",
      explanation: "326 rounds to 330, 144 rounds to 140. 330 + 140 = 470."
    },
    {
      id: "w9_q9", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A cyclist rode 590 m uphill and 235 m downhill. Estimate the total distance (nearest ten).",
      diagram: { type: "estimate", operands: [590, 235], operation: "+", roundedOperands: [590, 240] },
      options: [820, 830, 850, 840], correctAnswer: 830,
      hint: "590 stays 590, and 235 rounds up to 240. Add them.",
      explanation: "590 + 240 = 830."
    },
    {
      id: "w9_q10", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A library received 176 donated books and 238 purchased books. Estimate total new books (nearest ten).",
      diagram: { type: "estimate", operands: [176, 238], operation: "+", roundedOperands: [180, 240] },
      options: [430, 420, 410, 440], correctAnswer: 420,
      hint: "Round 176 and 238 to the nearest ten, then add the friendly numbers.",
      explanation: "176 rounds to 180, 238 rounds to 240. 180 + 240 = 420."
    }
  ],

  // WORLD 10: Verify Like a Pro! (Budget remaining category; 5+ rounds UP)
  10: [
    {
      id: "w10_q1", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $400 total. Three expenses cost $85, $120, and $65. Round each to the nearest $10 and estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [85, 120, 65], operation: "+", roundedOperands: [90, 120, 70], target: 400 },
      options: [120, 140, 130, 150], correctAnswer: 120,
      hint: "85 → 90, 120 → 120, 65 → 70. Add them, then subtract from $400.",
      explanation: "Rounded costs: $90 + $120 + $70 = $280. $400 − $280 = $120."
    },
    {
      id: "w10_q2", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $600 total. Three expenses cost $145, $210, and $95. Round each to the nearest $10 and estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [145, 210, 95], operation: "+", roundedOperands: [150, 210, 100], target: 600 },
      options: [160, 150, 140, 130], correctAnswer: 140,
      hint: "145 → 150, 210 → 210, 95 → 100. Add them, then subtract from $600.",
      explanation: "Rounded costs: $150 + $210 + $100 = $460. $600 − $460 = $140."
    },
    {
      id: "w10_q3", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $350 total. Three expenses cost $70, $110, and $60. Estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [70, 110, 60], operation: "+", roundedOperands: [70, 110, 60], target: 350 },
      options: [120, 110, 100, 130], correctAnswer: 110,
      hint: "Add $70 + $110 + $60, then subtract from $350.",
      explanation: "$70 + $110 + $60 = $240. $350 − $240 = $110."
    },
    {
      id: "w10_q4", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $500 total. Three expenses cost $130, $160, and $80. Estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [130, 160, 80], operation: "+", roundedOperands: [130, 160, 80], target: 500 },
      options: [120, 140, 130, 150], correctAnswer: 130,
      hint: "Add $130 + $160 + $80, then subtract from $500.",
      explanation: "$130 + $160 + $80 = $370. $500 − $370 = $130."
    },
    {
      id: "w10_q5", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $750 total. Three expenses cost $220, $180, and $140. Estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [220, 180, 140], operation: "+", roundedOperands: [220, 180, 140], target: 750 },
      options: [230, 220, 210, 200], correctAnswer: 210,
      hint: "Add $220 + $180 + $140, then subtract from $750.",
      explanation: "$220 + $180 + $140 = $540. $750 − $540 = $210."
    },
    {
      id: "w10_q6", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $450 total. Three expenses cost $95, $140, and $85. Round each to the nearest $10 and estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [95, 140, 85], operation: "+", roundedOperands: [100, 140, 90], target: 450 },
      options: [120, 130, 140, 150], correctAnswer: 120,
      hint: "95 → 100, 140 → 140, 85 → 90. Add them, then subtract from $450.",
      explanation: "Rounded costs: $100 + $140 + $90 = $330. $450 − $330 = $120."
    },
    {
      id: "w10_q7", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $300 total. Three expenses cost $55, $90, and $65. Round each to the nearest $10 and estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [55, 90, 65], operation: "+", roundedOperands: [60, 90, 70], target: 300 },
      options: [110, 80, 90, 100], correctAnswer: 80,
      hint: "55 → 60, 90 → 90, 65 → 70. Add them, then subtract from $300.",
      explanation: "Rounded costs: $60 + $90 + $70 = $220. $300 − $220 = $80."
    },
    {
      id: "w10_q8", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $650 total. Three expenses cost $160, $175, and $120. Round each to the nearest $10 and estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [160, 175, 120], operation: "+", roundedOperands: [160, 180, 120], target: 650 },
      options: [180, 200, 210, 190], correctAnswer: 190,
      hint: "160 → 160, 175 → 180, 120 → 120. Add them, then subtract from $650.",
      explanation: "Rounded costs: $160 + $180 + $120 = $460. $650 − $460 = $190."
    },
    {
      id: "w10_q9", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $550 total. Three expenses cost $110, $150, and $140. Estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [110, 150, 140], operation: "+", roundedOperands: [110, 150, 140], target: 550 },
      options: [150, 170, 140, 160], correctAnswer: 150,
      hint: "Add $110 + $150 + $140, then subtract from $550.",
      explanation: "$110 + $150 + $140 = $400. $550 − $400 = $150."
    },
    {
      id: "w10_q10", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget is $700 total. Three expenses cost $195, $165, and $150. Round each to the nearest $10 and estimate the remaining 4th category.",
      diagram: { type: "estimate", operands: [195, 165, 150], operation: "+", roundedOperands: [200, 170, 150], target: 700 },
      options: [200, 210, 190, 180], correctAnswer: 180,
      hint: "195 → 200, 165 → 170, 150 → 150. Add them, then subtract from $700.",
      explanation: "Rounded costs: $200 + $170 + $150 = $520. $700 − $520 = $180."
    }
  ]
};

export function buildWorldSession(worldId, sessionSize = 10) {
  const worldQuestions = staticQuestionBank[worldId] || staticQuestionBank[1];
  return [...worldQuestions].slice(0, sessionSize);
}

export default staticQuestionBank;
