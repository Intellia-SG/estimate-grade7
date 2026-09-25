// 100 Deterministic Practice Questions across 10 Worlds (10 Questions per World)

export const staticQuestionBank = {
  // WORLD 1: Round & Estimate Sums
  1: [
    {
      id: "w1_q1", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 78 + 45 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [78, 45], "operation": "+", "roundedOperands": [80, 40]},
      options: [140, 130, 120, 110], correctAnswer: 120,
      hint: "Round 78 to the nearest ten and 45 to the nearest ten, then add.",
      explanation: "78 rounds to 80, 45 rounds to 40. 80 + 40 = 120."
    },
    {
      id: "w1_q2", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 63 + 29 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [63, 29], "operation": "+", "roundedOperands": [60, 30]},
      options: [100, 80, 110, 90], correctAnswer: 90,
      hint: "Round 63 to the nearest ten and 29 to the nearest ten, then add.",
      explanation: "63 rounds to 60, 29 rounds to 30. 60 + 30 = 90."
    },
    {
      id: "w1_q3", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 154 + 37 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [154, 37], "operation": "+", "roundedOperands": [150, 40]},
      options: [200, 190, 210, 180], correctAnswer: 190,
      hint: "Round 154 to the nearest ten and 37 to the nearest ten, then add.",
      explanation: "154 rounds to 150, 37 rounds to 40. 150 + 40 = 190."
    },
    {
      id: "w1_q4", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 88 + 56 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [88, 56], "operation": "+", "roundedOperands": [90, 60]},
      options: [170, 140, 150, 160], correctAnswer: 150,
      hint: "Round 88 to the nearest ten and 56 to the nearest ten, then add.",
      explanation: "88 rounds to 90, 56 rounds to 60. 90 + 60 = 150."
    },
    {
      id: "w1_q5", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 212 + 67 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [212, 67], "operation": "+", "roundedOperands": [210, 70]},
      options: [270, 280, 290, 300], correctAnswer: 280,
      hint: "Round 212 to the nearest ten and 67 to the nearest ten, then add.",
      explanation: "212 rounds to 210, 67 rounds to 70. 210 + 70 = 280."
    },
    {
      id: "w1_q6", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 47 + 94 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [47, 94], "operation": "+", "roundedOperands": [50, 90]},
      options: [130, 160, 140, 150], correctAnswer: 140,
      hint: "Round 47 to the nearest ten and 94 to the nearest ten, then add.",
      explanation: "47 rounds to 50, 94 rounds to 90. 50 + 90 = 140."
    },
    {
      id: "w1_q7", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 126 + 183 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [126, 183], "operation": "+", "roundedOperands": [130, 180]},
      options: [320, 330, 300, 310], correctAnswer: 310,
      hint: "Round 126 to the nearest ten and 183 to the nearest ten, then add.",
      explanation: "126 rounds to 130, 183 rounds to 180. 130 + 180 = 310."
    },
    {
      id: "w1_q8", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 59 + 71 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [59, 71], "operation": "+", "roundedOperands": [60, 70]},
      options: [150, 130, 120, 140], correctAnswer: 130,
      hint: "Round 59 to the nearest ten and 71 to the nearest ten, then add.",
      explanation: "59 rounds to 60, 71 rounds to 70. 60 + 70 = 130."
    },
    {
      id: "w1_q9", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 238 + 145 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [238, 145], "operation": "+", "roundedOperands": [240, 140]},
      options: [390, 370, 380, 400], correctAnswer: 380,
      hint: "Round 238 to the nearest ten and 145 to the nearest ten, then add.",
      explanation: "238 rounds to 240, 145 rounds to 140. 240 + 140 = 380."
    },
    {
      id: "w1_q10", worldId: 1, difficulty: "Easy", fact: "round_sum_ten",
      prompt: "Estimate the sum: 33 + 168 (round each number to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [33, 168], "operation": "+", "roundedOperands": [30, 170]},
      options: [210, 220, 190, 200], correctAnswer: 200,
      hint: "Round 33 to the nearest ten and 168 to the nearest ten, then add.",
      explanation: "33 rounds to 30, 168 rounds to 170. 30 + 170 = 200."
    }
  ],

  // WORLD 2: Front-End Estimation
  2: [
    {
      id: "w2_q1", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 432 + 251 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [432, 251], "operation": "+", "roundedOperands": [400, 300]},
      options: [680, 700, 800, 600], correctAnswer: 700,
      hint: "Look at the hundreds digit of 432 and 251, then round each to the nearest hundred.",
      explanation: "432 rounds to 400, 251 rounds to 300. 400 + 300 = 700."
    },
    {
      id: "w2_q2", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 376 + 124 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [376, 124], "operation": "+", "roundedOperands": [400, 100]},
      options: [510, 600, 400, 500], correctAnswer: 500,
      hint: "Look at the hundreds digit of 376 and 124, then round each to the nearest hundred.",
      explanation: "376 rounds to 400, 124 rounds to 100. 400 + 100 = 500."
    },
    {
      id: "w2_q3", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 589 + 213 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [589, 213], "operation": "+", "roundedOperands": [600, 200]},
      options: [810, 700, 800, 900], correctAnswer: 800,
      hint: "Look at the hundreds digit of 589 and 213, then round each to the nearest hundred.",
      explanation: "589 rounds to 600, 213 rounds to 200. 600 + 200 = 800."
    },
    {
      id: "w2_q4", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 714 + 158 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [714, 158], "operation": "+", "roundedOperands": [700, 200]},
      options: [1000, 870, 900, 800], correctAnswer: 900,
      hint: "Look at the hundreds digit of 714 and 158, then round each to the nearest hundred.",
      explanation: "714 rounds to 700, 158 rounds to 200. 700 + 200 = 900."
    },
    {
      id: "w2_q5", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 263 + 347 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [263, 347], "operation": "+", "roundedOperands": [300, 300]},
      options: [700, 610, 500, 600], correctAnswer: 600,
      hint: "Look at the hundreds digit of 263 and 347, then round each to the nearest hundred.",
      explanation: "263 rounds to 300, 347 rounds to 300. 300 + 300 = 600."
    },
    {
      id: "w2_q6", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 495 + 301 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [495, 301], "operation": "+", "roundedOperands": [500, 300]},
      options: [800, 900, 700, 810], correctAnswer: 800,
      hint: "Look at the hundreds digit of 495 and 301, then round each to the nearest hundred.",
      explanation: "495 rounds to 500, 301 rounds to 300. 500 + 300 = 800."
    },
    {
      id: "w2_q7", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 618 + 229 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [618, 229], "operation": "+", "roundedOperands": [600, 200]},
      options: [800, 850, 900, 700], correctAnswer: 800,
      hint: "Look at the hundreds digit of 618 and 229, then round each to the nearest hundred.",
      explanation: "618 rounds to 600, 229 rounds to 200. 600 + 200 = 800."
    },
    {
      id: "w2_q8", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 342 + 456 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [342, 456], "operation": "+", "roundedOperands": [300, 500]},
      options: [810, 800, 900, 700], correctAnswer: 800,
      hint: "Look at the hundreds digit of 342 and 456, then round each to the nearest hundred.",
      explanation: "342 rounds to 300, 456 rounds to 500. 300 + 500 = 800."
    },
    {
      id: "w2_q9", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 573 + 186 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [573, 186], "operation": "+", "roundedOperands": [600, 200]},
      options: [760, 800, 700, 900], correctAnswer: 800,
      hint: "Look at the hundreds digit of 573 and 186, then round each to the nearest hundred.",
      explanation: "573 rounds to 600, 186 rounds to 200. 600 + 200 = 800."
    },
    {
      id: "w2_q10", worldId: 2, difficulty: "Easy-Med", fact: "front_end_hundred",
      prompt: "Use front-end estimation: 827 + 143 (round each number to the nearest hundred using its leading digit).",
      diagram: {"type": "estimate", "operands": [827, 143], "operation": "+", "roundedOperands": [800, 100]},
      options: [970, 1000, 800, 900], correctAnswer: 900,
      hint: "Look at the hundreds digit of 827 and 143, then round each to the nearest hundred.",
      explanation: "827 rounds to 800, 143 rounds to 100. 800 + 100 = 900."
    }
  ],

  // WORLD 3: Estimating Products
  3: [
    {
      id: "w3_q1", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 29 \u00d7 41 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [29, 41], "operation": "\u00d7", "roundedOperands": [30, 40]},
      options: [1200, 1100, 1300, 1400], correctAnswer: 1200,
      hint: "Round 29 and 41 to the nearest ten, then multiply the friendly numbers.",
      explanation: "29 rounds to 30, 41 rounds to 40. 30 \u00d7 40 = 1200."
    },
    {
      id: "w3_q2", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 52 \u00d7 18 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [52, 18], "operation": "\u00d7", "roundedOperands": [50, 20]},
      options: [1100, 1000, 1200, 900], correctAnswer: 1000,
      hint: "Round 52 and 18 to the nearest ten, then multiply the friendly numbers.",
      explanation: "52 rounds to 50, 18 rounds to 20. 50 \u00d7 20 = 1000."
    },
    {
      id: "w3_q3", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 37 \u00d7 63 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [37, 63], "operation": "\u00d7", "roundedOperands": [40, 60]},
      options: [2600, 2500, 2300, 2400], correctAnswer: 2400,
      hint: "Round 37 and 63 to the nearest ten, then multiply the friendly numbers.",
      explanation: "37 rounds to 40, 63 rounds to 60. 40 \u00d7 60 = 2400."
    },
    {
      id: "w3_q4", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 24 \u00d7 89 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [24, 89], "operation": "\u00d7", "roundedOperands": [20, 90]},
      options: [1700, 1800, 2000, 1900], correctAnswer: 1800,
      hint: "Round 24 and 89 to the nearest ten, then multiply the friendly numbers.",
      explanation: "24 rounds to 20, 89 rounds to 90. 20 \u00d7 90 = 1800."
    },
    {
      id: "w3_q5", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 46 \u00d7 32 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [46, 32], "operation": "\u00d7", "roundedOperands": [50, 30]},
      options: [1400, 1500, 1600, 1700], correctAnswer: 1500,
      hint: "Round 46 and 32 to the nearest ten, then multiply the friendly numbers.",
      explanation: "46 rounds to 50, 32 rounds to 30. 50 \u00d7 30 = 1500."
    },
    {
      id: "w3_q6", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 78 \u00d7 21 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [78, 21], "operation": "\u00d7", "roundedOperands": [80, 20]},
      options: [1800, 1700, 1500, 1600], correctAnswer: 1600,
      hint: "Round 78 and 21 to the nearest ten, then multiply the friendly numbers.",
      explanation: "78 rounds to 80, 21 rounds to 20. 80 \u00d7 20 = 1600."
    },
    {
      id: "w3_q7", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 93 \u00d7 17 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [93, 17], "operation": "\u00d7", "roundedOperands": [90, 20]},
      options: [1800, 1900, 2000, 1700], correctAnswer: 1800,
      hint: "Round 93 and 17 to the nearest ten, then multiply the friendly numbers.",
      explanation: "93 rounds to 90, 17 rounds to 20. 90 \u00d7 20 = 1800."
    },
    {
      id: "w3_q8", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 56 \u00d7 44 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [56, 44], "operation": "\u00d7", "roundedOperands": [60, 40]},
      options: [2400, 2500, 2300, 2600], correctAnswer: 2400,
      hint: "Round 56 and 44 to the nearest ten, then multiply the friendly numbers.",
      explanation: "56 rounds to 60, 44 rounds to 40. 60 \u00d7 40 = 2400."
    },
    {
      id: "w3_q9", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 68 \u00d7 29 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [68, 29], "operation": "\u00d7", "roundedOperands": [70, 30]},
      options: [2000, 2200, 2300, 2100], correctAnswer: 2100,
      hint: "Round 68 and 29 to the nearest ten, then multiply the friendly numbers.",
      explanation: "68 rounds to 70, 29 rounds to 30. 70 \u00d7 30 = 2100."
    },
    {
      id: "w3_q10", worldId: 3, difficulty: "Easy-Med", fact: "round_product_ten",
      prompt: "Estimate the product: 33 \u00d7 57 (round each factor to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [33, 57], "operation": "\u00d7", "roundedOperands": [30, 60]},
      options: [1900, 1800, 1700, 2000], correctAnswer: 1800,
      hint: "Round 33 and 57 to the nearest ten, then multiply the friendly numbers.",
      explanation: "33 rounds to 30, 57 rounds to 60. 30 \u00d7 60 = 1800."
    }
  ],

  // WORLD 4: Compatible Numbers for Division
  4: [
    {
      id: "w4_q1", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 243 \u00f7 5 (adjust 243 to a nearby compatible number that divides evenly by 5).",
      diagram: {"type": "estimate", "operands": [243, 5], "operation": "\u00f7", "roundedOperands": [245, 5]},
      options: [51, 50, 48, 49], correctAnswer: 49,
      hint: "Find the multiple of 5 closest to 243, then divide.",
      explanation: "243 is close to 245, and 245 \u00f7 5 = 49."
    },
    {
      id: "w4_q2", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 92 \u00f7 29 (adjust 92 to a nearby compatible number that divides evenly by 29).",
      diagram: {"type": "estimate", "operands": [92, 29], "operation": "\u00f7", "roundedOperands": [87, 29]},
      options: [3, 2, 4, 5], correctAnswer: 3,
      hint: "Find the multiple of 29 closest to 92, then divide.",
      explanation: "92 is close to 87, and 87 \u00f7 29 = 3."
    },
    {
      id: "w4_q3", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 178 \u00f7 9 (adjust 178 to a nearby compatible number that divides evenly by 9).",
      diagram: {"type": "estimate", "operands": [178, 9], "operation": "\u00f7", "roundedOperands": [180, 9]},
      options: [22, 21, 20, 19], correctAnswer: 20,
      hint: "Find the multiple of 9 closest to 178, then divide.",
      explanation: "178 is close to 180, and 180 \u00f7 9 = 20."
    },
    {
      id: "w4_q4", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 266 \u00f7 6 (adjust 266 to a nearby compatible number that divides evenly by 6).",
      diagram: {"type": "estimate", "operands": [266, 6], "operation": "\u00f7", "roundedOperands": [264, 6]},
      options: [45, 46, 44, 43], correctAnswer: 44,
      hint: "Find the multiple of 6 closest to 266, then divide.",
      explanation: "266 is close to 264, and 264 \u00f7 6 = 44."
    },
    {
      id: "w4_q5", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 151 \u00f7 7 (adjust 151 to a nearby compatible number that divides evenly by 7).",
      diagram: {"type": "estimate", "operands": [151, 7], "operation": "\u00f7", "roundedOperands": [154, 7]},
      options: [23, 21, 22, 24], correctAnswer: 22,
      hint: "Find the multiple of 7 closest to 151, then divide.",
      explanation: "151 is close to 154, and 154 \u00f7 7 = 22."
    },
    {
      id: "w4_q6", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 324 \u00f7 8 (adjust 324 to a nearby compatible number that divides evenly by 8).",
      diagram: {"type": "estimate", "operands": [324, 8], "operation": "\u00f7", "roundedOperands": [320, 8]},
      options: [41, 42, 40, 39], correctAnswer: 40,
      hint: "Find the multiple of 8 closest to 324, then divide.",
      explanation: "324 is close to 320, and 320 \u00f7 8 = 40."
    },
    {
      id: "w4_q7", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 203 \u00f7 4 (adjust 203 to a nearby compatible number that divides evenly by 4).",
      diagram: {"type": "estimate", "operands": [203, 4], "operation": "\u00f7", "roundedOperands": [204, 4]},
      options: [51, 50, 52, 53], correctAnswer: 51,
      hint: "Find the multiple of 4 closest to 203, then divide.",
      explanation: "203 is close to 204, and 204 \u00f7 4 = 51."
    },
    {
      id: "w4_q8", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 287 \u00f7 29 (adjust 287 to a nearby compatible number that divides evenly by 29).",
      diagram: {"type": "estimate", "operands": [287, 29], "operation": "\u00f7", "roundedOperands": [290, 29]},
      options: [9, 11, 12, 10], correctAnswer: 10,
      hint: "Find the multiple of 29 closest to 287, then divide.",
      explanation: "287 is close to 290, and 290 \u00f7 29 = 10."
    },
    {
      id: "w4_q9", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 122 \u00f7 11 (adjust 122 to a nearby compatible number that divides evenly by 11).",
      diagram: {"type": "estimate", "operands": [122, 11], "operation": "\u00f7", "roundedOperands": [121, 11]},
      options: [11, 12, 10, 13], correctAnswer: 11,
      hint: "Find the multiple of 11 closest to 122, then divide.",
      explanation: "122 is close to 121, and 121 \u00f7 11 = 11."
    },
    {
      id: "w4_q10", worldId: 4, difficulty: "Medium", fact: "compatible_division",
      prompt: "Estimate the quotient: 361 \u00f7 18 (adjust 361 to a nearby compatible number that divides evenly by 18).",
      diagram: {"type": "estimate", "operands": [361, 18], "operation": "\u00f7", "roundedOperands": [360, 18]},
      options: [20, 19, 22, 21], correctAnswer: 20,
      hint: "Find the multiple of 18 closest to 361, then divide.",
      explanation: "361 is close to 360, and 360 \u00f7 18 = 20."
    }
  ],

  // WORLD 5: Reading the Reasonableness Gauge
  5: [
    {
      id: "w5_q1", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 900. Your exact calculated answer came out to 908. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 900, "exact": 908},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 908 to the estimate 900. Is it close, much smaller, or much larger?",
      explanation: "908 is very close to the estimate 900, so it is Reasonable."
    },
    {
      id: "w5_q2", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 900. Your exact calculated answer came out to 1908. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 900, "exact": 1908},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too High",
      hint: "Compare 1908 to the estimate 900. Is it close, much smaller, or much larger?",
      explanation: "1908 is much larger than the estimate 900, so it is Too High."
    },
    {
      id: "w5_q3", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 500. Your exact calculated answer came out to 340. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 500, "exact": 340},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too Low",
      hint: "Compare 340 to the estimate 500. Is it close, much smaller, or much larger?",
      explanation: "340 is much smaller than the estimate 500, so it is Too Low."
    },
    {
      id: "w5_q4", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 1200. Your exact calculated answer came out to 1185. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 1200, "exact": 1185},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 1185 to the estimate 1200. Is it close, much smaller, or much larger?",
      explanation: "1185 is very close to the estimate 1200, so it is Reasonable."
    },
    {
      id: "w5_q5", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 240. Your exact calculated answer came out to 610. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 240, "exact": 610},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too High",
      hint: "Compare 610 to the estimate 240. Is it close, much smaller, or much larger?",
      explanation: "610 is much larger than the estimate 240, so it is Too High."
    },
    {
      id: "w5_q6", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 800. Your exact calculated answer came out to 795. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 800, "exact": 795},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 795 to the estimate 800. Is it close, much smaller, or much larger?",
      explanation: "795 is very close to the estimate 800, so it is Reasonable."
    },
    {
      id: "w5_q7", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 60. Your exact calculated answer came out to 12. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 60, "exact": 12},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too Low",
      hint: "Compare 12 to the estimate 60. Is it close, much smaller, or much larger?",
      explanation: "12 is much smaller than the estimate 60, so it is Too Low."
    },
    {
      id: "w5_q8", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 350. Your exact calculated answer came out to 351. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 350, "exact": 351},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 351 to the estimate 350. Is it close, much smaller, or much larger?",
      explanation: "351 is very close to the estimate 350, so it is Reasonable."
    },
    {
      id: "w5_q9", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 1500. Your exact calculated answer came out to 2450. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 1500, "exact": 2450},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Too High",
      hint: "Compare 2450 to the estimate 1500. Is it close, much smaller, or much larger?",
      explanation: "2450 is much larger than the estimate 1500, so it is Too High."
    },
    {
      id: "w5_q10", worldId: 5, difficulty: "Med-Hard", fact: "reasonableness_gauge",
      prompt: "Your estimate was about 90. Your exact calculated answer came out to 88. Is the exact answer reasonable?",
      diagram: {"type": "gauge", "estimate": 90, "exact": 88},
      options: ["Too Low", "Reasonable", "Too High", "Can't Tell"], correctAnswer: "Reasonable",
      hint: "Compare 88 to the estimate 90. Is it close, much smaller, or much larger?",
      explanation: "88 is very close to the estimate 90, so it is Reasonable."
    }
  ],

  // WORLD 6: Mixing Estimation Strategies
  6: [
    {
      id: "w6_q1", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 480 \u2212 125 + 90 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [480, 125, 90], "operation": "+", "roundedOperands": [480, 120, 90]},
      options: [450, 440, 460, 470], correctAnswer: 450,
      hint: "Round each number to the nearest ten: 480 \u2212 120 + 90.",
      explanation: "480 \u2212 120 + 90 = 450."
    },
    {
      id: "w6_q2", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 650 \u2212 210 \u2212 80 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [650, 210, 80], "operation": "-", "roundedOperands": [650, 210, 80]},
      options: [380, 350, 360, 370], correctAnswer: 360,
      hint: "Round each number to the nearest ten: 650 \u2212 210 \u2212 80.",
      explanation: "650 \u2212 210 \u2212 80 = 360."
    },
    {
      id: "w6_q3", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 325 \u2212 140 + 65 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [325, 140, 65], "operation": "+", "roundedOperands": [320, 140, 60]},
      options: [260, 230, 240, 250], correctAnswer: 240,
      hint: "Round each number to the nearest ten: 320 \u2212 140 + 60.",
      explanation: "320 \u2212 140 + 60 = 240."
    },
    {
      id: "w6_q4", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 712 \u2212 238 \u2212 96 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [712, 238, 96], "operation": "-", "roundedOperands": [710, 240, 100]},
      options: [360, 390, 370, 380], correctAnswer: 370,
      hint: "Round each number to the nearest ten: 710 \u2212 240 \u2212 100.",
      explanation: "710 \u2212 240 \u2212 100 = 370."
    },
    {
      id: "w6_q5", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 295 \u2212 88 + 54 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [295, 88, 54], "operation": "+", "roundedOperands": [300, 90, 50]},
      options: [260, 250, 280, 270], correctAnswer: 260,
      hint: "Round each number to the nearest ten: 300 \u2212 90 + 50.",
      explanation: "300 \u2212 90 + 50 = 260."
    },
    {
      id: "w6_q6", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 540 \u2212 175 \u2212 60 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [540, 175, 60], "operation": "-", "roundedOperands": [540, 180, 60]},
      options: [290, 310, 320, 300], correctAnswer: 300,
      hint: "Round each number to the nearest ten: 540 \u2212 180 \u2212 60.",
      explanation: "540 \u2212 180 \u2212 60 = 300."
    },
    {
      id: "w6_q7", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 388 \u2212 124 + 77 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [388, 124, 77], "operation": "+", "roundedOperands": [390, 120, 80]},
      options: [350, 360, 370, 340], correctAnswer: 350,
      hint: "Round each number to the nearest ten: 390 \u2212 120 + 80.",
      explanation: "390 \u2212 120 + 80 = 350."
    },
    {
      id: "w6_q8", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 615 \u2212 203 \u2212 88 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [615, 203, 88], "operation": "-", "roundedOperands": [620, 200, 90]},
      options: [350, 330, 320, 340], correctAnswer: 330,
      hint: "Round each number to the nearest ten: 620 \u2212 200 \u2212 90.",
      explanation: "620 \u2212 200 \u2212 90 = 330."
    },
    {
      id: "w6_q9", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 470 \u2212 132 + 95 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [470, 132, 95], "operation": "+", "roundedOperands": [470, 130, 100]},
      options: [440, 450, 430, 460], correctAnswer: 440,
      hint: "Round each number to the nearest ten: 470 \u2212 130 + 100.",
      explanation: "470 \u2212 130 + 100 = 440."
    },
    {
      id: "w6_q10", worldId: 6, difficulty: "Medium", fact: "mixed_estimate",
      prompt: "Estimate: 560 \u2212 190 \u2212 73 (round every number to the nearest ten first, then combine in order).",
      diagram: {"type": "estimate", "operands": [560, 190, 73], "operation": "-", "roundedOperands": [560, 190, 70]},
      options: [300, 290, 310, 320], correctAnswer: 300,
      hint: "Round each number to the nearest ten: 560 \u2212 190 \u2212 70.",
      explanation: "560 \u2212 190 \u2212 70 = 300."
    }
  ],

  // WORLD 7: Percent & Decimal Estimation Twins
  7: [
    {
      id: "w7_q1", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $47.60. Estimate a 20% tip by first rounding the bill to about $50.",
      diagram: {"type": "percent", "base": 47.6, "percent": 20, "roundedBase": 50},
      options: [20, 5, 15, 10], correctAnswer: 10,
      hint: "Round $47.60 to about $50, then find 20% of $50.",
      explanation: "$47.60 rounds to $50. 20% of $50 = $10."
    },
    {
      id: "w7_q2", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $82.30. Estimate a 15% tip by first rounding the bill to about $80.",
      diagram: {"type": "percent", "base": 82.3, "percent": 15, "roundedBase": 80},
      options: [17, 7, 22, 12], correctAnswer: 12,
      hint: "Round $82.30 to about $80, then find 15% of $80.",
      explanation: "$82.30 rounds to $80. 15% of $80 = $12."
    },
    {
      id: "w7_q3", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $118.90. Estimate a 10% tip by first rounding the bill to about $120.",
      diagram: {"type": "percent", "base": 118.9, "percent": 10, "roundedBase": 120},
      options: [7, 12, 22, 17], correctAnswer: 12,
      hint: "Round $118.90 to about $120, then find 10% of $120.",
      explanation: "$118.90 rounds to $120. 10% of $120 = $12."
    },
    {
      id: "w7_q4", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $63.75. Estimate a 25% tip by first rounding the bill to about $60.",
      diagram: {"type": "percent", "base": 63.75, "percent": 25, "roundedBase": 60},
      options: [10, 25, 20, 15], correctAnswer: 15,
      hint: "Round $63.75 to about $60, then find 25% of $60.",
      explanation: "$63.75 rounds to $60. 25% of $60 = $15."
    },
    {
      id: "w7_q5", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $96.40. Estimate a 20% tip by first rounding the bill to about $100.",
      diagram: {"type": "percent", "base": 96.4, "percent": 20, "roundedBase": 100},
      options: [25, 15, 30, 20], correctAnswer: 20,
      hint: "Round $96.40 to about $100, then find 20% of $100.",
      explanation: "$96.40 rounds to $100. 20% of $100 = $20."
    },
    {
      id: "w7_q6", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $34.20. Estimate a 15% tip by first rounding the bill to about $30.",
      diagram: {"type": "percent", "base": 34.2, "percent": 15, "roundedBase": 30},
      options: [1, 14, 9, 4], correctAnswer: 4,
      hint: "Round $34.20 to about $30, then find 15% of $30.",
      explanation: "$34.20 rounds to $30. 15% of $30 = $4."
    },
    {
      id: "w7_q7", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $149.50. Estimate a 10% tip by first rounding the bill to about $150.",
      diagram: {"type": "percent", "base": 149.5, "percent": 10, "roundedBase": 150},
      options: [10, 20, 25, 15], correctAnswer: 15,
      hint: "Round $149.50 to about $150, then find 10% of $150.",
      explanation: "$149.50 rounds to $150. 10% of $150 = $15."
    },
    {
      id: "w7_q8", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $72.85. Estimate a 20% tip by first rounding the bill to about $70.",
      diagram: {"type": "percent", "base": 72.85, "percent": 20, "roundedBase": 70},
      options: [14, 24, 9, 19], correctAnswer: 14,
      hint: "Round $72.85 to about $70, then find 20% of $70.",
      explanation: "$72.85 rounds to $70. 20% of $70 = $14."
    },
    {
      id: "w7_q9", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $58.10. Estimate a 25% tip by first rounding the bill to about $60.",
      diagram: {"type": "percent", "base": 58.1, "percent": 25, "roundedBase": 60},
      options: [15, 20, 25, 10], correctAnswer: 15,
      hint: "Round $58.10 to about $60, then find 25% of $60.",
      explanation: "$58.10 rounds to $60. 25% of $60 = $15."
    },
    {
      id: "w7_q10", worldId: 7, difficulty: "Med-Hard", fact: "percent_estimate",
      prompt: "A bill comes to $105.60. Estimate a 15% tip by first rounding the bill to about $100.",
      diagram: {"type": "percent", "base": 105.6, "percent": 15, "roundedBase": 100},
      options: [20, 10, 15, 25], correctAnswer: 15,
      hint: "Round $105.60 to about $100, then find 15% of $100.",
      explanation: "$105.60 rounds to $100. 15% of $100 = $15."
    }
  ],

  // WORLD 8: Multi-Step Estimation Challenge
  8: [
    {
      id: "w8_q1", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (198 \u00d7 4) + 305 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [198, 4, 305], "operation": "\u00d7+", "roundedOperands": [200, 4, 300]},
      options: [1100, 1050, 1150, 1200], correctAnswer: 1100,
      hint: "First estimate 200 \u00d7 4, then add 300.",
      explanation: "(200 \u00d7 4) + 300 = 1100."
    },
    {
      id: "w8_q2", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (52 \u00d7 19) + 410 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [52, 19, 410], "operation": "\u00d7+", "roundedOperands": [50, 19, 410]},
      options: [1310, 1360, 1410, 1460], correctAnswer: 1360,
      hint: "First estimate 50 \u00d7 19, then add 410.",
      explanation: "(50 \u00d7 19) + 410 = 1360."
    },
    {
      id: "w8_q3", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (287 \u00d7 3) \u2212 150 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [287, 3, 150], "operation": "\u00d7-", "roundedOperands": [290, 3, 150]},
      options: [670, 820, 720, 770], correctAnswer: 720,
      hint: "First estimate 290 \u00d7 3, then subtract 150.",
      explanation: "(290 \u00d7 3) \u2212 150 = 720."
    },
    {
      id: "w8_q4", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (61 \u00d7 8) + 220 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [61, 8, 220], "operation": "\u00d7+", "roundedOperands": [60, 8, 220]},
      options: [800, 700, 750, 650], correctAnswer: 700,
      hint: "First estimate 60 \u00d7 8, then add 220.",
      explanation: "(60 \u00d7 8) + 220 = 700."
    },
    {
      id: "w8_q5", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (145 \u00d7 6) \u2212 90 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [145, 6, 90], "operation": "\u00d7-", "roundedOperands": [140, 6, 90]},
      options: [700, 800, 850, 750], correctAnswer: 750,
      hint: "First estimate 140 \u00d7 6, then subtract 90.",
      explanation: "(140 \u00d7 6) \u2212 90 = 750."
    },
    {
      id: "w8_q6", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (33 \u00d7 29) + 275 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [33, 29, 275], "operation": "\u00d7+", "roundedOperands": [30, 29, 280]},
      options: [1250, 1150, 1100, 1200], correctAnswer: 1150,
      hint: "First estimate 30 \u00d7 29, then add 280.",
      explanation: "(30 \u00d7 29) + 280 = 1150."
    },
    {
      id: "w8_q7", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (78 \u00d7 12) \u2212 340 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [78, 12, 340], "operation": "\u00d7-", "roundedOperands": [80, 12, 340]},
      options: [670, 620, 720, 570], correctAnswer: 620,
      hint: "First estimate 80 \u00d7 12, then subtract 340.",
      explanation: "(80 \u00d7 12) \u2212 340 = 620."
    },
    {
      id: "w8_q8", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (24 \u00d7 47) + 190 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [24, 47, 190], "operation": "\u00d7+", "roundedOperands": [20, 47, 190]},
      options: [1130, 1180, 1230, 1080], correctAnswer: 1130,
      hint: "First estimate 20 \u00d7 47, then add 190.",
      explanation: "(20 \u00d7 47) + 190 = 1130."
    },
    {
      id: "w8_q9", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (112 \u00d7 5) \u2212 260 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [112, 5, 260], "operation": "\u00d7-", "roundedOperands": [110, 5, 260]},
      options: [240, 290, 390, 340], correctAnswer: 290,
      hint: "First estimate 110 \u00d7 5, then subtract 260.",
      explanation: "(110 \u00d7 5) \u2212 260 = 290."
    },
    {
      id: "w8_q10", worldId: 8, difficulty: "Hard", fact: "multistep_estimate",
      prompt: "Estimate: (39 \u00d7 21) + 180 \u2014 round the larger number(s) to the nearest ten before combining.",
      diagram: {"type": "estimate", "operands": [39, 21, 180], "operation": "\u00d7+", "roundedOperands": [40, 21, 180]},
      options: [1070, 1020, 1120, 970], correctAnswer: 1020,
      hint: "First estimate 40 \u00d7 21, then add 180.",
      explanation: "(40 \u00d7 21) + 180 = 1020."
    }
  ],

  // WORLD 9: Estimation Word Problems
  9: [
    {
      id: "w9_q1", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A road trip covers two legs of 287 km and 164 km. Estimate the total distance (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [287, 164], "operation": "+", "roundedOperands": [290, 160]},
      options: [440, 470, 450, 460], correctAnswer: 450,
      hint: "Round 287 and 164 to the nearest ten, then add the friendly numbers.",
      explanation: "287 rounds to 290, 164 rounds to 160. 290 + 160 = 450."
    },
    {
      id: "w9_q2", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A fundraiser sold 342 tickets on Friday and 219 tickets on Saturday. Estimate the total tickets sold (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [342, 219], "operation": "+", "roundedOperands": [340, 220]},
      options: [550, 580, 560, 570], correctAnswer: 560,
      hint: "Round 342 and 219 to the nearest ten, then add the friendly numbers.",
      explanation: "342 rounds to 340, 219 rounds to 220. 340 + 220 = 560."
    },
    {
      id: "w9_q3", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A recipe needs 158 g of flour and 96 g of sugar. Estimate the total grams of dry ingredients (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [158, 96], "operation": "+", "roundedOperands": [160, 100]},
      options: [270, 260, 280, 250], correctAnswer: 260,
      hint: "Round 158 and 96 to the nearest ten, then add the friendly numbers.",
      explanation: "158 rounds to 160, 96 rounds to 100. 160 + 100 = 260."
    },
    {
      id: "w9_q4", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A basketball team scored 47 points in the first half and 38 points in the second half. Estimate the total points scored (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [47, 38], "operation": "+", "roundedOperands": [50, 40]},
      options: [110, 80, 100, 90], correctAnswer: 90,
      hint: "Round 47 and 38 to the nearest ten, then add the friendly numbers.",
      explanation: "47 rounds to 50, 38 rounds to 40. 50 + 40 = 90."
    },
    {
      id: "w9_q5", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A warehouse shipped 263 boxes on Monday and 178 boxes on Tuesday. Estimate the total boxes shipped (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [263, 178], "operation": "+", "roundedOperands": [260, 180]},
      options: [460, 450, 440, 430], correctAnswer: 440,
      hint: "Round 263 and 178 to the nearest ten, then add the friendly numbers.",
      explanation: "263 rounds to 260, 178 rounds to 180. 260 + 180 = 440."
    },
    {
      id: "w9_q6", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A charity walk raised $412 in the morning and $295 in the afternoon. Estimate the total money raised (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [412, 295], "operation": "+", "roundedOperands": [410, 300]},
      options: [710, 720, 700, 730], correctAnswer: 710,
      hint: "Round 412 and 295 to the nearest ten, then add the friendly numbers.",
      explanation: "412 rounds to 410, 295 rounds to 300. 410 + 300 = 710."
    },
    {
      id: "w9_q7", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A farmer picked 84 kg of apples and 57 kg of pears. Estimate the total kilograms picked (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [84, 57], "operation": "+", "roundedOperands": [80, 60]},
      options: [150, 160, 140, 130], correctAnswer: 140,
      hint: "Round 84 and 57 to the nearest ten, then add the friendly numbers.",
      explanation: "84 rounds to 80, 57 rounds to 60. 80 + 60 = 140."
    },
    {
      id: "w9_q8", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A theatre sold 326 adult tickets and 144 child tickets. Estimate the total tickets sold (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [326, 144], "operation": "+", "roundedOperands": [330, 140]},
      options: [460, 480, 490, 470], correctAnswer: 470,
      hint: "Round 326 and 144 to the nearest ten, then add the friendly numbers.",
      explanation: "326 rounds to 330, 144 rounds to 140. 330 + 140 = 470."
    },
    {
      id: "w9_q9", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A cyclist rode 590 m uphill and 235 m downhill in one loop. Estimate the total distance of the loop (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [590, 235], "operation": "+", "roundedOperands": [590, 240]},
      options: [820, 830, 850, 840], correctAnswer: 830,
      hint: "Round 590 and 235 to the nearest ten, then add the friendly numbers.",
      explanation: "590 rounds to 590, 235 rounds to 240. 590 + 240 = 830."
    },
    {
      id: "w9_q10", worldId: 9, difficulty: "Hard", fact: "word_problem_estimate",
      prompt: "A library received 176 donated books and 238 purchased books. Estimate the total new books (round each amount to the nearest ten first).",
      diagram: {"type": "estimate", "operands": [176, 238], "operation": "+", "roundedOperands": [180, 240]},
      options: [430, 420, 410, 440], correctAnswer: 420,
      hint: "Round 176 and 238 to the nearest ten, then add the friendly numbers.",
      explanation: "176 rounds to 180, 238 rounds to 240. 180 + 240 = 420."
    }
  ],

  // WORLD 10: Verify Like a Pro!
  10: [
    {
      id: "w10_q1", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $400 total. Three expense categories cost $85, $120, $65 (exact). Estimate the remaining 4th category's cost so the total matches the $400 estimate.",
      diagram: {"type": "estimate", "operands": [85, 120, 65], "operation": "+", "roundedOperands": [80, 120, 60], "target": 400},
      options: [140, 150, 130, 160], correctAnswer: 140,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $400.",
      explanation: "Rounded costs: $80, $120, $60. Sum = $260. $400 \u2212 $260 = $140."
    },
    {
      id: "w10_q2", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $600 total. Three expense categories cost $145, $210, $95 (exact). Estimate the remaining 4th category's cost so the total matches the $600 estimate.",
      diagram: {"type": "estimate", "operands": [145, 210, 95], "operation": "+", "roundedOperands": [140, 210, 100], "target": 600},
      options: [160, 170, 140, 150], correctAnswer: 150,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $600.",
      explanation: "Rounded costs: $140, $210, $100. Sum = $450. $600 \u2212 $450 = $150."
    },
    {
      id: "w10_q3", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $350 total. Three expense categories cost $70, $110, $60 (exact). Estimate the remaining 4th category's cost so the total matches the $350 estimate.",
      diagram: {"type": "estimate", "operands": [70, 110, 60], "operation": "+", "roundedOperands": [70, 110, 60], "target": 350},
      options: [120, 110, 100, 130], correctAnswer: 110,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $350.",
      explanation: "Rounded costs: $70, $110, $60. Sum = $240. $350 \u2212 $240 = $110."
    },
    {
      id: "w10_q4", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $500 total. Three expense categories cost $130, $160, $80 (exact). Estimate the remaining 4th category's cost so the total matches the $500 estimate.",
      diagram: {"type": "estimate", "operands": [130, 160, 80], "operation": "+", "roundedOperands": [130, 160, 80], "target": 500},
      options: [120, 140, 130, 150], correctAnswer: 130,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $500.",
      explanation: "Rounded costs: $130, $160, $80. Sum = $370. $500 \u2212 $370 = $130."
    },
    {
      id: "w10_q5", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $750 total. Three expense categories cost $220, $180, $140 (exact). Estimate the remaining 4th category's cost so the total matches the $750 estimate.",
      diagram: {"type": "estimate", "operands": [220, 180, 140], "operation": "+", "roundedOperands": [220, 180, 140], "target": 750},
      options: [230, 220, 210, 200], correctAnswer: 210,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $750.",
      explanation: "Rounded costs: $220, $180, $140. Sum = $540. $750 \u2212 $540 = $210."
    },
    {
      id: "w10_q6", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $450 total. Three expense categories cost $95, $140, $85 (exact). Estimate the remaining 4th category's cost so the total matches the $450 estimate.",
      diagram: {"type": "estimate", "operands": [95, 140, 85], "operation": "+", "roundedOperands": [100, 140, 80], "target": 450},
      options: [120, 130, 140, 150], correctAnswer: 130,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $450.",
      explanation: "Rounded costs: $100, $140, $80. Sum = $320. $450 \u2212 $320 = $130."
    },
    {
      id: "w10_q7", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $300 total. Three expense categories cost $55, $90, $65 (exact). Estimate the remaining 4th category's cost so the total matches the $300 estimate.",
      diagram: {"type": "estimate", "operands": [55, 90, 65], "operation": "+", "roundedOperands": [60, 90, 60], "target": 300},
      options: [110, 80, 90, 100], correctAnswer: 90,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $300.",
      explanation: "Rounded costs: $60, $90, $60. Sum = $210. $300 \u2212 $210 = $90."
    },
    {
      id: "w10_q8", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $650 total. Three expense categories cost $160, $175, $120 (exact). Estimate the remaining 4th category's cost so the total matches the $650 estimate.",
      diagram: {"type": "estimate", "operands": [160, 175, 120], "operation": "+", "roundedOperands": [160, 180, 120], "target": 650},
      options: [180, 200, 210, 190], correctAnswer: 190,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $650.",
      explanation: "Rounded costs: $160, $180, $120. Sum = $460. $650 \u2212 $460 = $190."
    },
    {
      id: "w10_q9", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $550 total. Three expense categories cost $110, $150, $140 (exact). Estimate the remaining 4th category's cost so the total matches the $550 estimate.",
      diagram: {"type": "estimate", "operands": [110, 150, 140], "operation": "+", "roundedOperands": [110, 150, 140], "target": 550},
      options: [150, 170, 140, 160], correctAnswer: 150,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $550.",
      explanation: "Rounded costs: $110, $150, $140. Sum = $400. $550 \u2212 $400 = $150."
    },
    {
      id: "w10_q10", worldId: 10, difficulty: "Hard", fact: "verify_multi_fact",
      prompt: "A party budget was estimated at $700 total. Three expense categories cost $195, $165, $150 (exact). Estimate the remaining 4th category's cost so the total matches the $700 estimate.",
      diagram: {"type": "estimate", "operands": [195, 165, 150], "operation": "+", "roundedOperands": [200, 160, 150], "target": 700},
      options: [200, 210, 190, 180], correctAnswer: 190,
      hint: "Round each known cost to the nearest ten, add them, then subtract from $700.",
      explanation: "Rounded costs: $200, $160, $150. Sum = $510. $700 \u2212 $510 = $190."
    }
  ]

};

export function buildWorldSession(worldId, sessionSize = 10) {
  const worldQuestions = staticQuestionBank[worldId] || staticQuestionBank[1];
  return [...worldQuestions].slice(0, sessionSize);
}

export function generateQuestionForWorld(worldId) {
  const worldQuestions = staticQuestionBank[worldId] || staticQuestionBank[1];
  return worldQuestions[0];
}

export default staticQuestionBank;
