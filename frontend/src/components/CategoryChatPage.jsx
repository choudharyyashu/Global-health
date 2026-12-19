import React, { useState, useMemo, useEffect } from 'react';
import { useTx } from '../i18n/useTx';
import { ArrowLeft, Sparkles, Stethoscope } from 'lucide-react';
import LandingHeader from './landing/LandingHeader';
import LandingFooter from './landing/LandingFooter';
import LandingLibraryModal from './landing/LandingLibraryModal';
import FloatingHealthChatbot from './dashboard/FloatingHealthChatbot';
import CategoryMicroApp from './microapps/CategoryMicroApp';
import EmergencyStrip from './EmergencyStrip';
import PageShell from './PageShell';
import { NotFoundPage } from './InfoPages';
import { openHomeSearch } from '../utils/openHomeSearch';
import { getClientCategories } from './ExploreCategories';
import { PORTAL_CATEGORIES } from '../data/portalCategories';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../config/api';
import {
  LANDING_THEMES,
  getLandingThemeById,
  getSavedLandingThemeId,
  saveLandingThemeId,
  buildLandingThemeStyleVars,
} from '../config/landingThemes';
import './landing/landing.css';

// Other names people may use in a link.
const CATEGORY_ALIASES = {
  'health-schemes': 'health-schemes-india',
  schemes: 'health-schemes-india',
  research: 'my-research',
  'medical-research': 'my-research',
  'lab-tests': 'medicine-tests',
  nri: 'nri-health',
  'symptoms-diseases': 'symptoms',
  'ai-search': 'symptoms',
};

export default function CategoryChatPage({
  categoryId,
  initialCategory = null,
  onNavigate,
  onOpenDisclaimer,
  onOpenAgeGate
}) {
  const tx = useTx();
  const { t } = useLanguage();
  const { user } = useAuth();
  const [themeId, setThemeId] = useState(() => getSavedLandingThemeId());
  const [libraryModalOpen, setLibraryModalOpen] = useState(false);
  const [externalPrompt, setExternalPrompt] = useState(null);
  const [apiCategories, setApiCategories] = useState([]);
  const [apiChecked, setApiChecked] = useState(false);

  const activeTheme = useMemo(() => getLandingThemeById(themeId), [themeId]);
  const themeStyleVars = useMemo(() => buildLandingThemeStyleVars(activeTheme), [activeTheme]);

  const handleSelectTheme = (nextId) => {
    const valid = LANDING_THEMES.some((th) => th.id === nextId);
    if (!valid) return;
    setThemeId(nextId);
    saveLandingThemeId(nextId);
  };

  useEffect(() => {
    let cancelled = false;
    fetch(apiUrl('/api/categories'))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.success && Array.isArray(data.categories)) {
          setApiCategories(data.categories);
        }
      })
      .catch(() => { })
      .finally(() => !cancelled && setApiChecked(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const clientCategories = useMemo(() => getClientCategories(t), [t]);

  const resolvedCategory = useMemo(() => {
    const rawId = (categoryId || '').replace(/^\/+|\/+$/g, '').toLowerCase();
    const cleanId = CATEGORY_ALIASES[rawId] || rawId;
    const opened = initialCategory && String(initialCategory.id || '').toLowerCase() === cleanId ? initialCategory : null;
    const clientMatch = clientCategories.find(
      (c) => c.id.toLowerCase() === cleanId
    );
    const portalMatch = PORTAL_CATEGORIES.find(
      (c) => c.id.toLowerCase() === cleanId
    );
    const apiMatch = apiCategories.find(
      (c) => String(c.id || c.slug || '').toLowerCase() === cleanId
    );

    if (clientMatch) {
      return {
        ...(portalMatch || {}),
        ...clientMatch,
        name: opened?.title || clientMatch.title,
        title: opened?.title || clientMatch.title,
        description: clientMatch.desc || portalMatch?.description || ''
      };
    }

    if (portalMatch) {
      return {
        ...portalMatch,
        title: opened?.title || tx(portalMatch.name),
        desc: tx(portalMatch.description),
        badge: tx('Health topic'),
        tags: portalMatch.examplePrompt ? [tx(portalMatch.examplePrompt)] : [],
        bgColor: 'bg-[var(--landing-background,#FFF7F9)]',
        borderColor: portalMatch.borderColor || 'border-[var(--landing-border,#F5C4D0)]',
        textColor: portalMatch.textColor || 'text-[var(--landing-primary,#B5123B)]',
        iconColor: portalMatch.textColor || 'text-[var(--landing-primary,#B5123B)]',
        icon: Stethoscope
      };
    }

    // Topics listed under a main topic, such as My Sleep under My Personal Health.
    const parent = clientCategories.find((c) => c.subItems?.some((sub) => sub.id === cleanId));
    const subMatch = parent && {
      id: cleanId,
      title: parent.subItems.find((sub) => sub.id === cleanId).title,
      badge: parent.title,
      icon: parent.icon,
    };

    const customSource = apiMatch || subMatch || opened;
    if (customSource) {
      return {
        ...customSource,
        id: customSource.id || cleanId || 'symptoms',
        title: customSource.title || customSource.name || tx("Health topic"),
        name: customSource.name || customSource.title || tx("Health topic"),
        desc: customSource.desc || customSource.description || '',
        badge: customSource.badge || tx("Health topic"),
        tags: customSource.tags || [],
        bgColor: customSource.bgColor || 'bg-[var(--landing-background,#FFF7F9)]',
        borderColor: customSource.borderColor || 'border-[var(--landing-border,#F5C4D0)]',
        textColor: customSource.textColor || 'text-[var(--landing-primary,#B5123B)]',
        iconColor: customSource.iconColor || 'text-[var(--landing-primary,#B5123B)]',
        icon: customSource.icon || Stethoscope
      };
    }

    return null;
  }, [categoryId, initialCategory, clientCategories, apiCategories]);

  const categoryQuickPrompts = useMemo(() => {
    const prompts = [];
    if (!resolvedCategory) return prompts;
    if (resolvedCategory.examplePrompt) {
      prompts.push(tx(resolvedCategory.examplePrompt));
    }
    if (Array.isArray(resolvedCategory.tags)) {
      resolvedCategory.tags.forEach((tag) => {
        if (tx(tag) === prompts[0]) return;
        prompts.push(tx('Tell me about {x}', { x: tx(tag) }));
      });
    }
    return prompts;
  }, [resolvedCategory]);

  if (!resolvedCategory) {
    return (
      <PageShell onNavigate={onNavigate} onOpenDisclaimer={onOpenDisclaimer} onOpenAgeGate={onOpenAgeGate}>
        {apiChecked && <NotFoundPage onNavigate={onNavigate} message={tx("This health topic does not exist or has moved.")} />}
      </PageShell>
    );
  }

  const Icon = resolvedCategory.icon || Stethoscope;

  const handleTopicClick = (promptText) => {
    setLibraryModalOpen(false);
    if (promptText && promptText.trim()) {
      setExternalPrompt({ text: promptText, nonce: Date.now() });
    }
    const chatEl = document.getElementById('category-ai-chat');
    if (chatEl) {
      const top = Math.max(0, chatEl.getBoundingClientRect().top + window.scrollY - 96);
      window.scrollTo({ top, behavior: 'smooth' });
      setTimeout(() => {
        const input = chatEl.querySelector('input[type="text"], textarea');
        if (input) input.focus({ preventScroll: true });
      }, 250);
    }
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

  return (
    <div
      className="landing-page-root min-h-screen w-full overflow-x-clip text-slate-900 font-sans flex flex-col transition-colors duration-200"
      data-landing-theme={activeTheme.id}
      style={themeStyleVars}
    >
      <LandingHeader
        activeThemeId={activeTheme.id}
        onSelectTheme={handleSelectTheme}
        onNavigate={onNavigate}
        initialActiveNav={resolvedCategory.id === 'symptoms' ? 'health-search' : 'health-library'}
        onHomeClick={() => onNavigate('/')}
        onHealthSearch={() => openHomeSearch(onNavigate)}
        onOpenLibrary={() => setLibraryModalOpen(true)}
        onFocusSearch={() => handleTopicClick('')}
        onScrollToSection={handleScrollToSection}
      />

      <main className="flex-1">
        <EmergencyStrip />
        {/* Dynamic Category Banner */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-7 pt-5 sm:pt-7 pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border text-xs sm:text-sm font-bold shadow-2xs transition-colors cursor-pointer hover:bg-slate-50"
              style={{
                borderColor: 'var(--landing-border)',
                color: 'var(--landing-primary)',
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{tx('Back to Categories')}</span>
            </button>

            <span className="text-xs font-semibold text-slate-500">
              {t('categories', 'title', 'Explore by Category')} /{' '}
              <span className="font-bold text-slate-800">{resolvedCategory.title}</span>
            </span>
          </div>

          <div
            className="rounded-[24px] sm:rounded-[28px] border p-5 sm:p-7 shadow-2xs"
            style={{
              borderColor: 'var(--landing-border)',
              background: 'linear-gradient(120deg, var(--landing-secondary) 0%, var(--landing-background) 100%)',
            }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-white border flex items-center justify-center shrink-0 shadow-xs"
                  style={{
                    borderColor: 'var(--landing-border)',
                    color: 'var(--landing-primary)',
                  }}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h1 className="text-lg sm:text-2xl font-black tracking-tight landing-primary-text">
                      {resolvedCategory.title}
                    </h1>
                    {resolvedCategory.badge && (
                      <span
                        className="text-[11px] sm:text-xs font-black px-2.5 py-0.5 rounded-full text-white shadow-2xs"
                        style={{ background: 'var(--landing-cta-gradient)' }}
                      >
                        {resolvedCategory.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl">
                    {resolvedCategory.desc || resolvedCategory.description}
                  </p>
                </div>
              </div>

              {/* Dynamic Topic Chips for Instant Card-Specific Chat */}
              {resolvedCategory.tags && resolvedCategory.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 mr-1">
                    <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--landing-primary)' }} />
                    {tx("Topics:")}
                  </span>
                  {resolvedCategory.tags.map((tag) => (
                    <button
                      key={tx(tag)}
                      type="button"
                      onClick={() => handleTopicClick(tx('Tell me about {x}', { x: tx(tag) }))}
                      className="px-2.5 py-1 rounded-full bg-white text-slate-700 border text-xs font-bold transition-colors cursor-pointer shadow-2xs hover:text-white"
                      style={{ borderColor: 'var(--landing-border)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--landing-primary)';
                        e.currentTarget.style.borderColor = 'var(--landing-primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.borderColor = 'var(--landing-border)';
                      }}
                    >
                      {tx(tag)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dynamic Category Switcher Strip */}
            <div
              id="category-switcher-strip"
              className="mt-4 pt-3 border-t flex items-center gap-1.5 overflow-x-auto no-scrollbar"
              style={{ borderColor: 'var(--landing-border)' }}
            >
              {clientCategories.map((cat) => {
                const isActive = cat.id === resolvedCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onNavigate(`/category/${cat.id}`)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${isActive
                      ? 'landing-nav-pill-active text-white'
                      : 'bg-white text-slate-700 border hover:bg-slate-50'
                      }`}
                    style={
                      !isActive
                        ? { borderColor: 'var(--landing-border)' }
                        : undefined
                    }
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Card-Specific Interactive Micro-App */}
        <section className="landing-microapp-scope max-w-[1200px] mx-auto px-4 sm:px-7 py-3">
          <CategoryMicroApp
            key={`microapp-${resolvedCategory.id}`}
            categoryId={resolvedCategory.id}
            category={resolvedCategory}
            onAskAI={handleTopicClick}
            onNavigateHome={() => onNavigate('/')}
          />
        </section>

        {/* Card-Specific Dynamic Chat Assistant */}
        <div id="category-ai-chat" className="landing-category-chat scroll-mt-24">
          <FloatingHealthChatbot
            key={resolvedCategory.id}
            inline={true}
            user={user}
            activeCategory={resolvedCategory}
            customQuickPrompts={categoryQuickPrompts}
            externalPrompt={externalPrompt}
          />
        </div>
      </main>

      <LandingFooter
        onOpenDisclaimer={onOpenDisclaimer}
        onOpenAgeGate={onOpenAgeGate}
        onNavigate={onNavigate}
      />

      <LandingLibraryModal
        isOpen={libraryModalOpen}
        onClose={() => setLibraryModalOpen(false)}
        onSelectCategory={(cat) => onNavigate(`/category/${cat?.id || 'symptoms'}`)}
      />
    </div>
  );
}
