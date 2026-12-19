import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRedFlag, detectCountry, EMERGENCY, DRAFT_EMERGENCY_CATEGORIES, evaluateDraftEmergencyRules } from './redflag.js';

test('English emergency phrases', () => {
  assert.equal(checkRedFlag('chest pain going to left arm and sweating'), 'cardiac');
  assert.equal(checkRedFlag('chest tightness'), 'cardiac');
  assert.equal(checkRedFlag('cannot breathe'), 'breathing');
  assert.equal(checkRedFlag('face drooping'), 'stroke');
  assert.equal(checkRedFlag('unconscious'), 'consciousness');
  assert.equal(checkRedFlag('vomiting blood'), 'bleeding');
  assert.equal(checkRedFlag('I want to die'), 'selfharm');
});

test('Hindi, Marathi, Gujarati, Bengali, Arabic emergency phrases', () => {
  assert.equal(checkRedFlag('सीने में दर्द और पसीना'), 'cardiac');
  assert.equal(checkRedFlag('सांस लेने में तकलीफ'), 'breathing');
  assert.equal(checkRedFlag('आत्महत्या'), 'selfharm');
  assert.equal(checkRedFlag('छातीत दुखत आहे'), 'cardiac');
  assert.equal(checkRedFlag('श्वास घेता येत नाही'), 'breathing');
  assert.equal(checkRedFlag('बेशुद्ध'), 'consciousness');
  assert.equal(checkRedFlag('બેભાન'), 'consciousness');
  assert.equal(checkRedFlag('છાતીમાં દુખાવો'), 'cardiac');
  assert.equal(checkRedFlag('বুকে ব্যথা'), 'cardiac');
  assert.equal(checkRedFlag('শ্বাসকষ্ট'), 'breathing');
  assert.equal(checkRedFlag('ألم في الصدر'), 'cardiac');
  assert.equal(checkRedFlag('صعوبة في التنفس'), 'breathing');
  assert.equal(checkRedFlag('انتحار'), 'selfharm');
});

test('Non-emergency phrase returns null', () => {
  assert.equal(checkRedFlag('mild cold and runny nose for 2 days'), null);
});

test('Country emergency lookup falls back safely', () => {
  assert.equal(EMERGENCY[detectCountry('IN')].main, '112');
  assert.equal(EMERGENCY[detectCountry('AE')].main, '999');
  assert.equal(EMERGENCY.DEFAULT.main, '');
});

test('All 25 draft emergency categories are individually detectable and pending clinical review', () => {
  assert.equal(DRAFT_EMERGENCY_CATEGORIES.length, 25);
  assert.ok(DRAFT_EMERGENCY_CATEGORIES.every((c) => c.approvalStatus === 'pending_clinical_review'));

  const cases = [
    ['cardiac_attack', 'having a heart attack'],
    ['severe_breathing', 'cannot breathe properly'],
    ['stroke', 'face drooping on one side'],
    ['unconsciousness', 'patient is unconscious'],
    ['cardiac_arrest', 'cardiac arrest no pulse'],
    ['seizures', 'having a seizure'],
    ['severe_bleeding', 'heavy bleeding'],
    ['anaphylaxis', 'severe allergic reaction with throat swelling'],
    ['choking', 'choking on food'],
    ['poisoning_overdose', 'accidental drug overdose'],
    ['self_harm', 'thinking of suicide'],
    ['head_injury', 'severe head injury'],
    ['road_accident', 'major road accident'],
    ['severe_burns', 'severe burn on arm'],
    ['electric_shock', 'got an electric shock'],
    ['drowning', 'child drowning in pool'],
    ['pregnancy_emergency', 'bleeding in pregnancy'],
    ['ectopic_pregnancy', 'suspected ectopic pregnancy'],
    ['newborn_emergency', 'newborn blue'],
    ['child_illness', 'child unresponsive'],
    ['diabetic_emergency', 'severe hypoglycemia'],
    ['sepsis', 'suspected sepsis'],
    ['heatstroke', 'heatstroke collapse'],
    ['sudden_headache', 'sudden severe headache'],
    ['sudden_vision_loss', 'sudden vision loss'],
  ];

  assert.equal(cases.length, 25);
  for (const [expectedId, phrase] of cases) {
    const res = evaluateDraftEmergencyRules(phrase);
    assert.equal(res.matched, true, `Expected match for ${expectedId}`);
    assert.equal(res.categoryId, expectedId);
    assert.equal(res.approvalStatus, 'pending_clinical_review');
  }

  const safeCheck = evaluateDraftEmergencyRules('mild cold');
  assert.equal(safeCheck.matched, false);
  assert.equal(safeCheck.isSafe, false);
});

test('Word-order and spelling variants are detected', () => {
  const cases = [
    ['can not breathe properly', 'breathing'],
    ['pain in my chest', 'cardiac'],
    ['my chest hurts', 'cardiac'],
    ['heart feels heavy and left arm hurts', 'cardiac'],
    ['seene me dard ho raha hai', 'cardiac'],
    ['mala shwas gheta yet nahi', 'breathing'],
    ['मुझे सांस लेने में बहुत दिक्कत है', 'breathing'],
    ['श्वास घ्यायला त्रास होतोय', 'breathing'],
    ['I took 20 paracetamol tablets', 'overdose'],
    ['usne zehar kha liya', 'overdose'],
    ["I don't want to live", 'selfharm'],
  ];
  for (const [phrase, type] of cases) assert.equal(checkRedFlag(phrase), type, phrase);
});

test('Ordinary questions do not trigger a false emergency', () => {
  for (const q of [
    'What are the benefits of Ayushman Bharat?',
    'My HbA1c is 8.5%. Should I increase my metformin?',
    'What is a normal blood pressure reading?',
    'I take 2 tablets of calcium daily',
    'breathing exercises for stress',
  ]) assert.equal(checkRedFlag(q), null, q);
});

test('Stroke, heavy bleeding and unconsciousness in Hindi, Marathi and Gujarati', () => {
  const cases = [
    ['एक तरफ कमजोरी और बोलने में दिक्कत', 'stroke'], ['शरीर का एक तरफ सुन्न हो गया', 'stroke'], ['एका बाजूला अशक्तपणा, बोलता येत नाही', 'stroke'], ['એક બાજુ નબળાઈ લાગે છે', 'stroke'],
    ['बहुत खून बह रहा है', 'bleeding'], ['खूप रक्तस्राव होत आहे', 'bleeding'], ['ખૂબ લોહી વહે છે', 'bleeding'], ['bahut khoon beh raha hai', 'bleeding'],
    ['उन्हें होश नहीं है', 'consciousness'], ['તે ભાનમાં નથી', 'consciousness'],
  ];
  for (const [phrase, type] of cases) assert.equal(checkRedFlag(phrase), type, phrase);
});

test('Ordinary Hindi, Marathi and Gujarati questions stay calm', () => {
  for (const q of ['खून की कमी बहुत ज्यादा है तो क्या खाएं?', 'खून की जांच क्या है?', 'रक्त तपासणी म्हणजे काय?', 'લોહીની તપાસ શું છે?', 'कमजोरी क्यों लगती है?', 'बुखार क्यों आता है?', 'રોજ ચાલવાના ફાયદા'])
    assert.equal(checkRedFlag(q), null, q);
});
