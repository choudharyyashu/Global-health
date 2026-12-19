import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Mic,
  MicOff,
  ArrowRight,
  Stethoscope,
  FlaskConical,
  Cpu,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLandingCopy } from '../../i18n/landingTranslations';

export default function LandingHero({
  searchInputRef,
  onExploreConcern,
}) {
  const { currentLang } = useLanguage();
  const copy = getLandingCopy(currentLang);
  const [query, setQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const recognitionRef = useRef(null);
  const mobileInputRef = useRef(null);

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

  const focusActiveInput = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      mobileInputRef.current?.focus();
    } else {
      searchInputRef?.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchError('Please enter a health concern or symptom (for example: headache, fever, blood pressure) or use the microphone.');
      focusActiveInput();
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
      {/* Subtle ambient background glow on left */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-45"
        style={{ background: 'var(--landing-secondary)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-10 pt-3 pb-3.5 sm:pt-5 sm:pb-5 lg:py-0">
        {/* ================= MOBILE & TABLET COMPACT HERO (Matches Image 1) ================= */}
        <div className="lg:hidden space-y-2.5">
          <div className="flex items-start justify-between gap-2.5">
            {/* Left Text Area */}
            <div className="flex-1 min-w-0 pt-0.5">
              <h1 className="text-[23px] sm:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#171B2E]">
                <span className="block">{copy.heroLine1}</span>
                <span className="block landing-primary-text">{copy.heroLine2MobileA}</span>
                <span className="block landing-primary-text">{copy.heroLine2MobileB}</span>
              </h1>

              <p className="mt-1.5 text-[12px] sm:text-[15px] text-slate-700 font-medium leading-[1.35]">
                {copy.heroSub1}
                <br className="sm:hidden" /> {copy.heroSub2}
                <br className="sm:hidden" /> {copy.heroSub3}
              </p>

              {/* Experience Badge */}
              <div
                className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border shadow-2xs"
                style={{ borderColor: 'var(--landing-border)' }}
              >
                <Stethoscope
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: 'var(--landing-primary)' }}
                  strokeWidth={2}
                />
                <span className="text-[10.5px] sm:text-[12px] font-bold text-slate-800 leading-tight">
                  {copy.exp38}
                </span>
              </div>

              {/* Compact Science-Based & AI-Assisted indicators */}
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <FlaskConical className="w-3 h-3" style={{ color: 'var(--landing-primary)' }} />
                  {copy.scienceBased}
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1">
                  <Cpu className="w-3 h-3" style={{ color: 'var(--landing-primary)' }} />
                  {copy.aiAssisted}
                </span>
              </div>
            </div>

            {/* Right Doctor Portrait Integrated Inside Hero */}
            <div className="shrink-0 flex flex-col items-center w-[132px] sm:w-[210px]">
              <div
                className="relative w-full h-[142px] sm:h-[210px] rounded-2xl overflow-hidden shadow-md border border-white/80"
                style={{ background: 'var(--landing-hero-blob)' }}
              >
                <img
                  src="/assets/dr_pratap_hero_reference.jpg"
                  alt="Dr. Pratap Madhukar — Founder & Medical Editor"
                  className="w-full h-full object-cover object-[70%_10%] select-none"
                  loading="eager"
                />
              </div>
              <div
                className="relative z-10 -mt-3 px-2.5 py-0.5 rounded-full bg-white border shadow-sm text-center"
                style={{ borderColor: 'var(--landing-border)' }}
              >
                  <span className="block text-[10px] sm:text-[12px] font-extrabold landing-primary-text whitespace-nowrap">
                  {copy.doctorName}
                </span>
              </div>
            </div>
          </div>

          {/* Search Input + Full-width CTA directly below */}
          <form onSubmit={handleSubmit} className="space-y-2 pt-0.5">
            <div className="landing-search-shell flex items-center bg-white rounded-full px-3 py-1.5 min-h-[44px] sm:min-h-[50px]">
              <Search
                className="w-4.5 h-4.5 shrink-0 mr-2"
                style={{ color: 'var(--landing-primary)' }}
                strokeWidth={2.2}
              />
              <input
                ref={mobileInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (searchError) setSearchError('');
                }}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                aria-invalid={Boolean(searchError)}
                className="w-full bg-transparent text-[13px] sm:text-[14.5px] text-slate-900 placeholder-slate-500 font-medium outline-none"
              />
              <span className="h-5 w-px bg-slate-200 mx-1.5 shrink-0" aria-hidden="true" />
              <button
                type="button"
                onClick={handleVoiceSearch}
                aria-label={isListening ? 'Stop voice search' : 'Start voice search'}
                className={`p-1 rounded-full transition-colors cursor-pointer shrink-0 ${
                  isListening ? 'animate-pulse bg-rose-100' : 'hover:bg-slate-100'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" style={{ color: 'var(--landing-primary)' }} />
                ) : (
                  <Mic className="w-4 h-4" style={{ color: 'var(--landing-primary)' }} />
                )}
              </button>
            </div>

            <button
              type="submit"
              className="landing-cta-btn w-full rounded-full px-4 py-2.5 min-h-[42px] sm:min-h-[48px] text-white font-bold text-[13.5px] sm:text-[14.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{copy.exploreCta}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.4] shrink-0" />
            </button>
          </form>

          {searchError && (
            <p role="alert" className="text-xs font-semibold landing-primary-text px-2">
              {searchError}
            </p>
          )}
          {voiceMessage && (
            <p className="text-xs font-semibold landing-primary-text px-2">
              {voiceMessage}
            </p>
          )}
        </div>

        {/* ================= DESKTOP HERO ================= */}
        <div className="hidden lg:grid lg:grid-cols-12 items-center gap-6">
          {/* LEFT COLUMN: Badge, Headline, Trust Indicators, Search & CTA */}
          <div className="lg:col-span-6 xl:col-span-6 lg:py-10 xl:py-12 z-10">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full landing-badge-soft text-[12px] font-extrabold tracking-[0.06em] uppercase mb-4 shadow-2xs">
              {copy.badge}
            </div>

            <h1 className="text-[40px] xl:text-[56px] 2xl:text-[64px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#171B2E]">
              <span className="block">{copy.heroLine1}</span>
              <span className="block landing-primary-text">{copy.heroLine2}</span>
            </h1>

            <p className="mt-3.5 text-[18.5px] xl:text-[20px] text-slate-700 font-medium leading-snug max-w-2xl">
              {copy.heroSubtitle}
            </p>

            {/* Three Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-5 mb-6">
              <div className="flex items-center gap-2.5">
                <Stethoscope className="w-7 h-7 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.8} />
                <span className="text-[14.5px] font-bold text-slate-800 leading-tight max-w-[150px]">
                  {copy.exp38}
                </span>
              </div>

              <div className="h-8 w-px bg-slate-300/80" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                <FlaskConical className="w-7 h-7 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.8} />
                <span className="text-[14.5px] font-bold text-slate-800 leading-tight max-w-[85px]">
                  {copy.scienceBased}
                </span>
              </div>

              <div className="h-8 w-px bg-slate-300/80" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                <Cpu className="w-7 h-7 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.8} />
                <span className="text-[14.5px] font-bold text-slate-800 leading-tight max-w-[80px]">
                  {copy.aiAssisted}
                </span>
              </div>
            </div>

            {/* Search Bar + CTA Row */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col xl:flex-row items-stretch xl:items-center gap-3"
            >
              <div className="landing-search-shell flex-1 min-w-0 flex items-center bg-white rounded-full px-4 xl:px-5 py-2.5 xl:py-3 min-h-[54px] xl:min-h-[62px]">
                <Search
                  className="w-5.5 h-5.5 shrink-0 mr-3"
                  style={{ color: 'var(--landing-primary)' }}
                  strokeWidth={2.2}
                />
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
                  className="w-full bg-transparent text-[16.5px] text-slate-900 placeholder-slate-500 font-medium outline-none"
                />
                <span className="h-7 w-px bg-slate-200 mx-2.5 shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  aria-label={isListening ? 'Stop voice search' : 'Start voice search'}
                  title={isListening ? 'Listening... click to stop' : 'Voice search'}
                  className={`p-2 rounded-full transition-colors cursor-pointer shrink-0 ${
                    isListening ? 'animate-pulse bg-rose-100' : 'hover:bg-slate-100'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-5.5 h-5.5" style={{ color: 'var(--landing-primary)' }} />
                  ) : (
                    <Mic className="w-5.5 h-5.5" style={{ color: 'var(--landing-primary)' }} />
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="landing-cta-btn rounded-full px-7 py-3.5 min-h-[62px] text-white font-bold text-[15.5px] xl:text-[16px] leading-tight flex items-center justify-center gap-2.5 cursor-pointer shrink-0"
              >
                <span className="text-left">
                  {copy.exploreCtaLine1}
                  <span className="block"> {copy.exploreCtaLine2}</span>
                </span>
                <ArrowRight className="w-5 h-5 stroke-[2.4] shrink-0" />
              </button>
            </form>

            {searchError && (
              <p role="alert" className="mt-2.5 text-[14px] font-semibold landing-primary-text pl-5">
                {searchError}
              </p>
            )}

            {voiceMessage && (
              <p className="mt-2 text-xs font-semibold landing-primary-text pl-5">
                {voiceMessage}
              </p>
            )}
          </div>

          {/* RIGHT COLUMN: Exact Original Reference Doctor Image + Blue/Red Arc/ECG + Doctor Info Card */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex flex-col items-end justify-end self-stretch">
            <div className="relative w-full h-full flex flex-col items-center justify-end">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src="/assets/dr_pratap_hero_reference.jpg"
                  alt="Dr. Pratap Madhukar — Founder & Medical Editor"
                  className="w-full h-full block object-cover object-left-top select-none"
                  style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 96%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 96%, transparent 100%)',
                  }}
                  loading="eager"
                />
              </div>

              {/* Doctor Information Card */}
              <div
                className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 bg-white/95 backdrop-blur-md rounded-2xl px-6 xl:px-9 py-3 xl:py-3.5 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.22)] border text-center w-[min(340px,92%)]"
                style={{ borderColor: 'var(--landing-border)' }}
              >
                <h2 className="text-[22px] font-extrabold tracking-tight landing-primary-text leading-tight">
                  {copy.doctorName}
                </h2>
                <p className="text-[14px] font-semibold text-slate-700 mt-0.5">
                  {copy.doctorRole}
                </p>
                <div
                  className="mt-2 inline-flex items-center justify-center px-4 py-1 rounded-full text-white text-[12px] font-extrabold shadow-xs"
                  style={{ background: 'var(--landing-cta-gradient)' }}
                >
                  {copy.exp38}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
