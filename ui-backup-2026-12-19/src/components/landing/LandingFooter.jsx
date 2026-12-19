import React, { useState } from 'react';
import { AlertCircle, Mail, ExternalLink } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { COMPANY_INFO, FOUNDER_INFO } from '../../config/company';
import { EMERGENCY, detectCountry } from '../../utils/redflag';
import { useLanguage } from '../../context/LanguageContext';
import { getLandingCopy } from '../../i18n/landingTranslations';

const VERIFIED_EMERGENCY_COUNTRIES = [
  {
    code: 'IN',
    label: 'India',
    summary: `Ambulance ${EMERGENCY.IN.ambulance} • National Emergency ${EMERGENCY.IN.main} • Mental Health ${EMERGENCY.IN.mental}`,
  },
  {
    code: 'AE',
    label: 'UAE',
    summary: `Ambulance ${EMERGENCY.AE.ambulance} • Police ${EMERGENCY.AE.main} • Mental Health ${EMERGENCY.AE.mental}`,
  },
  {
    code: 'US',
    label: 'USA',
    summary: `Emergency ${COMPANY_INFO.emergencyNumbers.usa}`,
  },
  {
    code: 'SA',
    label: 'Saudi Arabia',
    summary: `Ambulance ${EMERGENCY.SA.ambulance}`,
  },
  {
    code: 'GB',
    label: 'UK',
    summary: `Emergency ${EMERGENCY.GB.main}`,
  },
  {
    code: 'CA',
    label: 'Canada',
    summary: `Emergency ${EMERGENCY.CA.main}`,
  },
  {
    code: 'AU',
    label: 'Australia',
    summary: `Emergency ${EMERGENCY.AU.main}`,
  },
];

export default function LandingFooter({
  onOpenDisclaimer,
  onOpenAgeGate,
  onNavigate,
}) {
  const { currentLang } = useLanguage();
  const copy = getLandingCopy(currentLang);
  const [selectedCountry, setSelectedCountry] = useState(() => {
    const detected = detectCountry();
    return detected === 'AE' ? 'AE' : 'IN';
  });

  const activeEmergency =
    VERIFIED_EMERGENCY_COUNTRIES.find((c) => c.code === selectedCountry) ||
    VERIFIED_EMERGENCY_COUNTRIES[0];

  return (
    <footer
      className="scroll-mt-24 border-t bg-white/85 backdrop-blur-xs pt-6 sm:pt-8 pb-24 md:pb-10 text-slate-700"
      style={{ borderColor: 'var(--landing-border)' }}
    >
      <div className="max-w-[1560px] mx-auto px-3.5 sm:px-6 lg:px-10 space-y-5 sm:space-y-6">
        {/* Clinical Safety Banner */}
        <div
          className="rounded-2xl border p-3.5 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
          style={{
            backgroundColor: 'var(--landing-background)',
            borderColor: 'var(--landing-border)',
          }}
        >
          <div className="flex items-start sm:items-center gap-3 text-xs sm:text-[14.5px]">
            <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 mt-0.5 sm:mt-0" style={{ color: 'var(--landing-primary)' }} />
            <div className="space-y-1.5">
              <p className="text-slate-700 font-medium leading-relaxed">
                <strong className="text-slate-900">{copy.safetyNoticeLabel}</strong> {BRAND.fullName}{' '}
                {copy.safetyNoticeBody}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
                <label htmlFor="landing-emergency-country" className="font-bold text-slate-900">
                  {copy.emergencyLabel}
                </label>
                <select
                  id="landing-emergency-country"
                  aria-label="Select country for verified emergency numbers"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="px-2.5 py-1 rounded-lg border bg-white text-xs font-bold text-slate-800 cursor-pointer outline-none landing-focus-ring"
                  style={{ borderColor: 'var(--landing-border)' }}
                >
                  {VERIFIED_EMERGENCY_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <strong className="text-slate-900" data-testid="landing-emergency-summary">
                  {activeEmergency.summary}
                </strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenDisclaimer}
            className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13.5px] font-bold border bg-white hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
            style={{
              borderColor: 'var(--landing-primary)',
              color: 'var(--landing-primary)',
            }}
          >
            {copy.clinicalDisclaimer}
          </button>
        </div>

        {/* About / Contact / Portals Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-xs sm:text-[14px]">
          <div id="about-dr-pratap" className="scroll-mt-28 space-y-1.5">
            <h4 className="font-extrabold text-slate-900">{copy.aboutHeading} {BRAND.fullName}</h4>
            <p className="text-slate-600 leading-relaxed">
              {FOUNDER_INFO.name} — {FOUNDER_INFO.role}. {FOUNDER_INFO.credentials}.
            </p>
            <p className="text-slate-500">{COMPANY_INFO.compliance}</p>
          </div>

          <div id="landing-contact" className="scroll-mt-28 space-y-1.5">
            <h4 className="font-extrabold text-slate-900">{copy.contactHeading}</h4>
            <div className="flex flex-col gap-1 text-slate-600">
              <a
                href={`mailto:${COMPANY_INFO.officialEmail}`}
                className="inline-flex items-center gap-1.5 hover:underline"
                style={{ color: 'var(--landing-primary)' }}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{COMPANY_INFO.officialEmail}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.grievanceEmail}`}
                className="inline-flex items-center gap-1.5 hover:underline text-slate-600"
              >
                <span>Grievance Officer: {COMPANY_INFO.grievanceEmail}</span>
              </a>
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-extrabold text-slate-900">{copy.portalsHeading}</h4>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('/login')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 cursor-pointer"
              >
                <span>{copy.patientAdminSignIn}</span>
                <ExternalLink className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={onOpenAgeGate}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 cursor-pointer"
              >
                <span>{copy.ageVerification}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>{BRAND.copyright}</span>
          <span>{COMPANY_INFO.headquarters}</span>
        </div>
      </div>
    </footer>
  );
}
