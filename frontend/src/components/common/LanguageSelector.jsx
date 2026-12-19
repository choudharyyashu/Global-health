import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSelector({ className = '', align = 'right', compact = false }) {
  const { currentLang, setLanguage, supportedLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeLangConfig = supportedLanguages.find(l => l.code === currentLang) || supportedLanguages[0];

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border dark:border-slate-700 dark:bg-slate-800 text-xs font-bold dark:text-rose-300 dark:hover:bg-slate-700 transition-all cursor-pointer shadow-2xs select-none hover:opacity-90"
        style={{
          borderColor: 'var(--landing-border, #F5C4D0)',
          backgroundColor: 'var(--landing-background, #FFF7F9)',
          color: 'var(--landing-primary, #B5123B)',
        }}
        title="Select Language / भाषा चुनें"
        aria-label="Select Language"
      >
        <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
        <span className="font-semibold text-[11px] sm:text-xs">
          {compact === 'responsive' ? (
            <>
              <span className="lg:hidden">{activeLangConfig.code}</span>
              <span className="hidden lg:inline">{activeLangConfig.nativeName}</span>
            </>
          ) : compact ? activeLangConfig.code : activeLangConfig.nativeName}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-slate-500 dark:text-slate-500 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          style={isOpen ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} mt-1.5 w-48 sm:w-52 bg-white dark:bg-[#0B132B] rounded-2xl shadow-xl border dark:border-slate-800 p-1.5 z-50 text-xs animate-in fade-in zoom-in-95 duration-150`}
          style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
        >
          <div className="px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span>4 Languages</span>
            <span className="text-[11px] font-mono" style={{ color: 'var(--landing-primary, #B5123B)' }}>i18n</span>
          </div>

          <div className="py-1 space-y-0.5 max-h-64 overflow-y-auto">
            {supportedLanguages.map((l) => {
              const isSelected = currentLang === l.code;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLanguage(l.code);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-xl font-medium cursor-pointer flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'dark:bg-slate-800 dark:text-rose-300 font-bold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80'
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                          color: 'var(--landing-primary, #B5123B)',
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs">{l.nativeName}</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-500 uppercase">({l.code})</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#059669] dark:text-emerald-400 stroke-[2.5]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
