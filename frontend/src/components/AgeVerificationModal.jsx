import React, { useEffect, useState } from 'react';
import { UserCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAgeOption, saveAgeOption } from '../utils/consent';

export default function AgeVerificationModal({ isOpenManual, onCloseManual }) {
  const { t } = useLanguage();
  const [choice, setChoice] = useState(null);

  useEffect(() => {
    if (!isOpenManual) return undefined;
    setChoice(getAgeOption());
    const onKey = (e) => e.key === 'Escape' && onCloseManual?.();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpenManual]);

  if (!isOpenManual) return null;

  const options = [
    ['adult', t('ageGate', 'adultOption', 'I am 18 years of age or older')],
    ['under18', t('ageGate', 'minorOption', 'I am under 18 years')],
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        className="w-full max-w-md max-h-[92dvh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="age-gate-title" className="text-lg font-extrabold text-slate-900">
            {t('ageGate', 'title', 'Confirm your age')}
          </h2>
          <button
            type="button"
            onClick={onCloseManual}
            aria-label="Close"
            className="w-10 h-10 -mt-1.5 -mr-1.5 inline-flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          {t('ageGate', 'subtitle', 'AI health search and accounts are for adults. Public health pages are open to everyone.')}
        </p>
        <div className="space-y-2">
          {options.map(([value, label]) => (
            <label key={value} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-sm font-semibold text-slate-900 cursor-pointer hover:bg-slate-50">
              <input
                type="radio"
                name="ageOption"
                value={value}
                checked={choice === value}
                onChange={() => setChoice(value)}
                className="w-4 h-4"
                style={{ accentColor: 'var(--landing-primary, #B5123B)' }}
              />
              {label}
            </label>
          ))}
        </div>
        <p className="text-[13px] text-slate-600 leading-relaxed">
          {t('ageGate', 'notice', 'If you are under 18, please ask a parent or guardian to search for you.')}
        </p>
        <button
          type="button"
          disabled={!choice}
          onClick={() => {
            saveAgeOption(choice);
            onCloseManual?.();
          }}
          className="w-full min-h-[46px] rounded-full text-white text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
        >
          <UserCheck className="w-4 h-4" />
          {t('ageGate', 'confirmBtn', 'Confirm')}
        </button>
      </div>
    </div>
  );
}
