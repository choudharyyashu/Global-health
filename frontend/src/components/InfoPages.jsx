import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTx } from '../i18n/useTx';
import { ArrowRight, Clock } from 'lucide-react';
import { POLICIES } from '../data/policies';
import { EDITOR_PROFILE, FOUNDER_INFO } from '../config/company';

const H1 = 'text-[26px] sm:text-[36px] font-extrabold tracking-tight leading-tight text-slate-900';

function PendingNote({ title, items }) {
  if (!items?.length) return null;
  return (
    <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5 text-sm text-amber-950">
      <h2 className="flex items-center gap-2 font-bold">
        <Clock className="w-4 h-4" aria-hidden="true" />
        {title}
      </h2>
      <ul className="mt-2 list-disc pl-5 space-y-1">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  );
}

export function PolicyPage({ policy }) {
  const { currentLang } = useLanguage();
  const tx = useTx();
  return (
    <article lang="en">
      <h1 className={H1}>{tx(policy.title)}</h1>
      <p className="mt-2 text-[15px] sm:text-[17px] text-slate-700">{tx(policy.summary)}</p>
      {currentLang !== 'EN' && (
        <p className="mt-2 text-sm font-semibold text-slate-700">{tx('This policy is available in English for now. A translation will follow legal review.')}</p>
      )}
      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950">
        {tx("Draft for legal review. Not yet final. Last updated")} {policy.updated}.
      </p>
      {policy.sections.map((s) => (
        <section key={s.h} className="mt-7">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">{s.h}</h2>
          <div className="mt-2 space-y-2.5 text-[15px] leading-relaxed text-slate-700">
            {s.p?.map((t) => <p key={t}>{t}</p>)}
            {s.list && <ul className="list-disc pl-5 space-y-1.5">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            {s.after && <p>{s.after}</p>}
          </div>
        </section>
      ))}
      <PendingNote title={tx("Still to be confirmed before this is final")} items={policy.pending} />
    </article>
  );
}

export function PoliciesIndex({ onNavigate }) {
  const tx = useTx();
  return (
    <div lang="en">
      <h1 className={H1}>{tx("Policies")}</h1>
      <p className="mt-2 text-[15px] sm:text-[17px] text-slate-700">{tx("Plain-language drafts, awaiting legal review.")}</p>
      <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {POLICIES.map((p) => (
          <li key={p.path}>
            <a
              href={p.path}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                onNavigate(p.path);
              }}
              className="flex items-center gap-3 px-4 sm:px-5 py-3.5 hover:bg-slate-50"
            >
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-slate-900">{tx(p.title)}</span>
                <span className="block text-[13px] text-slate-600">{tx(p.summary)}</span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--landing-primary)' }} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const PROFILE_ROWS = [
  ['Recognised qualifications', 'qualifications'],
  ['Medical registration number', 'registrationNumber'],
  ['Registering council', 'registrationCouncil'],
  ['Registration status', 'registrationStatus'],
  ['Completed courses', 'completedCourses'],
  ['Clinical experience', 'experience'],
];

export function MedicalEditorPage({ onNavigate }) {
  const tx = useTx();
  const anyPending = PROFILE_ROWS.some(([, key]) => !EDITOR_PROFILE[key]);
  return (
    <div>
      <h1 className={H1}>{tx("About the Medical Editor")}</h1>
      <p className="mt-3 text-[15px] sm:text-[17px] text-slate-700">
        {tx("Medical Editor:")} <strong>{FOUNDER_INFO.name}</strong>
      </p>
      <dl className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white text-[15px]">
        {PROFILE_ROWS.map(([label, key]) => (
          <div key={key} className="px-4 sm:px-5 py-3.5 sm:flex sm:gap-6">
            <dt className="sm:w-64 shrink-0 font-semibold text-slate-900">{tx(label)}</dt>
            <dd className={EDITOR_PROFILE[key] ? 'text-slate-700' : 'text-slate-600 italic'}>
              {EDITOR_PROFILE[key] || tx("Awaiting verification")}
            </dd>
          </div>
        ))}
      </dl>
      {anyPending && (
        <p className="mt-3 text-sm text-slate-600">{tx("Details appear here only after the supporting documents are checked.")}</p>
      )}
      <section className="mt-8 space-y-2.5 text-[15px] leading-relaxed text-slate-700">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">{tx("What the role covers")}</h2>
        <p>{tx("The Medical Editor guides educational health content. A page is described as medically reviewed only when a review is recorded with a date.")}</p>
        <p>{tx("AI-generated answers are not individually reviewed. Health2App does not offer personal consultations, second opinions or prescriptions.")}</p>
      </section>
      <button
        type="button"
        onClick={() => onNavigate('/editorial-policy')}
        className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border bg-white text-sm font-bold cursor-pointer hover:bg-slate-50"
        style={{ borderColor: 'var(--landing-primary)', color: 'var(--landing-primary)' }}
      >
        {tx("Read the Editorial Policy")} <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export function NotFoundPage({ onNavigate, message }) {
  const tx = useTx();
  return (
    <div className="py-8 text-center">
      <h1 className={H1}>{tx("Page not found")}</h1>
      <p className="mt-3 text-[15px] text-slate-700">{message || tx('This page does not exist or has moved.')}</p>
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="landing-cta-btn mt-6 min-h-[46px] px-6 rounded-full text-white text-sm font-bold cursor-pointer"
      >
        {tx("Go to the homepage")}
      </button>
    </div>
  );
}
