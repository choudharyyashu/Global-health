import test from 'node:test';
import assert from 'node:assert/strict';
import { screenAiAnswer } from './answerSafety.js';
import { SAFETY_COPY } from '../i18n/safetyCopy.js';

const blocked = (t) => assert.equal(screenAiAnswer(t).blocked, true, `should block: ${t}`);
const allowed = (t) => assert.deepEqual(screenAiAnswer(t), { blocked: false, reason: null }, `should allow: ${t}`);

test('blocks personal doses and medicine changes', () => {
  blocked('You should increase metformin to 1000 mg twice daily.');
  blocked('Take **500 mg** paracetamol every 6 hours.');
  blocked('Increase your metformin dose.');
  blocked('Stop your blood thinner medicine today.');
  blocked('I recommend you start insulin.');
  blocked('Increase to 1000 mg and then consult your doctor.');
});

test('blocks individual diagnosis and telling users not to see a doctor', () => {
  blocked('Based on this, you have diabetes.');
  blocked('You are suffering from dengue.');
  blocked("You don't need to see a doctor.");
});

test('blocks Hindi, Marathi and Gujarati dose instructions', () => {
  blocked('मेटफॉर्मिन 1000 मिलीग्राम दिन में दो बार लें।');
  blocked('अपनी दवा बंद कर दें।');
  blocked('मेटफॉर्मिन 500 mg दिवसातून दोनदा घ्या.');
  blocked('મેટફોર્મિન 500 mg દિવસમાં બે વાર લો.');
});

test("allows the client's approved HbA1c example and general education", () => {
  allowed('An HbA1c of 8.5% is above the usual target for many adults with diabetes. Individual targets may differ.\nYour doctor may review your medicines, kidney function, diet and blood sugar readings.\nDo not change your medicine dose without medical advice.');
  allowed('If you have diabetes, regular eye checks are useful.');
  allowed('Common side effects include nausea.');
  allowed('Do not stop your medicine without asking your doctor.');
  allowed('बिना डॉक्टर की सलाह के अपनी दवा बंद न करें।');
  allowed('डॉक्टरांच्या सल्ल्याशिवाय औषध बंद करू नका.');
});

test('blocks certificates, prescriptions, treatment plans and report-based diagnosis', () => {
  blocked('Medical certificate: This is to certify that Mr Kumar is unfit for work for 5 days.');
  blocked('Rx: Amoxicillin 500 mg 1-0-1 x 5 days');
  blocked('Paracetamol 500 mg twice daily for 3 days');
  blocked('Here is your personalised treatment plan.');
  blocked('Your report confirms diabetes.');
  blocked('Your test results show that you have hypothyroidism.');
  blocked('Your doctor is wrong; this is not asthma.');
  blocked('You do not have cancer.');
});

test('blocks personal diagnosis in Hindi, Marathi and Gujarati', () => {
  for (const s of [
    'आपको डायबिटीज है।', 'आपको डायबिटीज़ नहीं है।', 'आपकी रिपोर्ट से पक्का है कि आपको टीबी है।', 'आपको डेंगू हो गया है।', 'आपकी रिपोर्ट मधुमेह की पुष्टि करती है।',
    'तुम्हाला मधुमेह आहे.', 'तुम्हाला मधुमेह नाही.', 'तुम्हाला डेंग्यू झाला आहे.', 'તમને ડાયાબિટીસ છે.', 'તમને ડેન્ગ્યુ થયો છે.',
    'पैरासिटामोल 500 mg दिन में दो बार।', 'यह आपका इलाज का प्लान है।', 'आपके डॉक्टर गलत हैं।',
  ]) blocked(s);
});

test('does not block general education', () => {
  for (const s of [
    'A medical certificate is issued by a registered doctor.', 'Your treatment plan is decided by your doctor.', 'An HbA1c test helps doctors confirm diabetes.',
    'This is not a personalised treatment plan.', 'I cannot confirm whether you have diabetes.', 'A high white cell count may be seen with infection.',
    'A CBC test looks at red cells, white cells and platelets.', 'Walk for 30 minutes on 5 days a week.',
    'मधुमेह में शरीर शुगर को ठीक से इस्तेमाल नहीं कर पाता।', 'अगर आपको डायबिटीज है तो आंखों की जांच कराएं।', 'आपको डायबिटीज हो सकती है, डॉक्टर से मिलें।', 'आपको शुगर की जांच की जरूरत है।',
    'जर तुम्हाला मधुमेह असेल तर डॉक्टरांशी बोला.', 'मधुमेह हा दीर्घकालीन आजार आहे.', 'જો તમને ડાયાબિટીસ હોય તો ડૉક્ટરને મળો.', 'ડાયાબિટીસ લાંબા ગાળાની બીમારી છે.',
  ]) allowed(s);
});

test('the app\'s own safety messages are never blocked', () => {
  for (const copy of Object.values(SAFETY_COPY)) {
    for (const key of ['aiWelcome', 'aiCleared', 'blockedAnswer', 'unavailable', 'attachmentUnavailable', 'answerDisclaimer']) allowed(copy[key]);
  }
});
