import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { PhoneCall, X, ShieldAlert, Save, Trash2, UserCheck } from 'lucide-react';

const PERSONAL_EMERGENCY_KEY = 'health2app_personal_emergency';

const INDIA_HELPLINES = [
  { label: 'All-In-One Emergency (Police / Fire / Ambulance)', number: '112', tel: '112', primary: true },
  { label: 'Ambulance (Emergency Medical)', number: '108', tel: '108', primary: true },
  { label: 'Basic Ambulance / Maternal & Child', number: '102', tel: '102' },
  { label: 'Police', number: '100', tel: '100' },
  { label: 'Fire', number: '101', tel: '101' },
  { label: 'National Poison Information Centre (AIIMS)', number: '1800-116-117', tel: '1800116117' },
  { label: 'Mental Health Helpline (Tele-MANAS)', number: '14416 / 1800-891-4416', tel: '14416' },
  { label: "Women's Helpline", number: '181', tel: '181' },
  { label: 'Child Helpline', number: '1098', tel: '1098' },
  { label: 'Senior Citizen Helpline', number: '14567', tel: '14567' },
];

const EMPTY_PERSONAL = {
  familyDoctor: '',
  nearestHospital: '',
  homeAddress: '',
  familyContact1: '',
  familyContact2: '',
};

/**
 * Full India Emergency Helplines & Local-Only Personal Emergency Slots Modal.
 */
export default function EmergencyDirectoryModal({ open, onClose }) {
  const [personal, setPersonal] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PERSONAL_EMERGENCY_KEY) || 'null');
      return saved ? { ...EMPTY_PERSONAL, ...saved } : EMPTY_PERSONAL;
    } catch {
      return EMPTY_PERSONAL;
    }
  });
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem(PERSONAL_EMERGENCY_KEY, JSON.stringify(personal));
      setSavedMsg('Saved on this device only.');
      setTimeout(() => setSavedMsg(''), 2500);
    } catch {
      setSavedMsg('Could not save to browser storage.');
    }
  };

  const handleClear = () => {
    setPersonal(EMPTY_PERSONAL);
    try {
      localStorage.removeItem(PERSONAL_EMERGENCY_KEY);
      setSavedMsg('Cleared from this device.');
      setTimeout(() => setSavedMsg(''), 2500);
    } catch {
      // ignore
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-directory-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-red-200 flex flex-col"
      >
        <div className="sticky top-0 z-10 bg-red-700 text-white px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <h2 id="emergency-directory-title" className="text-sm sm:text-base font-extrabold leading-tight">
                In an Emergency — Call first.
              </h2>
              <p className="text-[11px] sm:text-xs text-red-100 truncate">
                Official India Emergency Helplines &amp; Your Personal Numbers
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency helplines"
            className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-6 text-slate-800">
          {/* Official India Helplines */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-800">
              Official India Helplines
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {INDIA_HELPLINES.map((item) => (
                <a
                  key={item.number}
                  href={`tel:${item.tel}`}
                  className={`flex items-center justify-between gap-2 p-3 rounded-xl border transition-colors ${
                    item.primary
                      ? 'bg-red-50 border-red-200 hover:bg-red-100'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-semibold text-slate-800 leading-snug">{item.label}</span>
                  <span className="inline-flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-full bg-red-700 text-white text-xs font-bold">
                    <PhoneCall className="w-3 h-3" />
                    {item.number}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Personal Emergency Slots (Device Only) */}
          <form onSubmit={handleSave} className="space-y-3 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-700" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Our Own Numbers (Saved on this device only)
                </h3>
              </div>
              {savedMsg && <span className="text-xs font-bold text-emerald-700">{savedMsg}</span>}
            </div>
            <p className="text-[11px] text-slate-600">
              Optional: Keep your family doctor, nearest emergency hospital, and two family contacts handy in your browser. Not sent to any server.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Family Doctor (Name &amp; Phone)</span>
                <input
                  type="text"
                  value={personal.familyDoctor}
                  onChange={(e) => setPersonal({ ...personal, familyDoctor: e.target.value })}
                  placeholder="e.g. Dr. Sharma - 98XXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-emerald-700"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Nearest Hospital with Emergency</span>
                <input
                  type="text"
                  value={personal.nearestHospital}
                  onChange={(e) => setPersonal({ ...personal, nearestHospital: e.target.value })}
                  placeholder="Hospital name & phone"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-emerald-700"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700">Our Home Address &amp; Landmark</span>
                <input
                  type="text"
                  value={personal.homeAddress}
                  onChange={(e) => setPersonal({ ...personal, homeAddress: e.target.value })}
                  placeholder="House/Flat, Street, Landmark (for ambulance guidance)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-emerald-700"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Family Contact 1</span>
                <input
                  type="text"
                  value={personal.familyContact1}
                  onChange={(e) => setPersonal({ ...personal, familyContact1: e.target.value })}
                  placeholder="Name & phone"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-emerald-700"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Family Contact 2</span>
                <input
                  type="text"
                  value={personal.familyContact2}
                  onChange={(e) => setPersonal({ ...personal, familyContact2: e.target.value })}
                  placeholder="Name & phone"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-emerald-700"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-bold cursor-pointer"
                style={{ background: 'var(--landing-cta-gradient, #164E3B)' }}
              >
                <Save className="w-3.5 h-3.5" />
                Save on Device
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}
