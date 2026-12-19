// General educational data for the topic tools. Status: medical review pending.

export const LAB_PANELS = [
  {
    id: 'cbc',
    name: 'CBC',
    subtitle: 'Complete Blood Count',
    markers: [
      { key: 'hb', label: 'Hemoglobin (g/dL)', unit: 'g/dL', min: 12.0, max: 17.5, defaultVal: 13.8, lowNote: 'This can be seen with low iron, low B12, blood loss and other causes.', highNote: 'This can happen with dehydration and some blood conditions.' },
      { key: 'wbc', label: 'WBC Count (cells/µL)', unit: '/µL', min: 4000, max: 11000, defaultVal: 7200, lowNote: 'This can be seen after viral infections, with some medicines and other causes.', highNote: 'This is often seen with infection or inflammation.' },
      { key: 'platelets', label: 'Platelets (/µL)', unit: '/µL', min: 150000, max: 450000, defaultVal: 240000, lowNote: 'This can have several causes. Contact a doctor promptly if you have fever or bleeding.', highNote: 'This can be seen with inflammation or low iron.' }
    ]
  },
  {
    id: 'lipid',
    name: 'Lipid Profile',
    subtitle: 'Cholesterol and blood fats',
    markers: [
      { key: 'totalChol', label: 'Total Cholesterol (mg/dL)', unit: 'mg/dL', min: 0, max: 200, defaultVal: 182, lowNote: '', highNote: 'Cholesterol is one of several factors linked to heart health.' },
      { key: 'ldl', label: 'LDL "Bad" Cholesterol (mg/dL)', unit: 'mg/dL', min: 0, max: 100, defaultVal: 96, lowNote: '', highNote: 'Target levels depend on your overall health. Ask your doctor what applies to you.' },
      { key: 'hdl', label: 'HDL "Good" Cholesterol (mg/dL)', unit: 'mg/dL', min: 40, max: 100, defaultVal: 48, lowNote: 'Lower HDL is one of several factors a doctor may consider.', highNote: 'Discuss this result with your doctor.' },
      { key: 'trig', label: 'Triglycerides (mg/dL)', unit: 'mg/dL', min: 0, max: 150, defaultVal: 134, lowNote: '', highNote: 'This can be linked to food, alcohol, weight, medicines or other conditions.' }
    ]
  },
  {
    id: 'glycemic',
    name: 'HbA1c & Glucose',
    subtitle: 'Blood sugar tests',
    markers: [
      { key: 'fbs', label: 'Fasting Blood Sugar (mg/dL)', unit: 'mg/dL', min: 70, max: 99, defaultVal: 94, lowNote: 'Low sugar can make you shaky, sweaty or confused. Get medical help if you have these symptoms.', highNote: 'One result is not a diagnosis. Your doctor may repeat the test.' },
      { key: 'hba1c', label: 'HbA1c (%)', unit: '%', min: 4.0, max: 5.6, defaultVal: 5.4, lowNote: 'A low result is looked at along with your other tests. Ask your doctor.', highNote: 'One result is not a diagnosis. Your doctor may repeat the test.' }
    ]
  },
  {
    id: 'lftkft',
    name: 'LFT / KFT',
    subtitle: 'Liver and kidney tests',
    markers: [
      { key: 'sgpt', label: 'ALT / SGPT (U/L)', unit: 'U/L', min: 7, max: 56, defaultVal: 28, lowNote: 'A low result is looked at along with your other tests. Ask your doctor.', highNote: 'This can have many causes, including liver conditions and some medicines.' },
      { key: 'sgot', label: 'AST / SGOT (U/L)', unit: 'U/L', min: 10, max: 40, defaultVal: 24, lowNote: 'A low result is looked at along with your other tests. Ask your doctor.', highNote: 'This can come from the liver, muscles or other causes.' },
      { key: 'creat', label: 'Serum Creatinine (mg/dL)', unit: 'mg/dL', min: 0.6, max: 1.3, defaultVal: 0.9, lowNote: 'A low result is looked at along with your other tests. Ask your doctor.', highNote: 'This can relate to kidneys, muscle mass or not drinking enough. Discuss it with your doctor.' }
    ]
  }
];

export const MEDICINE_GUIDE_LIST = [
  {
    id: 'paracetamol',
    name: 'Paracetamol (Acetaminophen)',
    category: 'For fever and pain',
    timing: 'Follow the interval printed on the label or given by your doctor.',
    maxDaily: 'The safe amount depends on age, weight, liver health and other medicines. Follow the label or ask a pharmacist.',
    caution: 'Many cold and flu tablets also contain paracetamol, so check the label. Avoid alcohol and take care with liver disease.',
    avoidIf: ['You have severe liver disease', 'You also take a cold or flu tablet, which may contain paracetamol']
  },
  {
    id: 'antibiotics',
    name: 'Antibiotics (e.g., Amoxicillin, Azithromycin)',
    category: 'For bacterial infections',
    timing: 'Follow your prescription. Some are taken with food and some without.',
    maxDaily: 'Only as prescribed for you. Ask your doctor or pharmacist about a missed dose.',
    caution: 'Antibiotics do not work against colds, flu or dengue. Wrong use can make them stop working.',
    avoidIf: ['You want to use an old prescription', 'You are allergic to penicillin or sulfa medicines']
  },
  {
    id: 'antacids',
    name: 'Antacids & PPIs (Pantoprazole, Omeprazole)',
    category: 'For acidity',
    timing: 'Follow the label or your prescription. Timing around meals differs between types.',
    maxDaily: 'Follow the label. See a doctor if symptoms keep coming back.',
    caution: 'These can affect how iron, calcium and thyroid tablets are absorbed. Ask your pharmacist about spacing.',
    avoidIf: ['You have chest pain with sweating: call 112', 'You have black stools or weight loss without a reason']
  },
  {
    id: 'nsaids',
    name: 'NSAIDs (Ibuprofen, Diclofenac, Aspirin)',
    category: 'For pain and swelling',
    timing: 'Follow the label or your doctor’s advice about food.',
    maxDaily: 'Follow the label. Ask a doctor before using them for more than a few days.',
    caution: 'These can be unsafe in dengue, stomach ulcers, kidney disease or late pregnancy.',
    avoidIf: ['You may have dengue or low platelets', 'You have a stomach ulcer or kidney problem']
  }
];

export const NUTRITION_PLANS = {
  'diabetic': {
    label: 'Diabetes',
    badge: 'Balanced plate',
    plateRule: 'Half the plate vegetables, a quarter protein (dal, paneer, eggs), a quarter whole grains (millets, brown rice)',
    swaps: [
      { from: 'White rice or maida', to: 'Brown rice, jowar, bajra or oats' },
      { from: 'Sweet tea or juice', to: 'Whole fruit and tea without sugar' },
      { from: 'Breakfast of only bread or rice', to: 'Add protein and salad' }
    ],
    tip: 'A gentle walk after meals suits many people.'
  },
  'low-sodium': {
    label: 'Blood pressure',
    badge: 'Less salt',
    plateRule: 'Use less added salt and fewer packaged salty foods',
    swaps: [
      { from: 'Pickle, papad and packet namkeen', to: 'Roasted makhana or unsalted nuts' },
      { from: 'Extra salt on food', to: 'Ginger, garlic, pepper, jeera and coriander' },
      { from: 'Processed cheese and sauces', to: 'Fresh homemade curd' }
    ],
    tip: 'Banana, spinach and coconut water contain potassium. Ask your doctor first if you have kidney disease.'
  },
  'gut-health': {
    label: 'Digestion',
    badge: 'More fibre',
    plateRule: 'More fruit, vegetables and whole grains, curd, and enough water',
    swaps: [
      { from: 'Biscuits and bakery items', to: 'Guava, papaya, oats or flaxseeds' },
      { from: 'Heavy fried food late at night', to: 'Khichdi, vegetables and buttermilk' },
      { from: 'Soda and soft drinks', to: 'Jeera water, kanji or plain curd' }
    ],
    tip: 'Add fibre slowly and drink enough water to avoid bloating.'
  },
  'anemia': {
    label: 'Iron',
    badge: 'Iron-rich foods',
    plateRule: 'Eat iron-rich food with amla or lemon, and keep tea and coffee away from meals',
    swaps: [
      { from: 'Tea right after meals', to: 'Lemon water with meals and tea an hour later' },
      { from: 'Packet snacks', to: 'Roasted chana, dates, til or pomegranate' },
      { from: 'Maida', to: 'Sprouted moong, ragi or aliv seeds' }
    ],
    tip: 'Milk can reduce how much iron the body takes in. Ask your pharmacist how to space iron tablets.'
  }
};

export const FAMILY_PROFILES = {
  senior: {
    label: 'Older parents',
    focus: 'Preventing falls and taking medicines on time',
    checklist: [
      { id: 'dizziness', text: 'Ask about dizziness when standing up' },
      { id: 'medbox', text: 'Weekly pill box filled and checked' },
      { id: 'lighting', text: 'Night lights and a non-slip bathroom mat' },
      { id: 'hydration', text: 'Regular drinks, as older people may feel less thirsty' }
    ],
    prompt: 'What general steps can lower the risk of falls for older parents at home?'
  },
  adult: {
    label: 'Adults',
    focus: 'Routine checks, movement and sleep',
    checklist: [
      { id: 'bp', text: 'Ask your doctor how often to check blood pressure, sugar and cholesterol' },
      { id: 'movement', text: 'Walk most days and take breaks from sitting' },
      { id: 'sleep', text: 'Regular sleep time' },
      { id: 'vaccine', text: 'Ask which adult vaccines are due' }
    ],
    prompt: 'Which routine health checks are commonly discussed with working adults?'
  },
  flu: {
    label: 'Seasonal flu',
    focus: 'Hygiene, fluids and warning signs',
    checklist: [
      { id: 'temp', text: 'Check temperature morning and evening. See a doctor if it is above 102°F or lasts over 3 days' },
      { id: 'mask', text: 'Use a mask and separate towel near older people and babies' },
      { id: 'oximeter', text: 'Breathing stays comfortable. Trouble breathing is an emergency: call 112' },
      { id: 'ors', text: 'Plenty of fluids, such as soup and ORS' }
    ],
    prompt: 'How can a family care for someone with flu at home and protect older members?'
  }
};

export const BEAUTY_CONCERNS = {
  acne: {
    label: 'Acne',
    safeIngredients: ['Salicylic acid', 'Niacinamide', 'Benzoyl peroxide', 'Oil-free moisturiser'],
    avoid: ['Squeezing pimples', 'Heavy oil on the face', 'Toothpaste or lemon juice on the skin', 'Many acid products together'],
    amRoutine: 'Gentle cleanser → Oil-free moisturiser → Sunscreen',
    pmRoutine: 'Gentle cleanser → Any treatment your doctor has prescribed → Moisturiser',
    redFlag: 'Deep painful lumps, scars, or sudden severe acne with irregular periods.'
  },
  eczema: {
    label: 'Eczema and dry skin',
    safeIngredients: ['Ceramides', 'Petroleum jelly', 'Fragrance-free cleanser', 'Glycerin'],
    avoid: ['Very hot showers', 'Scented soaps and harsh scrubs', 'Wool on irritated skin', 'Steroid creams without medical advice'],
    amRoutine: 'Lukewarm water → Thick moisturiser on damp skin → Sunscreen',
    pmRoutine: 'Soap-free cleanser → Thick moisturiser on dry patches → Loose cotton clothes',
    redFlag: 'Yellow crusts, oozing, warmth or fever, which can mean infection.'
  },
  hairfall: {
    label: 'Hair fall',
    safeIngredients: ['Anti-dandruff shampoo', 'Enough protein and iron in food'],
    avoid: ['Tight ponytails and braids', 'Daily heat styling', 'Scratching the scalp', 'Crash dieting'],
    amRoutine: 'Use a wide-tooth comb gently → Cover your head in strong sun',
    pmRoutine: 'Keep the scalp clean → Avoid tight hairstyles at night',
    redFlag: 'Sudden bald patches, a red or scaly scalp, or heavy hair fall for more than 3 months.'
  },
  suncare: {
    label: 'Sun and dark spots',
    safeIngredients: ['Broad-spectrum sunscreen', 'Vitamin C', 'Azelaic acid'],
    avoid: ['Going out in strong sun without protection', 'Hydroquinone without medical advice', 'Harsh scrubs'],
    amRoutine: 'Cleanser → Moisturiser → Sunscreen, applied again every 2 hours outdoors',
    pmRoutine: 'Wash off sunscreen → Moisturiser',
    redFlag: 'A new or changing dark mole, or one that bleeds or grows quickly. See a doctor soon.'
  }
};
