import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import MinimalSidebar from './dashboard/MinimalSidebar';
import WorkspaceTopBar from './dashboard/WorkspaceTopBar';
import CategoryMicroApp from './microapps/CategoryMicroApp';
import MinimalLibraryView from './dashboard/MinimalLibraryView';
import HelpModal from './dashboard/HelpModal';
import ProfileSettingsModal from './dashboard/ProfileSettingsModal';
import FloatingHealthChatbot from './dashboard/FloatingHealthChatbot';
import { getClientCategories } from './ExploreCategories';
import { EXPLORE_CARDS, RESEARCH_CARD } from './landing/LandingExploreHealth';
import EmergencyStrip from './EmergencyStrip';
import { PRIVACY_CENTRE_COPY } from '../i18n/privacyCentreCopy';
import { getSafetyCopy } from '../i18n/safetyCopy';
import { userPortalStorage } from '../services/userPortalStorage';
import { getLandingCopy } from '../i18n/landingTranslations';
import {
  getLandingThemeById,
  getSavedLandingThemeId,
  buildLandingThemeStyleVars,
} from '../config/landingThemes';
import './landing/landing.css';
import {
  Mic,
  ArrowLeft,
  ArrowRight,
  Lock,
  Check,
  BookOpen,
  Stethoscope,
  Brain,
  Pill,
  FlaskConical,
  Globe,
  ShieldCheck
} from 'lucide-react';

export default function UserDashboard({ onNavigate, initialSymptom = '', initialCategory = null }) {
  const { user, logout } = useAuth();
  const { isDark } = useTheme();
  const mainRef = useRef(null);
  const { t, currentLang } = useLanguage();
  const landingCopy = getLandingCopy(currentLang);
  const safety = getSafetyCopy(currentLang);
  const privacyCopy = PRIVACY_CENTRE_COPY[currentLang] || PRIVACY_CENTRE_COPY.EN;
  const activeLandingTheme = getLandingThemeById(getSavedLandingThemeId());
  const landingThemeVars = buildLandingThemeStyleVars(activeLandingTheme);

  const dashboardCategories = getClientCategories(t).map((cat) => ({
    ...cat,
    name: cat.title,
    description: cat.desc,
    dotColor: cat.isMain ? 'bg-[#B5123B]' : 'bg-[#E11D48]'
  }));

  const getCategoryName = (cat) => {
    if (!cat) return '';
    return cat.title || t('categoryNames', cat.id, cat.name);
  };

  // Auth gate: require an authenticated user or admin session (no guest bypass)
  const isAuth = Boolean(user && (user.role === 'user' || user.role === 'admin'));
  const effectiveUser = isAuth ? user : null;

  // Category state (Default: null for General Guidance; set only when user clicks a category)
  const [activeCategory, setActiveCategory] = useState(initialCategory || null);
  const [chatSessionId, setChatSessionId] = useState(0);

  // View state: 'workspace' | 'library'
  const [activeView, setActiveView] = useState('workspace');

  // User input prompt state
  const [promptText, setPromptText] = useState(initialSymptom || '');
  const [externalPrompt, setExternalPrompt] = useState(
    initialSymptom ? { text: initialSymptom, nonce: 'init' } : null
  );
  const [isListening, setIsListening] = useState(false);

  // Modal states
  const [helpOpen, setHelpOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Saved reports & conversations from storage
  const [reports, setReports] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [restoredMessages, setRestoredMessages] = useState(null);
  const [portalError, setPortalError] = useState('');

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialSymptom && initialSymptom.trim()) {
      setPromptText(initialSymptom);
    }
  }, [initialSymptom]);

  useEffect(() => {
    if (effectiveUser?.email) {
      setReports(userPortalStorage.getReports(effectiveUser.email));
      setConversations(userPortalStorage.getConversations(effectiveUser.email));
      userPortalStorage.fetchFromBackend(effectiveUser.email).then(({ conversations: remoteConvs, reports: remoteReps }) => {
        if (remoteConvs) setConversations(remoteConvs);
        if (remoteReps) setReports(remoteReps);
      });
    }
  }, [effectiveUser?.email]);

  const handleLogout = () => {
    logout();
    if (onNavigate) {
      onNavigate('/login');
    } else {
      window.location.pathname = '/login';
    }
  };

  const handleNavigateHome = () => {
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.location.pathname = '/';
    }
  };

  // Helper to sync dashboard state with URL query params without creating new routes
  const syncDashboardUrl = (view, category) => {
    try {
      const params = new URLSearchParams();
      if (view === 'library') {
        params.set('view', 'library');
      } else if (category?.id) {
        params.set('category', category.id);
      }
      const query = params.toString();
      const targetUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (targetUrl !== currentUrl) {
        window.history.pushState({}, '', targetUrl);
      }
    } catch {
      // ignore history errors
    }
  };

  useEffect(() => {
    const syncFromUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const viewParam = params.get('view');
        const catParam = params.get('category');
        if (viewParam === 'library') {
          setActiveView('library');
        } else if (catParam) {
          const matched = dashboardCategories.find((c) => c.id === catParam) || null;
          setActiveCategory(matched);
          setActiveView('workspace');
        } else {
          setActiveCategory(null);
          setActiveView('workspace');
        }
      } catch {
        // ignore URL parse errors
      }
    };

    if (!initialCategory && window.location.search) {
      syncFromUrl();
    }

    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // Select a category from the categories list
  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    setActiveView('workspace');
    syncDashboardUrl('workspace', cat);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // "+ New Assessment Chat" CTA handler - resets category and starts a fresh chat session
  const handleNewChat = () => {
    setActiveCategory(null);
    setActiveView('workspace');
    syncDashboardUrl('workspace', null);
    setPromptText('');
    setExternalPrompt(null);
    setActiveConversationId(null);
    setRestoredMessages(null);
    setPortalError('');
    setChatSessionId((prev) => prev + 1);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const chatInput = document.querySelector('#dashboard-clinical-chat textarea, #dashboard-clinical-chat input[type="text"]');
      if (chatInput) {
        chatInput.focus();
      }
    }, 60);
  };

  const focusChat = () => {
    const chat = document.getElementById('dashboard-clinical-chat');
    chat?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    chat?.querySelector('textarea, input[type="text"]')?.focus({ preventScroll: true });
  };

  // Voice dictation
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice dictation is supported in modern Chrome and Edge browsers.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = { HI: 'hi-IN', MR: 'mr-IN', GU: 'gu-IN' }[currentLang] || 'en-IN';
    recognition.interimResults = false;

    setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setPromptText(prev => prev ? `${prev} ${transcript}` : transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  // Save report to library
  const handleSaveReport = (report) => {
    setPortalError('');
    const updated = userPortalStorage.saveReport(
      effectiveUser?.email,
      report,
      (err) => setPortalError(err)
    );
    setReports(updated);
  };

  const handleDeleteReport = (reportId) => {
    if (!window.confirm('Delete this saved summary?')) return;
    setPortalError('');
    const updated = userPortalStorage.deleteReport(effectiveUser?.email, reportId, (err) => setPortalError(err));
    setReports(updated);
  };

  const handleDeleteConversation = (convId) => {
    if (!window.confirm('Delete this saved chat?')) return;
    setPortalError('');
    const updated = userPortalStorage.deleteConversation(effectiveUser?.email, convId, (err) => setPortalError(err));
    setConversations(updated);
    if (activeConversationId === convId) {
      setActiveConversationId(null);
      setRestoredMessages(null);
    }
  };

  const handleRenameConversation = (convId, newTitle) => {
    const clean = String(newTitle || '').trim();
    if (!clean) return;
    setPortalError('');
    const updated = userPortalStorage.renameConversation(effectiveUser?.email, convId, clean, (err) => setPortalError(err));
    setConversations(updated);
  };

  // Open past conversation and restore full message history
  const handleOpenConversation = (convId) => {
    const found = conversations.find(c => c.id === convId);
    if (found) {
      setActiveConversationId(found.id);
      setRestoredMessages(Array.isArray(found.messages) && found.messages.length > 0 ? found.messages : null);
      setPromptText(found.title || '');
      setChatSessionId((prev) => prev + 1);
      setActiveView('workspace');
    }
  };

  // Route protection
  if (!isAuth) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center space-y-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto border"
            style={{
              backgroundColor: 'var(--landing-secondary, #FCE8EE)',
              color: 'var(--landing-primary, #B5123B)',
              borderColor: 'var(--landing-border, #F5C4D0)',
            }}
          >
            <Lock className="w-5 h-5 stroke-[2.2]" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Sign In Required</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Please sign in to access your personal Health2App™ workspace.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate ? onNavigate('/login') : (window.location.pathname = '/login')}
              className="w-full py-2.5 px-4 rounded-xl text-white font-semibold text-xs shadow-xs transition-all hover:brightness-105 cursor-pointer"
              style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
            >
              Sign In to Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-screen h-[100dvh] w-full max-w-full overflow-hidden font-sans flex antialiased text-slate-900 transition-colors duration-300"
      style={{
        ...landingThemeVars,
        backgroundColor: isDark ? '#080D1A' : 'var(--landing-background, #FFF7F9)',
      }}
    >

      {/* 1. Left Sidebar (260px fixed, clean & structured) */}
      <MinimalSidebar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onNewChat={handleNewChat}
        onOpenLibrary={() => {
          setActiveView('library');
          syncDashboardUrl('library', null);
          mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        activeView={activeView}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        user={effectiveUser}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
        onNavigateHome={handleNavigateHome}
      />

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 flex flex-col h-full min-w-0 w-full max-w-full overflow-hidden lg:pl-[260px]">

        {/* Minimalist Top Bar with Ink-Bleed Theme Toggle */}
        <WorkspaceTopBar
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onOpenHelp={() => setHelpOpen(true)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          activeView={activeView}
          user={effectiveUser}
          onOpenProfile={() => setProfileOpen(true)}
          onLogout={handleLogout}
        />

        {/* Dynamic Main View */}
        <main ref={mainRef} className="flex-1 w-full max-w-full p-2.5 xs:p-3 sm:p-6 lg:p-8 pb-24 sm:pb-24 overflow-y-auto overflow-x-hidden">

          {activeView === 'library' ? (
            /* LIBRARY VIEW */
            <MinimalLibraryView
              reports={reports}
              conversations={conversations}
              onOpenConversation={handleOpenConversation}
              onDeleteReport={handleDeleteReport}
              onDeleteConversation={handleDeleteConversation}
              onRenameConversation={handleRenameConversation}
            />
          ) : (
            /* MAIN CENTERED HEALTH WORKSPACE - Clean Prototype Layout */
            <div className="max-w-[1200px] w-full mx-auto space-y-6 py-1 xs:py-2 sm:py-4 overflow-hidden">

              {activeCategory ? (
                <>
                  {/* Focused Category Header Banner */}
                  <section
                    style={{
                      background: isDark ? '#0F1C36' : 'linear-gradient(120deg, var(--landing-secondary, #FCE8EE) 0%, var(--landing-background, #FFF7F9) 100%)',
                      borderColor: isDark ? '#1e293b' : 'var(--landing-border, #F5C4D0)',
                    }}
                    className="rounded-[28px] border p-5 sm:p-8 shadow-2xs transition-colors duration-300"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <button
                        type="button"
                        onClick={() => handleSelectCategory(null)}
                        style={{
                          borderColor: isDark ? '#334155' : 'var(--landing-border, #F5C4D0)',
                          color: isDark ? '#fda4af' : 'var(--landing-primary, #B5123B)',
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0B132B] border text-xs font-bold shadow-2xs hover:opacity-90 transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{t('dashboard', 'allCategories', 'All Categories (General Guidance)')}</span>
                      </button>
                      {activeCategory.badge && (
                        <span
                          className="text-[11px] sm:text-xs font-black px-2.5 py-0.5 rounded-full text-white shadow-2xs"
                          style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                        >
                          {activeCategory.badge}
                        </span>
                      )}
                    </div>
                    <h1
                      style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight dark:text-white"
                    >
                      {getCategoryName(activeCategory)}
                    </h1>
                    {(activeCategory.desc || activeCategory.description) && (
                      <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 max-w-2xl font-medium mt-1.5">
                        {activeCategory.desc || activeCategory.description}
                      </p>
                    )}
                  </section>

                  {/* Category-Specific Interactive Micro-App */}
                  <div className="landing-microapp-scope">
                    <CategoryMicroApp
                      categoryId={activeCategory.id}
                      category={activeCategory}
                      onAskAI={(prompt) => {
                        if (!prompt) return;
                        setPromptText(prompt);
                        setExternalPrompt({ text: prompt, nonce: Date.now() });
                        document.getElementById('dashboard-clinical-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      onNavigateHome={() => handleSelectCategory(null)}
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Hero Card matching Client Reference */}
                  <section
                    style={{
                      background: isDark ? '#0F1C36' : 'linear-gradient(120deg, var(--landing-secondary, #FCE8EE) 0%, var(--landing-background, #FFF7F9) 100%)',
                      borderColor: isDark ? '#1e293b' : 'var(--landing-border, #F5C4D0)',
                    }}
                    className="rounded-[28px] border p-5 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center shadow-2xs transition-colors duration-300"
                  >
                    <div className="lg:col-span-8 space-y-4">
                      <span
                        style={{ color: isDark ? '#fda4af' : 'var(--landing-primary, #B5123B)' }}
                        className="inline-block text-[11px] font-extrabold uppercase tracking-[0.16em]"
                      >
                        {landingCopy.badge}
                      </span>
                      <h1 className="text-3xl sm:text-[42px] font-extrabold tracking-tight leading-[1.1] text-[#171B2E] dark:text-white">
                        {landingCopy.heroLine1}<br /><span style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined} className="dark:text-rose-400">{landingCopy.heroLine2}</span>
                      </h1>
                      <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 max-w-xl font-medium">
                        {landingCopy.heroSubtitle}
                      </p>

                      {/* Search Box */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!promptText.trim()) return;
                          setExternalPrompt({ text: promptText.trim(), nonce: Date.now() });
                          document.getElementById('dashboard-clinical-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        style={{ borderColor: isDark ? '#334155' : 'var(--landing-border, #F5C4D0)' }}
                        className="flex items-center gap-1.5 bg-white dark:bg-[#0B132B] border rounded-2xl p-1.5 shadow-2xs"
                      >
                        <input
                          type="text"
                          value={promptText}
                          onChange={(e) => setPromptText(e.target.value)}
                          placeholder={landingCopy.searchPlaceholder}
                          aria-label={landingCopy.searchPlaceholder}
                          className="flex-1 min-w-0 px-2 sm:px-3 py-2.5 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleVoiceInput}
                          aria-label="Voice search"
                          style={!isDark ? { backgroundColor: 'var(--landing-secondary, #FCE8EE)', color: 'var(--landing-primary, #B5123B)' } : undefined}
                          className={`p-2.5 rounded-xl transition-colors cursor-pointer shrink-0 ${isListening ? 'animate-pulse bg-rose-100 text-rose-600' : 'dark:bg-slate-800 dark:text-slate-200'}`}
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                        <button
                          type="submit"
                          style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                          className="px-3.5 sm:px-5 py-2.5 rounded-xl text-white font-bold text-xs sm:text-sm hover:brightness-105 transition-all cursor-pointer shrink-0"
                        >
                          {landingCopy.exploreBtn || 'Explore'}
                        </button>
                      </form>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{safety.underSearch}</p>

                      {/* 6 Quick Topic Chips */}
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        {['Hair fall', 'PCOS', 'Diabetes', 'Knee pain', 'Sleep', 'Weight'].map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => {
                              setPromptText(chip);
                              setExternalPrompt({ text: chip, nonce: Date.now() });
                              document.getElementById('dashboard-clinical-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                            style={{
                              color: isDark ? '#e2e8f0' : 'var(--landing-primary, #B5123B)',
                              borderColor: isDark ? '#334155' : 'var(--landing-border, #F5C4D0)',
                            }}
                            className="px-3 py-1.5 rounded-full bg-white dark:bg-[#0B132B] border text-xs font-semibold hover:opacity-90 transition-all cursor-pointer"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Privacy card */}
                    <div className="lg:col-span-4 flex flex-col items-center text-center p-5 sm:p-6 rounded-[24px] bg-white/85 dark:bg-[#0B132B]/70 border border-white dark:border-slate-800 shadow-2xs">
                      <ShieldCheck className="w-10 h-10" style={{ color: 'var(--landing-primary, #B5123B)' }} strokeWidth={1.7} aria-hidden="true" />
                      <h3 className="text-base font-extrabold text-[#171B2E] dark:text-white mt-2">{privacyCopy.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{privacyCopy.tagline}</p>
                      <button
                        type="button"
                        onClick={() => onNavigate('/privacy-centre')}
                        className="mt-4 min-h-[44px] px-5 rounded-full border bg-white text-sm font-bold cursor-pointer hover:bg-slate-50"
                        style={{ borderColor: 'var(--landing-primary, #B5123B)', color: 'var(--landing-primary, #B5123B)' }}
                      >
                        {privacyCopy.open}
                      </button>
                    </div>
                  </section>

                  {/* Explore your health 8-Card Grid (matching Landing Page icons & card style) */}
                  <section className="space-y-3.5">
                    <h2
                      className="text-xl sm:text-2xl font-extrabold tracking-tight dark:text-white"
                      style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
                    >
                      {landingCopy.exploreHeading}
                    </h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3.5">
                      {[...EXPLORE_CARDS, RESEARCH_CARD].map((card) => {
                        const localized = landingCopy.cards?.[card.id] || card;
                        const isResearch = card.id === RESEARCH_CARD.id;
                        return (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() =>
                              card.action === 'ai-search'
                                ? focusChat()
                                : handleSelectCategory(dashboardCategories.find((c) => c.id === card.categoryId) || null)
                            }
                            className={`text-left p-2.5 sm:px-4 sm:py-3.5 min-h-[76px] sm:min-h-[100px] rounded-[18px] border transition-all cursor-pointer flex items-center gap-2 sm:gap-3 shadow-2xs hover:shadow-md ${
                              isResearch ? 'col-span-2 lg:col-span-4 sm:min-h-[76px]' : ''
                            } ${isDark ? 'bg-[#0F1C36] border-slate-800' : isResearch ? 'bg-white' : `bg-gradient-to-br ${card.bgClass}`}`}
                            style={isResearch && !isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
                          >
                            {card.Icon ? (
                              <card.Icon className="w-9 h-9 sm:w-12 sm:h-12 shrink-0" style={{ color: card.arrowBg }} strokeWidth={1.7} aria-hidden="true" />
                            ) : (
                              <img
                                src={card.iconSrc || '/assets/icons/08_My_Medical_Research.png'}
                                alt=""
                                className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                                style={{ mixBlendMode: isDark ? 'normal' : 'multiply', clipPath: card.iconClip || 'inset(2% 2% 2% 10%)' }}
                                loading="lazy"
                              />
                            )}
                            <span className="min-w-0">
                              <span className="block text-[13px] sm:text-[15px] font-extrabold text-[#171B2E] dark:text-white leading-snug break-words">{localized.title}</span>
                              <span className="hidden sm:block text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">{localized.subtitle}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* 3-Item Trust Bar */}
                  <div
                    className="flex flex-wrap items-center justify-around gap-3 px-4 py-4 rounded-2xl bg-white dark:bg-[#0F1C36] border text-xs sm:text-sm font-bold shadow-2xs"
                    style={{
                      borderColor: isDark ? '#1e293b' : 'var(--landing-border, #F5C4D0)',
                      color: isDark ? '#fda4af' : 'var(--landing-primary, #B5123B)',
                    }}
                  >
                    <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> {landingCopy.trust1}</span>
                    <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> {landingCopy.scienceBased}</span>
                    <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> {landingCopy.aiAssisted}</span>
                  </div>
                </>
              )}

              <EmergencyStrip />

              {/* Chat */}
              {portalError && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium flex items-center justify-between">
                  <span>{portalError}</span>
                  <button type="button" onClick={() => setPortalError('')} className="text-amber-700 font-bold ml-2 cursor-pointer">×</button>
                </div>
              )}
              <div id="dashboard-clinical-chat" className="w-full">
                <FloatingHealthChatbot
                  key={`dashboard-chat-${activeCategory?.id || 'symptoms'}-${chatSessionId}`}
                  inline={true}
                  compact={true}
                  user={effectiveUser}
                  initialMessages={restoredMessages}
                  activeCategory={
                    activeCategory || {
                      id: 'symptoms',
                      title: 'My Symptoms',
                      name: 'My Symptoms',
                      desc: 'Learn about common symptoms and warning signs.',
                      isMain: true
                    }
                  }
                  externalPrompt={externalPrompt}
                  onSaveReport={handleSaveReport}
                  onMessagesChange={(msgs) => {
                    const userMsgs = msgs.filter((m) => m.sender === 'user');
                    if (userMsgs.length === 0) return;
                    if (userPortalStorage.getSettings(effectiveUser?.email).saveChatHistory === false) return;
                    const firstUserText = userMsgs[0].text || 'Health question';
                    const lastMsg = msgs[msgs.length - 1];
                    const convId = activeConversationId || `conv-${Date.now()}`;
                    if (!activeConversationId) setActiveConversationId(convId);
                    const convPayload = {
                      id: convId,
                      title: firstUserText.length > 40 ? `${firstUserText.substring(0, 40)}...` : firstUserText,
                      categoryName: activeCategory ? activeCategory.name : 'General health',
                      date: new Date().toISOString(),
                      preview: (lastMsg?.text || '').slice(0, 120),
                      messages: msgs,
                    };
                    const updated = userPortalStorage.saveConversation(
                      effectiveUser?.email,
                      convPayload,
                      (err) => setPortalError(err)
                    );
                    setConversations(updated);
                  }}
                  onMessageSent={setPromptText}
                />
              </div>

            </div>
          )}

        </main>

      </div>

      {/* Modals */}
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}

      {profileOpen && (
        <ProfileSettingsModal
          user={effectiveUser}
          onClose={() => setProfileOpen(false)}
          onLogout={handleLogout}
          onNavigate={onNavigate}
        />
      )}

    </div>
  );
}
