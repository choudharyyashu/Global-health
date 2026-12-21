import React, { useState } from 'react';
import { PhoneCall, List } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSafetyCopy } from '../i18n/safetyCopy';
import EmergencyDirectoryModal from './EmergencyDirectoryModal';

export default function EmergencyStrip() {
  const { currentLang } = useLanguage();
  const copy = getSafetyCopy(currentLang);
  const [directoryOpen, setDirectoryOpen] = useState(false);

  return (
    <aside aria-label={copy.emergencyTitle} className="border-b border-red-200 bg-red-50">
      <div className="max-w-[1560px] mx-auto px-3.5 sm:px-6 lg:px-10 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
        <p className="text-xs sm:text-sm leading-snug text-red-900">
          <strong>{copy.emergencyTitle}</strong> {copy.emergencyBody}
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDirectoryOpen(true)}
            className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-full border border-red-300 bg-white hover:bg-red-100 text-red-800 text-xs font-bold whitespace-nowrap cursor-pointer"
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            All Helplines
          </button>
          <a
            href="tel:112"
            className="inline-flex items-center gap-1.5 shrink-0 min-h-[36px] px-3.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-bold whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.call112}
          </a>
        </div>
      </div>
      <EmergencyDirectoryModal open={directoryOpen} onClose={() => setDirectoryOpen(false)} />
    </aside>
  );
}
