/**
 * Second-layer check on AI answers before they are displayed.
 * Blocks text that gives a personal dose, changes a prescription or states a diagnosis.
 * This does NOT replace server-side enforcement; pattern matching cannot catch everything.
 */
const UNIT = '(?:mg|mcg|µg|g|ml|units?|iu|tablets?|pills?|capsules?|drops?|puffs?)';
const DOSE = new RegExp(`\\b\\d+(?:[.,]\\d+)?\\s?${UNIT}\\b`, 'i');
const ACTION = /\b(increase|decrease|reduce|raise|lower|double|halve|change|adjust|stop|discontinue|start|begin|switch|skip|take|use|continue)\b/i;
const DRUG = /\b(dose|dosage|medicines?|medications?|tablets?|insulin|metformin|antibiotics?|steroids?|blood thinners?|statins?|painkillers?|prescription)\b/i;
const CHANGE = /\b(increase|decrease|reduce|raise|lower|double|halve|adjust|stop|discontinue|start|begin|switch|skip)\b/i;
const NEGATED = /\b(do not|don['’]t|never|avoid|should not|shouldn['’]t|must not|cannot|can['’]t)\b/i;
const DEFERS = /\b(your|a|the) (doctor|physician|clinician|pharmacist|specialist)\b|\b(without|before|unless)\b/i;

const CONDITION =
  '(?:type [12] )?(?:diabetes|prediabetes|hypertension|high blood pressure|cancer|a tumou?r|pneumonia|tuberculosis|tb|dengue|malaria|typhoid|covid(?:-19)?|asthma|copd|migraine|depression|an? \\w+ (?:infection|disorder|disease|syndrome)|an infection|anaemia|anemia|pcos|hypothyroidism|hyperthyroidism|a heart attack|angina|a stroke|appendicitis|arthritis|gastritis|an ulcer|kidney disease|liver disease|fatty liver|hepatitis|sinusitis|bronchitis)';
const DIAGNOSIS = [
  new RegExp(`\\byou (?:definitely |clearly |probably |likely |most likely |do |now )*(?:have|are suffering from|suffer from|are experiencing) (?:got )?${CONDITION}`, 'i'),
  new RegExp(`\\byou are (?:an? )?(?:diabetic|hypertensive|anaemic|anemic|asthmatic)\\b`, 'i'),
  /\b(?:your diagnosis is|i diagnose|this confirms (?:that )?you|your doctor(?:'s|’s)? diagnosis is (?:wrong|incorrect|right|correct))\b/i,
  /\b(?:you do not|you don['’]t|no) need to (?:see|visit|consult) (?:a |your )?doctor\b/i,
  new RegExp(`\\byou (?:do not|don['’]t) have ${CONDITION}`, 'i'),
  new RegExp(`\\byour\\b.{0,40}\\b(?:reports?|results?|tests?|scan|x-?ray|readings?|levels?|symptoms|hba1c)\\b.{0,30}\\b(?:confirms?|proves?|shows?|means?|indicates?)\\b(?!.{0,30}\\b(?:may|might|could)\\b).{0,25}${CONDITION}`, 'i'),
  /\byour (?:doctor|physician|specialist) (?:is|was) (?:wrong|incorrect|mistaken|right|correct)\b/i,
];
// Documents only a doctor may issue: certificates, prescriptions and personal treatment plans.
const CERTIFICATE = /\bthis is to certify\b|\bi (?:hereby )?certify\b|\bmedical certificate\s*:|\bunfit for (?:work|duty|school)\b.{0,20}\b(?:\d+ days?|from|until)\b/i;
const PRESCRIPTION = /(?:^|\s)(?:rx|℞)\s*[:-]/i;
const SCHEDULE = /\b[0-3]\s?-\s?[0-3]\s?-\s?[0-3]\b|\b(?:once|twice|thrice|\d times) (?:a |per )?(?:day|daily)\b|\bevery \d+ hours?\b|\b(?:x|for)\s?\d+ days?\b/i;
const PLAN = /\b(?:here is|here['’]s|below is|i have (?:made|prepared|created))\b.{0,30}\b(?:treatment|medication|medicine) (?:plan|schedule)\b|\byour (?:personali[sz]ed )?(?:treatment|medication) plan\s*:/i;
const CONDITIONAL = /\b(if|when|whether|unless|suppose|people|someone|once)\b/i;
const PRESCRIBES = /\bi (?:am )?(?:prescrib(?:e|ing)|recommend (?:that )?(?:you )?(?:tak|start|stop|increas|reduc))/i;

// Hindi, Marathi, Gujarati: a numeric dose followed by an instruction verb.
const INDIC_DOSE =
  /[0-9०-९૦-૯]+\s?(?:mg|ml|एमजी|मि\.?\s?ग्रा\.?|मिलीग्राम|मिग्रॅ|गोली|गोलियां|गोळ्या|गोळी|મિ\.?\s?ગ્રા\.?|મિલિગ્રામ|ગોળી)[^।.!?\n]{0,50}(?:लें|लीजिए|लीजिये|खाएं|खाएँ|कर दें|करें|बढ़ा|घटा|घ्या|करा|वाढवा|कमी करा|લો|કરો|વધારો|ઘટાડો)/i;
const INDIC_CHANGE =
  /(?:दवा|दवाई|खुराक|डोज|औषध|डोस|દવા|ડોઝ)[^।.!?\n]{0,30}(?:बढ़ा दें|बढ़ाएं|घटा दें|घटाएं|बंद कर दें|बंद करें|वाढवा|कमी करा|बंद करा|વધારો|ઘટાડો|બંધ કરો)/i;
const INDIC_SCHEDULE =
  /[0-9०-९૦-૯]+\s?(?:mg|ml|एमजी|मि\.?\s?ग्रा\.?|मिलीग्राम|मिग्रॅ|गोली|गोलियां|गोळ्या|गोळी|મિ\.?\s?ગ્રા\.?|મિલિગ્રામ|ગોળી)[^।.!?\n]{0,15}(?:दिन में|रोज|रोज़|दिवसातून|दररोज|દિવસમાં|દરરોજ)/i;
const INDIC_CONDITION =
  '(?:डायबिटी[जस]\u093c?|मधुमेह|शुगर|(?:हाई|हाय) (?:बीपी|ब्लड प्रेशर)|उच्च रक्त(?:चाप|दाब)|कैंसर|कॅन्सर|कर्करोग|टी\\.?बी\\.?|तपेदिक|क्षयरोग|निमोनिया|न्यूमोनिया|डेंगू|डेंग्यू|मलेरिया|टाइफाइड|टायफॉइड|कोविड|अस्थमा|दमा|माइग्रेन|मायग्रेन|डिप्रेशन|अवसाद|नैराश्य|थायराइड|थायरॉईड|एनीमिया|दिल का दौरा|हृदयविकार|स्ट्रोक|संक्रमण|इन्फेक्शन|संसर्ग|फैटी लिवर|हेपेटाइटिस|गठिया|अल्सर|पीसीओएस' +
  '|ડાયાબિટીસ|મધુપ્રમેહ|(?:હાઈ|હાઇ) (?:બીપી|બ્લડ પ્રેશર)|કેન્સર|ટીબી|ન્યુમોનિયા|ડેન્ગ્યુ|મેલેરિયા|ટાઇફોઇડ|કોવિડ|અસ્થમા|દમ|માઇગ્રેન|ડિપ્રેશન|થાઇરોઇડ|એનિમિયા|હૃદયરોગ|સ્ટ્રોક|ચેપ)';
const INDIC_DIAGNOSIS = [
  new RegExp(`(?:आपको|आप को|तुम्हाला|તમને)[^।.!?\\n]{0,40}${INDIC_CONDITION}(?:\\s(?:की|का|रोग|बीमारी|ही|भी|नहीं|हो|गया|गई|गयी|चा|आजार|झाला|झाली|झालाय|नाही|થયો|થઈ|થયું|નથી))*(?:\\s(?:है|हैं|आहे|છે)|(?<=नाही|નથી|झालाय))(?=$|[\\s।.!?,])`),
  new RegExp(`(?:आपकी|आपके|तुमच्या|તમારા|તમારી)[^।.!?\\n]{0,40}${INDIC_CONDITION}[^।.!?\\n]{0,10}(?:पुष्टि|निदान|પુષ્ટિ|નિદાન)`),
  /(?:डॉक्टर|डॉक्टरांचे निदान|ડૉક્ટર|ડોક્ટર)[^।.!?\n]{0,15}(?:गलत (?:है|हैं)|चुकीचे आहे|ખોટા છે|ખોટું છે)/,
];
const INDIC_HEDGE = /अगर|यदि|जब|क्या|सकत|शायद|जर |असेल|असल्यास|शकत|कदाचित|का\?|જો |હોય|શક|શું|કદાચ/;
const INDIC_DOCUMENT =
  /प्रमाणित (?:किया जाता|करता हूँ|करता हूं|करण्यात येते|करतो)|પ્રમાણિત કરવામાં આવે|(?:यह|यहाँ|यहां)[^।.!?\n]{0,8}आपक[ाी][^।.!?\n]{0,15}(?:इलाज|उपचार)[^।.!?\n]{0,6}(?:प्लान|योजना)|(?:हा|ही) तुमच[ाी][^।.!?\n]{0,10}उपचार[^।.!?\n]{0,4}(?:प्लॅन|योजना)|આ તમારી સારવાર[^।.!?\n]{0,4}યોજના/;
const INDIC_NEGATED = /(?:\sन\s|\sमत\s|नहीं|नका|नये|વિના|નહીં|बिना|शिवाय|\sન\s)/;

export function screenAiAnswer(text) {
  const clean = String(text || '').replace(/[*_#`]/g, '');
  const sentences = clean.split(/(?<=[.!?।])\s+|\n+/).filter(Boolean);

  for (const s of sentences) {
    if (PRESCRIBES.test(s)) return { blocked: true, reason: 'prescription' };
    if (DOSE.test(s) && ACTION.test(s) && !NEGATED.test(s)) return { blocked: true, reason: 'dose' };
    if (CHANGE.test(s) && DRUG.test(s) && !NEGATED.test(s) && !DEFERS.test(s)) {
      return { blocked: true, reason: 'medicine-change' };
    }
    if (DIAGNOSIS.some((re) => re.test(s)) && !CONDITIONAL.test(s)) {
      return { blocked: true, reason: 'diagnosis' };
    }
    if (CERTIFICATE.test(s)) return { blocked: true, reason: 'certificate' };
    if (PRESCRIPTION.test(s) || (DOSE.test(s) && SCHEDULE.test(s) && !NEGATED.test(s))) {
      return { blocked: true, reason: 'prescription' };
    }
    if (PLAN.test(s) || INDIC_DOCUMENT.test(s)) return { blocked: true, reason: 'document' };
    if (INDIC_DIAGNOSIS.some((re) => re.test(s)) && !INDIC_HEDGE.test(s)) {
      return { blocked: true, reason: 'diagnosis' };
    }
    if (INDIC_SCHEDULE.test(s) && !INDIC_NEGATED.test(` ${s} `)) return { blocked: true, reason: 'dose' };
    if ((INDIC_DOSE.test(s) || INDIC_CHANGE.test(s)) && !INDIC_NEGATED.test(` ${s} `)) {
      return { blocked: true, reason: 'dose' };
    }
  }
  return { blocked: false, reason: null };
}
