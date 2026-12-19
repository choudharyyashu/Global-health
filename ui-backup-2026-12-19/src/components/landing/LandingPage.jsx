import React, { useState, useRef, useMemo } from 'react';
import {
  LANDING_THEMES,
  getLandingThemeById,
  getSavedLandingThemeId,
  saveLandingThemeId,
  buildLandingThemeStyleVars,
} from '../../config/landingThemes';
import { useAuth } from '../../context/AuthContext';
import LandingHeader from './LandingHeader';
import LandingHero from './LandingHero';
import LandingExploreHealth from './LandingExploreHealth';
import LandingLowerSections from './LandingLowerSections';
import FloatingHealthChatbot from '../dashboard/FloatingHealthChatbot';
import { MessageCircle, X, Search, BookOpen, UserCheck, LifeBuoy } from 'lucide-react';
import { COMPANY_INFO } from '../../config/company';
import './landing.css';

export default function LandingPage({
  onNavigate,
  onSelectCategory,
  onOpenDisclaimer,
  onOpenAgeGate,
}) {
  const { user } = useAuth();
  const [themeId, setThemeId] = useState(() => getSavedLandingThemeId());
  const [libraryModalOpen, setLibraryModalOpen] = useState(false);
  const [showInlineSearch, setShowInlineSearch] = useState(false);
  const [inlinePrompt, setInlinePrompt] = useState(null);
  const [whatsappHelpOpen, setWhatsappHelpOpen] = useState(false);

  const searchInputRef = useRef(null);

  const activeTheme = useMemo(() => getLandingThemeById(themeId), [themeId]);
  const themeStyleVars = useMemo(() => buildLandingThemeStyleVars(activeTheme), [activeTheme]);

  const handleSelectTheme = (nextId) => {
    const valid = LANDING_THEMES.some((th) => th.id === nextId);
    if (!valid) return;
    setThemeId(nextId);
    saveLandingThemeId(nextId);
  };

  const handleFocusSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 280);
  };

  const handleScrollToSection = (sectionId) => {
    setLibraryModalOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96);
      window.scrollTo({ top, behavior: 'smooth' });
      el.classList.add('ring-2', 'ring-offset-4', 'rounded-2xl');
      el.style.setProperty('--tw-ring-color', 'var(--landing-primary)');
      setTimeout(() => {
        el.classList.remove('ring-2', 'ring-offset-4', 'rounded-2xl');
      }, 1400);
    }
  };

  const openInlineAISearch = (concernText = '') => {
    setShowInlineSearch(true);
    if (concernText && concernText.trim()) {
      setInlinePrompt({ text: concernText.trim(), nonce: Date.now() });
    }
    setTimeout(() => {
      const el = document.getElementById('landing-inline-search-chat');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input[type="text"], textarea');
        if (input && !concernText) {
          input.focus({ preventScroll: true });
        }
      }
    }, 100);
  };

  const handleOpenHealthSearchPage = () => {
    handleScrollToSection('explore-health');
  };

  return (
    <div
      className="landing-page-root w-full overflow-x-clip font-sans transition-colors duration-200"
      data-landing-theme={activeTheme.id}
      style={themeStyleVars}
    >
      <LandingHeader
        activeThemeId={activeTheme.id}
        onSelectTheme={handleSelectTheme}
        onNavigate={onNavigate}
        onHealthSearch={handleOpenHealthSearchPage}
        onOpenLibrary={() => setLibraryModalOpen(true)}
        onFocusSearch={handleFocusSearch}
        onScrollToSection={handleScrollToSection}
      />

      <main>
        <LandingHero
          searchInputRef={searchInputRef}
          onExploreConcern={(concernText) => openInlineAISearch(concernText)}
        />

        {/* Inline AI Health Search Chatboard (opens when submitting hero search or clicking AI Health Search) */}
        {showInlineSearch && (
          <section
            id="landing-inline-search-chat"
            className="max-w-3xl mx-auto px-3.5 sm:px-6 pt-5 pb-1 animate-fadeIn"
          >
            <FloatingHealthChatbot
              inline={true}
              compact={true}
              user={user}
              activeCategory={{
                id: 'symptoms',
                name: 'AI Health Search',
                title: 'AI Health Search',
                description:
                  'Ask your health questions in simple words for doctor-curated educational guidance.',
              }}
              externalPrompt={inlinePrompt}
              onClose={() => setShowInlineSearch(false)}
            />
          </section>
        )}

        <LandingExploreHealth
          onSelectCategory={onSelectCategory}
          onOpenInlineSearch={() => openInlineAISearch('')}
          libraryModalOpen={libraryModalOpen}
          onOpenLibraryModal={() => setLibraryModalOpen(true)}
          onCloseLibraryModal={() => setLibraryModalOpen(false)}
        />

        <LandingLowerSections
          onSelectCategory={onSelectCategory}
          onOpenDisclaimer={onOpenDisclaimer}
          onOpenAgeGate={onOpenAgeGate}
          onNavigate={onNavigate}
          onFocusSearch={handleFocusSearch}
          onOpenLibrary={() => setLibraryModalOpen(true)}
          user={user}
        />
      </main>

      {/* Corner Help / WhatsApp Support Widget (4-Option Help Menu, opens on click) */}
      <div className="fixed bottom-20 md:bottom-5 left-4 z-40">
        {whatsappHelpOpen && (
          <div
            className="mb-2.5 w-72 bg-white rounded-2xl border shadow-xl p-3.5 space-y-2 animate-fadeIn"
            style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
          >
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}>
              <span className="text-xs font-extrabold text-slate-900">Health2App™ Help Center</span>
              <button
                type="button"
                onClick={() => setWhatsappHelpOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Close help menu"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1.5 text-xs">
              <button
                type="button"
                onClick={() => { setWhatsappHelpOpen(false); handleFocusSearch(); }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>Search Health Information</span>
              </button>
              <button
                type="button"
                onClick={() => { setWhatsappHelpOpen(false); setLibraryModalOpen(true); }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>View Health Library</span>
              </button>
              <button
                type="button"
                onClick={() => { setWhatsappHelpOpen(false); onNavigate('/login'); }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>Account &amp; Sign In</span>
              </button>
              <a
                href={`mailto:${COMPANY_INFO.supportEmail}?subject=Health2App%20Technical%20Support`}
                onClick={() => setWhatsappHelpOpen(false)}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-slate-700"
              >
                <LifeBuoy className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>Technical Help ({COMPANY_INFO.supportEmail})</span>
              </a>
            </div>
            <p className="text-[10px] text-slate-500 border-t pt-2 leading-snug" style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}>
              Not an emergency or medical consultation service. Official WhatsApp Business chat number pending.
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setWhatsappHelpOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold shadow-lg transition-all cursor-pointer"
          aria-label="WhatsApp & Help Support"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Support</span>
        </button>
      </div>
    </div>
  );
}
