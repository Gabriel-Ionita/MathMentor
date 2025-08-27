export const TOPICS_BY_GRADE = {
  // Early years aligned with Concepts screen levels
  'class1': [
    { id: 'class1-numbers', name: 'Numbers (0–100, addition/subtraction, properties)' },
    { id: 'class1-geometry', name: 'Geometry (2D figures, 3D bodies)' },
    { id: 'class1-measurements', name: 'Measurements (cm, liter, time, money)' },
    { id: 'class1-data', name: 'Data (collect, read, record)' },
  ],
  'class2': [
    { id: 'class2-numbers', name: 'Numbers (0–1000, × ÷, fractions)' },
    { id: 'class2-geometry', name: 'Geometry (symmetry, nets)' },
    { id: 'class2-measurements', name: 'Measurements (m, cm, mm; l, ml; kg, g; time; money)' },
    { id: 'class2-data', name: 'Data (tables, bar graphs)' },
  ],
  // New grade bands for Get Started flow
  'g1-2': [
    { id: 'add-sub', name: 'Addition & Subtraction' },
    { id: 'basic-geom', name: 'Basic Shapes' },
    { id: 'measurements', name: 'Measurements (length, time, money)' },
    { id: 'data', name: 'Data (collect & record)' },
  ],
  'g3-4': [
    { id: 'multi-div', name: 'Multiplication & Division' },
    { id: 'fractions', name: 'Fractions (halves, quarters, equivalence)' },
    { id: 'geometry', name: 'Geometry (lines, symmetry, shapes)' },
    { id: 'measurements', name: 'Measurements (cm, m, liter)' },
    { id: 'data', name: 'Data (tables & bar charts)' },
  ],
  'g5-6': [
    { id: 'fractions', name: 'Fractions & Decimals' },
    { id: 'ratios', name: 'Ratios & Proportions' },
    { id: 'geometry', name: 'Geometry (area/volume basics)' },
    { id: 'data', name: 'Data (charts & interpretation)' },
  ],
  'g1-3': [
    { id: 'add-sub', name: 'Addition & Subtraction' },
    { id: 'basic-geom', name: 'Basic Shapes' },
  ],
  'g4-6': [
    { id: 'multi-div', name: 'Multiplication & Division' },
    { id: 'fractions', name: 'Fractions & Decimals' },
  ],
  'g7-8': [
    { id: 'pre-algebra', name: 'Pre-Algebra' },
    { id: 'ratios', name: 'Ratios & Proportions' },
  ],
  'g9-12': [
    { id: 'algebra', name: 'Algebra I/II' },
    { id: 'geometry', name: 'Geometry' },
  ],
  'g9-10': [
    { id: 'algebra', name: 'Algebra I' },
    { id: 'geometry', name: 'Geometry' },
  ],
  'g11-12': [
    { id: 'algebra', name: 'Algebra II' },
    { id: 'geometry', name: 'Geometry' },
  ],
};

// Minimal sample problems with guided steps (no direct answers)
export const SAMPLE_PROBLEMS = {
  'add-sub': [
    {
      id: 'p1',
      prompt: 'What is 8 + 5?',
      concept: 'Making ten: a + b = (a + x) + (b - x), choose x so a + x = 10',
      steps: [
        'Start by making a ten: 8 + 2 = 10',
        'How much is left from 5 after using 2? (It\'s 3)',
        'Now add 10 + 3',
      ],
      finalCheck: 'Count all together using your fingers or number line.',
      answer: 13,
    },
  ],
  'multi-div': [
    {
      id: 'p1',
      prompt: 'What is 3 × 4?',
      concept: 'Multiplication is repeated addition: a × b = a + a + ... (b times)',
      steps: [
        'Think of 3 groups of 4 objects.',
        'Skip count by 4s: 4, 8, ...',
        'What comes next after 8?',
      ],
      finalCheck: 'Draw 3 groups of 4 dots and count.',
      answer: 12,
    },
  ],
  'fractions': [
    {
      id: 'p1',
      prompt: 'Which is larger: 1/2 or 2/3?',
      concept: 'Compare fractions with common denominators or use number line between 0 and 1.',
      steps: [
        'Imagine a pizza cut into equal parts.',
        'Half the pizza vs two of three slices— which is bigger?',
        'Compare using number line between 0 and 1.',
      ],
      finalCheck: 'Explain why one fraction is closer to 1.',
      // open-ended: no numeric answer enforced
    },
  ],
  'pre-algebra': [
    {
      id: 'p1',
      prompt: 'Solve for x: x + 5 = 12',
      concept: 'Inverse operations: to undo +5, subtract 5 from both sides.',
      steps: [
        'What operation is done to x? (+5)',
        'Do the opposite on both sides.',
        'Compute 12 - 5.',
      ],
      finalCheck: 'Substitute your x back into the equation to check.',
      answer: 7,
    },
  ],
  'ratios': [
    {
      id: 'p1',
      prompt: 'A recipe uses 2 cups of flour for 3 cups of sugar. How much flour for 6 cups of sugar?',
      concept: 'Equivalent ratios: multiply both parts by the same factor.',
      steps: [
        'Write the ratio flour:sugar = 2:3',
        'What factor turns 3 into 6?',
        'Multiply both parts of the ratio by that factor.',
      ],
      finalCheck: 'State the new amount of flour and check proportions.',
      answer: 4,
    },
  ],
  'algebra': [
    {
      id: 'p1',
      prompt: 'Solve: 2x - 3 = 11',
      concept: 'Two-step equations: undo subtraction, then undo multiplication.',
      steps: [
        'Add 3 to both sides.',
        'Now divide both sides by 2.',
        'What is the result for x?',
      ],
      finalCheck: 'Plug your value into 2x - 3 to verify 11.',
      answer: 7,
    },
  ],
  'geometry': [
    {
      id: 'p1',
      prompt: 'Find the area of a rectangle with length 7 and width 5.',
      concept: 'Area of rectangle: A = length × width',
      steps: [
        'Recall the area formula for rectangles.',
        'Multiply length by width.',
        'Compute the product.',
      ],
      finalCheck: 'Include square units in your answer.',
      answer: 35,
    },
  ],
};
