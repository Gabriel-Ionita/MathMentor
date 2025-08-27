// Curriculum concepts for Preparatory, Class I, Class II grouped by domains
// Domains: Numbers, Geometric Figures and Bodies, Measurements, Data

export const LEVELS = [
  { id: 'prep', name: 'Preparatory Class' },
  { id: 'class1', name: 'Class I' },
  { id: 'class2', name: 'Class II' },
];

export const DOMAINS = [
  { id: 'numbers', name: 'Numbers' },
  { id: 'geometry', name: 'Geometric Figures and Bodies' },
  { id: 'measurements', name: 'Measurements' },
  { id: 'data', name: 'Data' },
];

export const CONCEPTS = {
  prep: {
    numbers: [
      'Natural numbers 0-31: recognition, formation, reading, writing (digits), comparison, ordering within 0-10, 10-20, 20-31',
      'Addition and subtraction within 0-10 by counting',
      'Addition and subtraction within 0-31 (without/with crossing tens) using counting or intuitive support',
      'Simple problems with +/- 1-5 units within 0-31 using intuitive support',
    ],
    geometry: [
      'Spatial orientation: in, on, above, below, next to, in front of, behind, up, down, left, right, horizontal, vertical, oblique',
      'Plane figures (2D): name and outline square, rectangle, triangle, circle',
      'Bodies (3D): name cube, cuboid, sphere',
    ],
    measurements: [
      'Length: use non-standard units',
      'Time: name and order days, weeks, months, seasons',
      'Money: recognize 1 leu, 5 lei, 10 lei; value-equivalent exchanges within 0-31',
    ],
    data: [
      'Data collection and grouping',
    ],
  },
  class1: {
    numbers: [
      'Natural numbers 0-100: recognition, formation, reading, writing (digits), comparison, ordering, even/odd within 0-31 and 31-100',
      'Addition and subtraction within 0-10',
      'Properties of addition (commutativity, associativity, neutral element) without formal terms',
      'Addition and subtraction within 0-100 (without/with crossing tens)',
      'Proof of addition and proof of subtraction',
      'Solve problems requiring one or two operations of addition and/or subtraction',
    ],
    geometry: [
      'Spatial orientation and localization: vertical, horizontal, oblique; interior, exterior',
      'Plane figures (2D): graphic representation of square, rectangle, triangle, circle',
      'Bodies (3D): describe cube, cuboid, cylinder, sphere by faces (shape, number)',
    ],
    measurements: [
      'Length: standard units centimeter; instrument: ruler; 1 m = 100 cm (relation)',
      'Capacity: non-standard and standard unit liter',
      'Time: hour (exact, half-hour), duration of days/weeks/months/years, seasons',
      'Money: Leu (1 leu = 100 bani); recognize coins/banknotes up to 100 lei; value exchanges within 0-100',
    ],
    data: [
      'Data collection, reading, and recording',
    ],
  },
  class2: {
    numbers: [
      'Natural numbers 0-1000: recognition, formation, reading, writing (digits and letters), comparison, ordering, even/odd within 0-100 and 100-1000',
      'Addition and subtraction within 0-1000 without crossing tens',
      'Multiplication within 0-100',
      'Properties of multiplication (commutativity, associativity, neutral element) without formal terms',
      'Division with remainder 0 within 0-100',
      'Proof of multiplication and proof of division',
      'Fractions: 1/2 (half) and 1/4 (quarter); equivalence 1/2 = 2/4',
      'Solve problems requiring one, two, or more operations of +, -, ×, ÷',
    ],
    geometry: [
      'Plane figures (2D): identify axis of symmetry for square, rectangle, triangle, circle, semicircle',
      'Bodies (3D): construct cube, cuboid, cylinder, sphere, cone from a given net',
    ],
    measurements: [
      'Length: meter, centimeter, millimeter; 1 m = 1000 mm; instruments: carpentry meter, tailor\'s tape, tape measure',
      'Capacity: liter, milliliter; 1 l = 1000 ml',
      'Mass: kilogram, gram; 1 kg = 1000 g; instruments: scales, balances',
      'Time: 1 h = 60 min; 5 minutes; half-hour, quarter-hour; yesterday/tomorrow concepts; weeks, months, years (calendar); seasons months; instrument: clock',
      'Money: recognize 200 lei, 500 lei; Euro (1 euro = 100 cents); value exchanges within 0-1000',
    ],
    data: [
      'Data organization and representation with tables and bar graphs',
    ],
  },
};
