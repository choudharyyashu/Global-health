import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Mic,
  MicOff,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLandingCopy } from '../../i18n/landingTranslations';
import { getSafetyCopy } from '../../i18n/safetyCopy';

export default function LandingHero({
  searchInputRef,
  onExploreConcern,
}) {
  const { currentLang } = useLanguage();
  const copy = getLandingCopy(currentLang);
  const safety = getSafetyCopy(currentLang);
  const [query, setQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchError(copy.searchEmpty);
      searchInputRef?.current?.focus();
      return;
    }
    setSearchError('');
    if (onExploreConcern) {
      onExploreConcern(trimmed);
    }
    window.dispatchEvent(
      new CustomEvent('health2app:explore', { detail: { query: trimmed } })
    );
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      typeof window !== 'undefined'
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : null;

    if (!SpeechRecognition) {
      setVoiceMessage('Voice search is not supported in this browser.');
      setTimeout(() => setVoiceMessage(''), 3000);
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      const speechLangMap = {
        EN: 'en-IN',
        HI: 'hi-IN',
        MR: 'mr-IN',
        GU: 'gu-IN',
        BN: 'bn-IN',
        AR: 'ar-SA',
      };
      recognition.lang = speechLangMap[String(currentLang || 'EN').toUpperCase()] || 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceMessage('Listening...');
      };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setQuery((prev) => (prev ? `${prev} ${transcript}` : transcript));
          setSearchError('');
        }
        setVoiceMessage('');
      };
      recognition.onerror = () => {
        setIsListening(false);
        setVoiceMessage('');
      };
      recognition.onend = () => {
        setIsListening(false);
        setVoiceMessage('');
      };
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceMessage('');
    }
  };

  return (
    <section
      id="home"
      className="landing-hero-surface relative overflow-hidden border-b"
      style={{ borderColor: 'var(--landing-border)' }}
    >
      <div className="relative max-w-[980px] mx-auto px-4 sm:px-6 py-7 sm:py-12 lg:py-16 text-center">
        <p className="inline-flex items-center px-3.5 py-1 rounded-full landing-badge-soft text-xs font-bold">
          {copy.badge}
        </p>

        <h1 className="mt-3 sm:mt-4 text-[30px] sm:text-[46px] lg:text-[58px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#171B2E]">
          <span className="block">{copy.heroLine1}</span>
          <span className="block landing-primary-text">{copy.heroLine2}</span>
        </h1>

        <p className="mt-3 sm:mt-4 text-[15px] sm:text-[19px] text-slate-700 font-medium leading-snug max-w-2xl mx-auto">
          {copy.heroSubtitle}
        </p>
        {copy.heroTagline && (
          <p className="mt-1.5 text-[13px] sm:text-[15px] font-bold landing-primary-text max-w-2xl mx-auto">
            {copy.heroTagline}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          role="search"
          className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 text-left"
        >
          <div className="landing-search-shell flex-1 min-w-0 flex items-center bg-white rounded-full pl-4 pr-2 min-h-[52px] sm:min-h-[60px]">
            <Search className="w-5 h-5 shrink-0 mr-2.5" style={{ color: 'var(--landing-primary)' }} strokeWidth={2.2} />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (searchError) setSearchError('');
              }}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              aria-invalid={Boolean(searchError)}
              aria-describedby="hero-search-note"
              className="w-full min-w-0 min-h-[40px] bg-transparent text-ellipsis placeholder:text-ellipsis text-[14px] sm:text-[16.5px] text-slate-900 placeholder-slate-500 font-medium outline-none"
            />
            <button
              type="button"
              onClick={handleVoiceSearch}
              aria-label={isListening ? 'Stop voice search' : 'Start voice search'}
              className={`w-10 h-10 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${
                isListening ? 'animate-pulse bg-rose-100' : 'hover:bg-slate-100'
              }`}
            >
              {isListening ? (
                <MicOff className="w-5 h-5" style={{ color: 'var(--landing-primary)' }} />
              ) : (
                <Mic className="w-5 h-5" style={{ color: 'var(--landing-primary)' }} />
              )}
            </button>
          </div>

          <button
            type="submit"
            className="landing-cta-btn rounded-full px-6 min-h-[48px] sm:min-h-[60px] text-white font-bold text-[14.5px] sm:text-[16px] flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>{copy.exploreCta}</span>
            <ArrowRight className="w-4.5 h-4.5 stroke-[2.4] shrink-0" />
          </button>
        </form>

        {searchError && (
          <p role="alert" className="mt-2.5 text-sm font-semibold landing-primary-text">{searchError}</p>
        )}
        {voiceMessage && (
          <p role="status" className="mt-2 text-sm font-semibold landing-primary-text">{voiceMessage}</p>
        )}

        <p id="hero-search-note" className="mt-3 text-[13px] sm:text-[15px] font-semibold text-slate-700">
          {safety.underSearch}
        </p>
        <p className="mt-5 sm:mt-7 text-[15px] sm:text-[18px] font-bold landing-primary-text">{copy.positioning}</p>
        <p className="mt-1.5 text-[13px] sm:text-[15px] text-slate-700 max-w-2xl mx-auto">{copy.learnLine}</p>
        <p className="mt-2 text-[13px] sm:text-[15px] text-slate-600">{copy.principles}</p>
      </div>
    </section>
  );
}
