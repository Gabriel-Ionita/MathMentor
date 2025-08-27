// Problem generators for curriculum concepts. Each returns a problem
// { prompt, concept, steps, finalCheck, answer? }

// Properties of addition: Commutativity (Class I)
function genAddCommutativity() {
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  return {
    prompt: `Compute ${a} + ${b} and ${b} + ${a}. What do you notice?`,
    concept: 'Commutativity of addition: a + b = b + a (order does not change the sum)',
    steps: [
      `Find ${a} + ${b}.`,
      `Now find ${b} + ${a}.`,
      'Compare the two results. Are they the same?',
    ],
    finalCheck: 'Explain in your own words why the order does not matter for addition.',
    // open-ended explanation required
  };
}

function randInt(min, max) { // inclusive
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helpers for addition within 0-10 (Prep/Class I)
function genAddWithin10() {
  const a = randInt(0, 10);
  const b = randInt(0, 10 - a); // keep within 10 sometimes
  const prompt = `What is ${a} + ${b}?`;
  return {
    prompt,
    concept: 'Making 10 and counting on: a + b = (a + x) + (b - x) to reach a ten, or count on b from a',
    steps: [
      `Start from ${a} and count up ${b} more.`,
      'If close to 10, make a ten first, then add the rest.',
      'Say the numbers out loud or use your fingers/number line.',
    ],
    finalCheck: 'Count again or use objects to verify.',
    answer: a + b,
  };
}

// Subtraction within 0-10
function genSubWithin10() {
  const a = randInt(0, 10);
  const b = randInt(0, a);
  const prompt = `What is ${a} − ${b}?`;
  return {
    prompt,
    concept: 'Counting back: a − b means take away b from a by counting backwards',
    steps: [
      `Start at ${a} and count back ${b} steps.`,
      'Use a number line or fingers to help.',
      'Stop when you counted back all the steps.',
    ],
    finalCheck: 'Add your result and b to see if you get back to a.',
    answer: a - b,
  };
}

// Addition within 0-31, may cross tens
function genAddWithin31() {
  const a = randInt(0, 31);
  const b = randInt(0, 31 - a);
  const prompt = `Compute ${a} + ${b}`;
  return {
    prompt,
    concept: 'Place-value strategy: make tens. If crossing tens, split b so a + x makes a multiple of 10',
    steps: [
      'Find how far a is from the next 10.',
      'Split the second addend to reach the ten, then add the remainder.',
      'Check with counting on or base-10 blocks.',
    ],
    finalCheck: 'Reverse using subtraction to verify.',
    answer: a + b,
  };
}

// Multiplication within 0-100 (Class II)
function genMultWithin100() {
  const a = randInt(2, 10);
  const b = randInt(2, 10);
  const prompt = `What is ${a} × ${b}?`;
  return {
    prompt,
    concept: 'Multiplication as equal groups or arrays: a × b = sum of a, b times',
    steps: [
      `Think of ${a} groups of ${b}.`,
      'Skip count by the larger factor.',
      'Draw an array to visualize rows and columns.',
    ],
    finalCheck: 'Swap factors (commutative) and check same result.',
    answer: a * b,
  };
}

// Division with remainder 0 within 0-100 (Class II)
function genDivisionWithin100() {
  const b = randInt(2, 10);
  const a = b * randInt(2, 10);
  const prompt = `Compute ${a} ÷ ${b}`;
  return {
    prompt,
    concept: 'Division as fair sharing or grouping: a ÷ b = how many in each group (no remainder here)',
    steps: [
      `Draw ${b} groups and share ${a} items equally.`,
      'Count how many items end up in each group.',
      'Relate to multiplication: result × b = a.',
    ],
    finalCheck: 'Multiply your result by b to get back a.',
    answer: a / b,
  };
}

// Fractions simple (1/2, 1/4, equivalence 1/2 = 2/4)
function genFractionsSimple() {
  const choice = Math.random();
  if (choice < 0.5) {
    return {
      prompt: 'Shade half (1/2) of a rectangle divided into 8 equal parts. How many parts are shaded?',
      concept: 'Unit fractions: 1/2 means one out of two equal parts; equivalent fractions keep the same share',
      steps: [
        'Count total equal parts.',
        'Half means divide the parts into 2 equal groups.',
        'Shade one of those groups.',
      ],
      finalCheck: 'Relate to 2/4 when there are 4 equal parts.',
      answer: 4,
    };
  }
  return {
    prompt: 'Which is equivalent to 1/2: 2/4 or 3/4?',
    concept: 'Equivalent fractions: multiply numerator and denominator by the same number',
    steps: [
      'Multiply 1/2 by 2/2.',
      'Compare the result with the options.',
      'Use a picture (area model) to confirm.',
    ],
    finalCheck: 'Explain why the shaded area is the same.',
    answer: '2/4',
  };
}

// Class II Numbers specific generators
function genEvenOddWithin1000() {
  const n = randInt(0, 1000);
  return {
    prompt: `Is ${n} even or odd?`,
    concept: 'Even numbers end with 0,2,4,6,8; odd numbers end with 1,3,5,7,9',
    steps: [
      'Look at the last digit of the number.',
      'Decide if it is in {0,2,4,6,8} or {1,3,5,7,9}.',
      'State even/odd accordingly.',
    ],
    finalCheck: 'Add 1 to an even number to get odd; subtract 1 from odd to get even.',
    answer: (n % 2 === 0) ? 'even' : 'odd',
  };
}

function genAddSubWithin1000NoCarry() {
  // ensure unit digits do not cross ten for addition, and minuend >= subtrahend for subtraction
  const isAdd = Math.random() < 0.5;
  if (isAdd) {
    const a = randInt(0, 999);
    const maxBUnit = 9 - (a % 10);
    const b = a % 10 <= 9 ? (a % 10 === 9 ? randInt(0, 0) : randInt(0, Math.min(9 - (a % 10), 9))) + 10 * randInt(0, 9) : 0;
    // Safer: construct digits to ensure no carry
    const aH = randInt(0, 9), aT = randInt(0, 9), aU = randInt(0, 9);
    const bH = randInt(0, 9), bT = randInt(0, 9), bU = randInt(0, 9 - aU);
    const A = aH * 100 + aT * 10 + aU;
    const B = bH * 100 + bT * 10 + bU;
    return {
      prompt: `Compute ${A} + ${B}`,
      concept: 'Addition without carrying: add units, tens, hundreds separately when each sum is < 10',
      steps: [
        'Add the units digits; no carrying needed.',
        'Add tens digits; no carrying needed.',
        'Add hundreds digits; combine to get the total.',
      ],
      finalCheck: 'Reverse using subtraction to confirm the result.',
      answer: A + B,
    };
  } else {
    // subtraction without borrowing: ensure each digit of minuend >= subtrahend
    const aH = randInt(0, 9), aT = randInt(0, 9), aU = randInt(0, 9);
    const bH = randInt(0, aH), bT = randInt(0, aT), bU = randInt(0, aU);
    const A = aH * 100 + aT * 10 + aU;
    const B = bH * 100 + bT * 10 + bU;
    return {
      prompt: `Compute ${A} − ${B}`,
      concept: 'Subtraction without borrowing: subtract units, tens, hundreds when each top digit ≥ bottom digit',
      steps: [
        'Subtract the units digits; no borrowing needed.',
        'Subtract tens digits; no borrowing needed.',
        'Subtract hundreds digits; write the result.',
      ],
      finalCheck: 'Add the difference and the subtrahend to get back the minuend.',
      answer: A - B,
    };
  }
}

function genMultProperties() {
  const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 9);
  const which = Math.random();
  if (which < 0.33) {
    return {
      prompt: `Compute ${a} × ${b} and ${b} × ${a}. What do you notice?`,
      concept: 'Commutativity of multiplication: a × b = b × a',
      steps: ['Multiply both ways', 'Compare results', 'Explain why order does not change groups'],
      finalCheck: 'Draw arrays for both orders to see same total.',
    };
  } else if (which < 0.66) {
    return {
      prompt: `Compute (${a} × ${b}) × ${c} and ${a} × (${b} × ${c}). Are they equal?`,
      concept: 'Associativity: (a × b) × c = a × (b × c)',
      steps: ['Multiply the first pair, then multiply by the third', 'Multiply the last two, then by the first', 'Compare both'],
      finalCheck: 'Use factors regrouping to justify equality.',
    };
  }
  return {
    prompt: `Compute ${a} × ${b}. What happens if you multiply by 1?`,
    concept: 'Neutral element: a × 1 = a',
    steps: ['Find a × b', 'Find a × 1', 'Explain why multiplying by 1 keeps the number'],
    finalCheck: 'Relate to repeated addition of 1 group.',
  };
}

function genProofMultDivision() {
  const a = randInt(2, 10), b = randInt(2, 10);
  const prod = a * b;
  const which = Math.random() < 0.5 ? 'mult' : 'div';
  if (which === 'mult') {
    return {
      prompt: `Prove your result for ${a} × ${b} using an inverse operation.`,
      concept: 'Proof by inverse: if x = a × b, then x ÷ a = b and x ÷ b = a',
      steps: ['Compute a × b', 'Divide the result by a', 'Divide the result by b'],
      finalCheck: 'Explain why both divisions confirm the product.',
      answer: prod,
    };
  }
  // Division proof
  const q = randInt(2, 10);
  const divisor = b;
  const dividend = divisor * q;
  return {
    prompt: `Prove that ${dividend} ÷ ${divisor} = ${q} using multiplication.`,
    concept: 'Proof by inverse: if a ÷ b = q, then q × b = a',
    steps: ['Compute q × divisor', 'Check it equals the dividend', 'Explain the inverse relation'],
    finalCheck: 'State the relation between ÷ and × in your own words.',
    answer: q,
  };
}

function genFractionsQuarter() {
  return {
    prompt: 'Shade a quarter (1/4) of a rectangle split into 8 equal parts. How many parts is that?',
    concept: 'Unit fractions: 1/4 means one of four equal parts',
    steps: ['Count total equal parts', 'Group parts into 4 equal groups', 'Take one group as a quarter'],
    finalCheck: 'Relate 1/4 of 8 to 2 parts shaded.',
    answer: 2,
  };
}

function genEquivalentHalfTwoFour() {
  return {
    prompt: 'Show that 1/2 is equivalent to 2/4. Which picture pairs are equal?',
    concept: 'Equivalent fractions: multiply numerator and denominator by the same number',
    steps: ['Take 1/2', 'Multiply by 2/2 to get 2/4', 'Use an area model to compare'],
    finalCheck: 'Explain why the shaded area is the same.',
    answer: '2/4',
  };
}

function genMultiOpSolve() {
  const a = randInt(2, 10), b = randInt(2, 10), c = randInt(1, 9);
  const prompt = `Compute ${a} × ${b} + ${c}`;
  return {
    prompt,
    concept: 'Order of operations: multiply before add; or use grouping',
    steps: ['Find the product first', 'Then add the remaining number', 'Check with an alternative representation'],
    finalCheck: 'Reverse with subtraction then division to verify.',
    answer: a * b + c,
  };
}

export function generateProblemForConcept(levelId, domainId, conceptIndex) {
  // Map a subset of concepts to generators as a first implementation
  if (domainId === 'numbers') {
    if (levelId === 'prep') {
      if (conceptIndex === 1) return genAddWithin10(); // Addition/subtraction 0-10
      if (conceptIndex === 2) return genAddWithin31(); // Addition within 0-31
      return genAddWithin10();
    }
    if (levelId === 'class1') {
      if (conceptIndex === 1) return genAddWithin10();
      if (conceptIndex === 2) return genAddCommutativity(); // Properties of addition
      if (conceptIndex === 3) return genAddWithin31();
      return genAddWithin10();
    }
    if (levelId === 'class2') {
      // Align indices with concepts.js class2.numbers order
      if (conceptIndex === 0) return genEvenOddWithin1000();
      if (conceptIndex === 1) return genAddSubWithin1000NoCarry();
      if (conceptIndex === 2) return genMultWithin100();
      if (conceptIndex === 3) return genMultProperties();
      if (conceptIndex === 4) return genDivisionWithin100();
      if (conceptIndex === 5) return genProofMultDivision();
      if (conceptIndex === 6) return genFractionsQuarter();
      if (conceptIndex === 7) return genEquivalentHalfTwoFour();
      return genMultiOpSolve();
    }
  }
  if (domainId === 'measurements') {
    return {
      prompt: 'Measure a line segment of 7 cm using a ruler. What is its length?',
      concept: 'Standard units and instruments: centimeter; using a ruler aligned at 0',
      steps: [
        'Place the start of the segment at 0 on the ruler.',
        'Read the mark at the other endpoint.',
        'State the unit with the number.',
      ],
      finalCheck: 'Recheck alignment at 0 to avoid offset errors.',
      answer: 7,
    };
  }
  if (domainId === 'geometry') {
    return {
      prompt: 'Draw a rectangle and identify an axis of symmetry.',
      concept: 'Line of symmetry: a fold that maps a figure onto itself',
      steps: [
        'Draw a rectangle with longer horizontal sides.',
        'Try a vertical fold through the center.',
        'Check that both halves match perfectly.',
      ],
      finalCheck: 'Name two different axes of symmetry for a rectangle.',
    };
  }
  if (domainId === 'data') {
    return {
      prompt: 'Collect the number of red, blue, and green blocks (3, 5, 2) and draw a bar chart. Which is most?',
      concept: 'Data collection, grouping, and representing with bar graphs',
      steps: [
        'Label the categories on the horizontal axis.',
        'Draw bars with heights 3, 5, and 2.',
        'Compare bar heights to identify the largest.',
      ],
      finalCheck: 'Explain how the chart shows the answer.',
      answer: 'blue',
    };
  }
  // Fallback
  return genAddWithin10();
}
