import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Download,
  Eye,
  FileClock,
  Mail,
  MessageSquareWarning,
  PencilLine,
  ShieldOff,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../config/company';
import { CONSENT_EVENT, getConsentHistory, hasAiConsent, withdrawConsent } from '../utils/consent';
import { deleteDeviceData, downloadDeviceData, listDeviceData } from '../utils/deviceData';
import { PRIVACY_CENTRE_COPY } from '../i18n/privacyCentreCopy';

const mail = (to, subject) =>
  `mailto:${to}?subject=${encodeURIComponent(`Health2App: ${subject}`)}&body=${encodeURIComponent(
    'Please describe your request. Do not include Aadhaar, PAN or medical records.\n\n'
  )}`;

const BTN =
  'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full text-sm font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';
const PRIMARY = `${BTN} text-white`;
const SECONDARY = `${BTN} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50`;
const BRAND = { background: 'var(--landing-cta-gradient)' };

export default function PrivacyCentre({ onNavigate }) {
  const { user, logout } = useAuth();
  const { currentLang } = useLanguage();
  const c = PRIVACY_CENTRE_COPY[currentLang] || PRIVACY_CENTRE_COPY.EN;
  const [open, setOpen] = useState('collect');
  const [data, setData] = useState(listDeviceData);
  const [consented, setConsented] = useState(hasAiConsent);
  const [history, setHistory] = useState(getConsentHistory);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const refresh = () => {
      setConsented(hasAiConsent());
      setData(listDeviceData());
      setHistory(getConsentHistory());
    };
    window.addEventListener(CONSENT_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONSENT_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const handleDelete = () => {
    deleteDeviceData();
    if (user) logout();
    setData(listDeviceData());
    setConfirmDelete(false);
    setStatus(c.deleted);
  };

  const emailButton = (to, subject) => (
    <a href={mail(to, subject)} className={SECONDARY}>
      <Mail className="w-4 h-4" />
      {c.email}
    </a>
  );

  const items = [
    ['collect', Eye, c.collect, (
      <>
        <p>{c.collectBody}</p>
        {data.length ? (
          <ul className="list-disc pl-5">
            {data.map(({ key, type, value }) => (
              <li key={key}>{c.types[type]}{Array.isArray(value) ? ` (${value.length})` : ''}</li>
            ))}
          </ul>
        ) : (
          <p className="font-semibold">{c.nothing}</p>
        )}
        <button type="button" className={SECONDARY} onClick={() => onNavigate('/privacy')}>{c.readPolicy}</button>
      </>
    )],
    ['request', Download, c.request, (
      <>
        <p>{c.requestBody}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={PRIMARY} style={BRAND} disabled={!data.length} onClick={downloadDeviceData}>
            <Download className="w-4 h-4" />
            {c.download}
          </button>
          {emailButton(COMPANY_INFO.dpoEmail, 'Request for my personal information')}
        </div>
      </>
    )],
    ['correct', PencilLine, c.correct, (
      <>
        <p>{c.correctBody}</p>
        <div className="flex flex-wrap gap-2">
          {user && (
            <button type="button" className={PRIMARY} style={BRAND} onClick={() => onNavigate('/user/dashboard')}>{c.openProfile}</button>
          )}
          {emailButton(COMPANY_INFO.dpoEmail, 'Correction of my information')}
        </div>
      </>
    )],
    ['delete', Trash2, c.delete, (
      <>
        <p>{c.deleteBody}</p>
        {confirmDelete ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-3">
            <p className="font-semibold text-red-900">{c.deleteConfirm}</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`${PRIMARY} bg-red-700 hover:bg-red-800`} onClick={handleDelete}>{c.deleteYes}</button>
              <button type="button" className={SECONDARY} onClick={() => setConfirmDelete(false)}>{c.cancel}</button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button type="button" className={PRIMARY} style={BRAND} disabled={!data.length} onClick={() => setConfirmDelete(true)}>
              <Trash2 className="w-4 h-4" />
              {c.deleteDevice}
            </button>
            {emailButton(COMPANY_INFO.dpoEmail, 'Deletion of my data')}
          </div>
        )}
      </>
    )],
    ['withdraw', ShieldOff, c.withdraw, (
      <>
        <p className="font-semibold">{consented ? c.consentOn : c.consentOff}</p>
        <p>{c.withdrawBody}</p>
        <button
          type="button"
          className={PRIMARY}
          style={BRAND}
          disabled={!consented}
          onClick={() => {
            withdrawConsent();
            setStatus(c.withdrawn);
          }}
        >
          {c.withdraw}
        </button>
        <div className="pt-2 border-t border-slate-200 space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
            On-Device Consent History
          </h3>
          {history.length ? (
            <ul className="space-y-1.5 text-xs text-slate-700">
              {history.map((entry, idx) => (
                <li key={`${entry.at}-${idx}`} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
                  <span className="font-semibold capitalize">
                    {entry.action} (v{entry.version || '1'}){entry.marketing ? ' • Marketing opt-in' : ''}
                  </span>
                  <span className="text-slate-500">
                    {entry.at ? new Date(entry.at).toLocaleString() : ''}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">No consent events recorded on this device yet.</p>
          )}
        </div>
      </>
    )],
    ['nominate', UserPlus, c.nominate, <><p>{c.nominateBody}</p>{emailButton(COMPANY_INFO.dpoEmail, 'Nominate a person')}</>],
    ['report', MessageSquareWarning, c.report, <><p>{c.reportBody}</p>{emailButton(COMPANY_INFO.grievanceEmail, 'Privacy concern')}</>],
    ['retention', FileClock, c.retention, (
      <>
        <p>{c.retentionBody}</p>
        <button type="button" className={SECONDARY} onClick={() => onNavigate('/data-retention')}>{c.readRetention}</button>
      </>
    )],
  ];

  return (
    <>
      <h1 className="text-[26px] sm:text-[36px] font-extrabold tracking-tight leading-tight text-slate-900">{c.title}</h1>
      <p className="mt-1.5 text-[17px] sm:text-[19px] font-semibold landing-primary-text">{c.tagline}</p>

      <p
        role="status"
        className={status ? 'mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900' : 'sr-only'}
      >
        {status}
      </p>

      <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {items.map(([id, Icon, label, body]) => (
          <section key={id}>
            <h2>
              <button
                type="button"
                aria-expanded={open === id}
                aria-controls={`pc-${id}`}
                onClick={() => {
                  setOpen(open === id ? '' : id);
                  setConfirmDelete(false);
                }}
                className="w-full flex items-center gap-3 px-4 sm:px-5 py-4 text-left text-[15px] sm:text-base font-bold text-slate-900 cursor-pointer hover:bg-slate-50"
              >
                <Icon className="w-5 h-5 shrink-0" style={{ color: 'var(--landing-primary)' }} aria-hidden="true" />
                <span className="flex-1">{label}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-slate-500 transition-transform ${open === id ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h2>
            {open === id && (
              <div id={`pc-${id}`} className="px-4 sm:px-5 pb-5 sm:pl-[52px] space-y-3 text-[15px] leading-relaxed text-slate-700">
                {body}
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
