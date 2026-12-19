import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSafetyCopy } from '../i18n/safetyCopy';
import { getAgeOption, saveConsent } from '../utils/consent';

/** Shown before the first AI question, upload or vitals submission. No box is pre-ticked. */
export default function AiConsentModal({ open, onAccept, onDecline }) {
  const { currentLang } = useLanguage();
  const copy = getSafetyCopy(currentLang);
  const [adult, setAdult] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setAdult(false);
    setProcessing(false);
    setMarketing(false);
    const previous = document.activeElement;
    dialogRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onDecline();
      if (e.key !== 'Tab') return;
      const items = [...dialogRef.current.querySelectorAll('a[href],button:not([disabled]),input')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;
  const isMinor = getAgeOption() === 'under18';

  const accept = () => {
    if (!adult || !processing) return;
    saveConsent({ adult, processing, marketing });
    onAccept();
  };

  const row = (checked, set, label) => (
    <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-[13px] leading-snug text-slate-800 cursor-pointer hover:bg-slate-50">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => set(e.target.checked)}
        className="mt-0.5 w-4 h-4 shrink-0"
        style={{ accentColor: 'var(--landing-primary, #B5123B)' }}
      />
      <span>{label}</span>
    </label>
  );

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-slate-900/60 sm:p-4">
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-consent-title"
        className="w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white p-5 sm:p-6 shadow-2xl outline-none space-y-3"
      >
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
          <h2 id="ai-consent-title" className="text-lg font-extrabold text-slate-900">{copy.consentTitle}</h2>
        </div>
        <p className="text-[13.5px] leading-relaxed text-slate-700">{copy.consentIntro}</p>
        <p className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[13px] leading-snug text-amber-900">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{copy.consentWarning}</span>
        </p>
        <p className="text-[13px] leading-relaxed text-slate-700">
          {copy.consentNoticeBefore}{' '}
          <a
            href="/privacy"
            target="_blank"
            rel="noopener"
            className="font-bold underline"
            style={{ color: 'var(--landing-primary, #B5123B)' }}
          >
            {copy.consentNoticeLink}
          </a>{' '}
          &amp;{' '}
          <a
            href="/consent-notice"
            target="_blank"
            rel="noopener"
            className="font-bold underline"
            style={{ color: 'var(--landing-primary, #B5123B)' }}
          >
            DPDP Consent Notice
          </a>{' '}
          {copy.consentNoticeAfter}
        </p>
        <div className={isMinor ? 'hidden' : 'space-y-2'}>
          {row(adult, setAdult, copy.consentAdult)}
          {row(processing, setProcessing, copy.consentProcessing)}
          {row(marketing, setMarketing, copy.consentMarketing)}
        </div>
        <p className={isMinor ? 'text-sm font-semibold text-slate-900' : 'text-xs leading-relaxed text-slate-600'}>{copy.consentUnder18}</p>
        <p className="text-xs leading-relaxed text-slate-600">{copy.consentWithdraw}</p>
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onDecline}
            className="min-h-[44px] px-5 rounded-full border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {copy.consentDecline}
          </button>
          <button
            type="button"
            onClick={accept}
            disabled={isMinor || !adult || !processing}
            className="min-h-[44px] px-6 rounded-full text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
          >
            {copy.consentAgree}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
