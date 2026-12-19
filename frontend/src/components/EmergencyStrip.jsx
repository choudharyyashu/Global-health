import React from 'react';
import { PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSafetyCopy } from '../i18n/safetyCopy';

export default function EmergencyStrip() {
  const { currentLang } = useLanguage();
  const copy = getSafetyCopy(currentLang);
  return (
    <aside aria-label={copy.emergencyTitle} className="border-b border-red-200 bg-red-50">
      <div className="max-w-[1560px] mx-auto px-3.5 sm:px-6 lg:px-10 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
        <p className="text-xs sm:text-sm leading-snug text-red-900">
          <strong>{copy.emergencyTitle}</strong> {copy.emergencyBody}
        </p>
        <a
          href="tel:112"
          className="inline-flex items-center gap-1.5 shrink-0 min-h-[36px] px-3.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-bold whitespace-nowrap"
        >
          <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
          {copy.call112}
        </a>
      </div>
    </aside>
  );
}
