// Example questions shown in the topic chat. General education only, never a personal case.
const QUICK_PROMPTS = {
  symptoms: [
    'What are common causes of headache?',
    'When is chest pain an emergency?',
    'What warning signs come with fever?',
  ],
  'personal-health': [
    'What does a blood pressure reading mean?',
    'What does the HbA1c test measure?',
    'What does the thyroid do?',
  ],
  family: [
    'How can older adults lower the risk of falls?',
    'How does flu spread at home?',
    'Why do older people get dizzy when standing up?',
  ],
  parenting: [
    'When should a child with fever see a doctor?',
    'What are signs of dehydration in a child?',
    'What is normal during teething?',
  ],
  'food-nutrition': [
    'Which foods are high in fibre?',
    'Why does salt matter for blood pressure?',
    'Which foods contain iron?',
  ],
  'mind-emotions': [
    'What is anxiety?',
    'What is the difference between stress and burnout?',
    'When should someone seek help for low mood?',
  ],
  sleep: [
    'What are good sleep habits?',
    'What is sleep apnoea?',
    'Why do people wake up at night?',
  ],
  beauty: [
    'What causes acne?',
    'What is eczema?',
    'What are common causes of hair fall?',
  ],
  'medicine-tests': [
    'What does a CBC test check?',
    'What is a lipid profile?',
    'What is the difference between fasting sugar and HbA1c?',
  ],
  medicines: [
    'What is paracetamol used for?',
    'Why do antibiotics not work for a cold?',
    'What are common side effects of painkillers?',
  ],
  'nri-health': [
    'What should I carry in a health file when travelling?',
    'How can I support parents’ health from abroad?',
  ],
  'health-schemes-india': [
    'What is Ayushman Bharat PM-JAY?',
    'How do CGHS and ESIC differ?',
  ],
  'private-health': [
    'What is STI testing?',
    'What types of contraception are there?',
  ],
  'my-research': [
    'What is a clinical trial?',
    'What does peer-reviewed mean?',
  ],
  'family-health': [
    'How do vaccines protect a family?',
    'What is joint pain usually caused by?',
  ],
};

export function getCategoryQuickPrompts(categoryId) {
  const id = (categoryId || '').toLowerCase();
  return QUICK_PROMPTS[id === 'medicines-tests' ? 'medicine-tests' : id] || [];
}
