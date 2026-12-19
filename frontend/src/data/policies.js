// Public policy drafts. Text describes what this app's code does today.
// Anything only the client, the hosting provider or a lawyer can confirm is listed under `pending`.
const LAST_UPDATED = '19 December 2026';

const DISCLAIMER = [
  'Health2App™ is a digital health education and information platform. It provides medical educational content and AI-assisted health information.',
  'It does not provide individual medical consultations, diagnosis, prescriptions or personalised treatment plans.',
  'AI-generated information may contain errors or omissions. Users should consult a registered medical practitioner before making medical decisions or changing treatment.',
  'Health2App is not an emergency medical service. In a medical emergency in India, call 112 or visit the nearest emergency department.',
];

export const POLICIES = [
  {
    path: '/privacy',
    title: 'Privacy Policy',
    summary: 'What we collect, why, who processes it and how you can control it.',
    sections: [
      { h: 'You can read without an account', p: ['Public health pages are open to everyone. You do not need to sign in or identify yourself to read them.'] },
      {
        h: 'What is processed when you ask the AI a question',
        list: [
          'The question you type, and up to six recent messages from the same chat, so the answer makes sense.',
          'Your selected language and the health topic you opened.',
          'A file, only if you choose to attach one.',
        ],
        after: 'This is sent only after you agree on the consent screen. Please leave out your name, phone number, Aadhaar number, address and hospital ID.',
      },
      {
        h: 'What is stored in your browser',
        list: [
          'Language and colour choices.',
          'Your consent choice and the date you gave it.',
          'The age option you selected.',
          'If you sign in: your account name and email, profile details, chats and saved summaries.',
        ],
        after: 'You can see, download or delete this in My Privacy Centre.',
      },
      { h: 'If you sign in', p: ['When an account server is connected, your profile, chats and saved summaries are also sent to it so you can use them again.'] },
      { h: 'Who processes your question', p: ['The AI answer is generated using the Google Gemini service. Your question may be processed outside India. The website hosting provider may keep technical logs such as IP address and time of request.'] },
      {
        h: 'Tracking and marketing',
        list: ['This version of the app does not load advertising or marketing trackers.', 'Marketing messages are separate, optional and off by default.'],
      },
      { h: 'Your choices', p: ['Use My Privacy Centre to view, correct or delete information, withdraw consent, nominate a person or raise a concern.'] },
    ],
    pending: [
      'Legal name and registered address of the organisation responsible for the data',
      'List of service providers, processing countries and contract terms',
      'Server log and account data retention periods',
    ],
  },
  {
    path: '/consent-notice',
    title: 'Consent Notice',
    summary: 'The notice linked to the consent screen shown before AI search.',
    sections: [
      { h: 'Purpose', p: ['We use the health question you enter to generate AI-assisted, general health education in your chosen language.'] },
      { h: 'Information used', list: ['Your question and recent messages in that chat', 'Language and health topic', 'Any file you choose to attach'] },
      { h: 'Your choice', p: ['Consent is needed before anything is sent to the AI service. No box is ticked for you. Marketing consent is separate and optional.', 'You must be 18 years or older to use AI search.'] },
      { h: 'Withdrawing consent', p: ['Open My Privacy Centre and choose “Withdraw my consent”. It takes effect at once on that device and AI search stays locked until you agree again. Withdrawal does not undo processing that has already happened.'] },
      { h: 'Complaints', p: ['Contact us using the Grievances page. You may also approach the Data Protection Board of India as provided by law.'] },
    ],
    pending: ['Legally required notice in Hindi, Marathi, Gujarati and any other required language', 'Final list of processors'],
  },
  {
    path: '/terms',
    title: 'Terms of Use',
    summary: 'The rules for using Health2App.',
    sections: [
      { h: 'What this service is', p: [DISCLAIMER[0], DISCLAIMER[1]] },
      { h: 'Using AI search', list: ['You must be 18 or older.', 'Do not use an answer to start, stop or change a medicine.', 'Do not enter another person’s identifying information.', 'Do not rely on this service in an emergency. Call 112.'] },
      { h: 'No doctor-patient relationship', p: ['Reading pages or using AI search does not create a doctor-patient relationship.'] },
      { h: 'Accounts', p: ['Keep your password private. You are responsible for activity on your account. You can ask us to delete it.'] },
      { h: 'Availability', p: ['AI search may be unavailable at times. Reading pages does not depend on it.'] },
    ],
    pending: ['Legal entity, governing law, jurisdiction and liability wording'],
  },
  {
    path: '/medical-disclaimer',
    title: 'Medical Disclaimer',
    summary: 'What Health2App can and cannot do for your health.',
    sections: [
      { h: 'Please read this first', p: DISCLAIMER },
      { h: 'If you feel unwell', p: ['Do not wait for an answer from this app. Call 112 or go to the nearest emergency department if you think it is an emergency. Otherwise, speak to a registered doctor.'] },
    ],
    pending: [],
  },
  {
    path: '/ai-policy',
    title: 'AI Transparency and Safety Policy',
    summary: 'How AI is used, what it must not do and where it can go wrong.',
    sections: [
      { h: 'AI writes the answers', p: ['Answers in AI search are generated by an AI model. A doctor does not read or approve each answer before you see it.'] },
      { h: 'AI may be used to', list: ['Explain diseases, symptoms and medical terms', 'Explain common medicine side effects and laboratory terms', 'Explain emergency warning signs and general prevention', 'Suggest questions to ask your doctor'] },
      { h: 'AI must not be used to', list: ['Diagnose you, or confirm or reject a doctor’s diagnosis', 'Recommend a personal dose or change a prescription', 'Write prescriptions, treatment plans or medical certificates', 'Treat a report as a final diagnosis'] },
      { h: 'Safety checks in this app', p: ['Common emergency phrases are checked on your device and show a 112 warning straight away. Answers that appear to contain a personal dose, medicine change or diagnosis are hidden.', 'These checks use text matching. They can miss things or hide a harmless answer, so never treat the absence of a warning as reassurance.'] },
      { h: 'Errors', p: ['AI-generated information may contain errors or omissions. Report a problem from the Grievances page.'] },
    ],
    pending: ['Clinical approval of the emergency phrase list', 'Independent testing of AI answers in all four languages'],
  },
  {
    path: '/editorial-policy',
    title: 'Medical Editorial Policy',
    summary: 'How health content is written, reviewed and corrected.',
    sections: [
      { h: 'Three kinds of content', list: ['Medically reviewed: a named reviewer has checked the page, and the review date is shown.', 'Review pending: the page has been written but not yet reviewed.', 'AI-generated: created for your question and not reviewed by a doctor.'] },
      { h: 'Current status', p: ['Health cards and topic guides in this version are marked “review pending”. They stay that way until a review is recorded.'] },
      { h: 'Examples', p: ['Any example story is illustrative. It does not describe a real patient.'] },
      { h: 'Independence', p: ['Content must not promote a doctor, hospital, laboratory or medicine brand. Any sponsorship would have to be clearly labelled.'] },
      { h: 'Corrections', p: ['Tell us about a possible error through the Grievances page.'] },
    ],
    pending: ['Review checklist, review frequency and sign-off by the Medical Editor'],
  },
  {
    path: '/data-retention',
    title: 'Data Retention and Deletion Policy',
    summary: 'How long information is kept and how to delete it.',
    sections: [
      { h: 'Information on your device', p: ['Chats, saved summaries, preferences and consent records stay in your browser until you delete them in My Privacy Centre or clear your browser data.'] },
      { h: 'Attached files', p: ['The app does not save a copy of an attached file in your browser after you leave the page.'] },
      { h: 'Account and server information', p: ['You can ask us to delete information held with your account. Some records may have to be kept where the law requires it.'] },
      { h: 'AI service', p: ['The AI provider may keep data for a period under its own terms. We will publish that period once it is confirmed.'] },
    ],
    pending: ['Exact retention period for account data, server logs, backups and AI provider data'],
  },
  {
    path: '/data-rights',
    title: 'Personal Data Rights',
    summary: 'Your rights over your personal data and how to use them.',
    sections: [
      { h: 'You can ask us to', list: ['Tell you what personal data we process and who it is shared with', 'Correct, complete or update it', 'Delete it, unless the law requires us to keep it', 'Record a person you nominate to act for you in case of death or incapacity', 'Look into a complaint'] },
      { h: 'How to ask', p: ['Open My Privacy Centre. Information stored on your device can be viewed, downloaded and deleted immediately. For anything held with an account, the page prepares an email request for you.'] },
      { h: 'Checking it is you', p: ['We may need to confirm that a request comes from the account holder. Please do not send Aadhaar, PAN or medical records by email.'] },
    ],
    pending: ['Response time for each type of request', 'Identity check method'],
  },
  {
    path: '/childrens-privacy',
    title: 'Children’s Privacy Policy',
    summary: 'How we handle use by people under 18.',
    sections: [
      { h: 'AI search and accounts are for adults', p: ['You must confirm that you are 18 or older. If the under-18 option is selected, AI search stays locked on that device.'] },
      { h: 'This is a self-declaration', p: ['The app asks for age but does not verify it.'] },
      { h: 'Parents and guardians', p: ['You may search on a child’s behalf. Please do not enter the child’s name, school, address or other identifying details.', 'If you believe a child has given us personal data, contact us and ask for it to be deleted.'] },
    ],
    pending: ['Verifiable parental consent process, if services are ever offered to children'],
  },
  {
    path: '/grievances',
    title: 'Grievance Redressal',
    summary: 'How to raise a concern about privacy, content or AI answers.',
    sections: [
      { h: 'Contact', p: ['Privacy and data requests: privacy@health2app.org', 'Grievances: grievance@health2app.org', 'General help: support@health2app.org'] },
      { h: 'What to include', list: ['What happened and when', 'The page or feature involved', 'What you would like us to do'], after: 'Please do not include Aadhaar, PAN, medical reports or detailed health history.' },
      { h: 'Not for emergencies', p: ['These addresses are not monitored for medical emergencies. Call 112.'] },
    ],
    pending: ['Name and contact details of the responsible person', 'Acknowledgement and resolution times'],
  },
  {
    path: '/cookies',
    title: 'Cookie and Tracking Policy',
    summary: 'What is stored in your browser and why.',
    sections: [
      { h: 'Browser storage', p: ['The app uses your browser’s local and session storage for language, colour theme, sign-in, consent, age choice, chats and saved summaries.'] },
      { h: 'Analytics and advertising', p: ['Analytics is switched off in this version. No advertising cookies are set by the app.'] },
      { h: 'Third-party services', p: ['If you use Google sign-in or WhatsApp sharing, those services apply their own policies.'] },
    ],
    pending: ['Cookies set by the final hosting provider'],
  },
  {
    path: '/refunds',
    title: 'Subscription and Refund Policy',
    summary: 'Health2App does not currently take payments.',
    sections: [{ h: 'No paid plans', p: ['There is no subscription or payment on Health2App at present, so no refund terms apply. This page will be updated before any paid service is offered.'] }],
    pending: ['Legal clearance before any paid service is introduced'],
  },
  {
    path: '/advertising-policy',
    title: 'Medical Advertising and Social Media Policy',
    summary: 'Standards for how Health2App presents itself.',
    sections: [
      { h: 'We aim not to', list: ['Claim to be the best, or better than other doctors or services', 'Use patient success stories or before-and-after photographs', 'Use fear to promote health content', 'Accept hidden sponsorship for medicines, laboratories or hospitals'] },
      { h: 'We aim to', list: ['State the Medical Editor’s details factually', 'Label fictional examples as illustrative', 'Keep education separate from any request for patients'] },
    ],
    pending: ['Approval by the Medical Editor and legal review against current NMC rules'],
  },
  {
    path: '/breach-response',
    title: 'Data Breach Response Summary',
    summary: 'What happens if personal data is exposed.',
    sections: [{ h: 'Our approach', list: ['Contain the problem and protect affected accounts', 'Find out what information was involved', 'Inform affected people and the authorities as the law requires', 'Fix the cause and record what was learned'] }],
    pending: ['Named response team, internal procedure and notification timelines'],
  },
  {
    path: '/third-party-processing',
    title: 'Third-Party Processing Summary',
    summary: 'Outside services that may handle information.',
    sections: [{ h: 'Services the app can use', list: ['Google Gemini: generates AI answers from the question you send', 'Website hosting: delivers the app and may keep technical logs', 'Google sign-in: only if you choose it and it is enabled', 'WhatsApp: only when you choose to share text, after a preview'] }],
    pending: ['Data processing agreements, countries and retention terms for each provider'],
  },
].map((p) => ({ ...p, updated: LAST_UPDATED }));

export const getPolicy = (path) => POLICIES.find((p) => p.path === path) || null;
