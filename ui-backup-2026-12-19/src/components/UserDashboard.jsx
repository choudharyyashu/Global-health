import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import MinimalSidebar from './dashboard/MinimalSidebar';
import WorkspaceTopBar from './dashboard/WorkspaceTopBar';
import HealthCardShowcase from './HealthCardShowcase';
import CategoryMicroApp from './microapps/CategoryMicroApp';
import MinimalLibraryView from './dashboard/MinimalLibraryView';
import HelpModal from './dashboard/HelpModal';
import ProfileSettingsModal from './dashboard/ProfileSettingsModal';
import FloatingHealthChatbot from './dashboard/FloatingHealthChatbot';
import { getClientCategories } from './ExploreCategories';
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

  // Active severity toggle for AI guidance demo: 'GREEN' | 'YELLOW' | 'RED'
  const [activeSeverity, setActiveSeverity] = useState(() => {
    if (initialSymptom && initialSymptom.trim()) {
      const lower = initialSymptom.toLowerCase();
      if (lower.includes('chest pain') || lower.includes('breathing') || lower.includes('blood') || lower.includes('severe') || lower.includes('unconscious')) {
        return 'RED';
      } else if (lower.includes('fever') || lower.includes('cough') || lower.includes('days') || lower.includes('headache') || lower.includes('sugar') || lower.includes('pain')) {
        return 'YELLOW';
      }
    }
    return 'GREEN';
  });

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
      const lower = initialSymptom.toLowerCase();
      if (lower.includes('chest pain') || lower.includes('breathing') || lower.includes('blood') || lower.includes('severe') || lower.includes('unconscious')) {
        setActiveSeverity('RED');
      } else if (lower.includes('fever') || lower.includes('cough') || lower.includes('days') || lower.includes('headache') || lower.includes('sugar') || lower.includes('pain')) {
        setActiveSeverity('YELLOW');
      } else {
        setActiveSeverity('GREEN');
      }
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
    setActiveSeverity('GREEN');
    setChatSessionId((prev) => prev + 1);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const chatInput = document.querySelector('#dashboard-clinical-chat textarea, #dashboard-clinical-chat input[type="text"]');
      if (chatInput) {
        chatInput.focus();
      }
    }, 60);
  };

  // Analyze Symptoms Submit
  const handleAnalyzeSymptoms = (e) => {
    if (e) e.preventDefault();
    if (!promptText.trim()) return;

    const lower = promptText.toLowerCase();
    // Intelligent guidance detection
    if (lower.includes('chest pain') || lower.includes('breathing') || lower.includes('blood') || lower.includes('severe') || lower.includes('unconscious')) {
      setActiveSeverity('RED');
    } else if (lower.includes('fever') || lower.includes('cough') || lower.includes('days') || lower.includes('headache') || lower.includes('sugar') || lower.includes('pain')) {
      setActiveSeverity('YELLOW');
    } else {
      setActiveSeverity('GREEN');
    }

    // Record past consultation
    const newConv = {
      id: `conv-${Date.now()}`,
      title: promptText.length > 40 ? `${promptText.substring(0, 40)}...` : promptText,
      categoryName: activeCategory ? activeCategory.name : 'General Guidance',
      date: new Date().toISOString(),
      preview: activeCategory
        ? `Assessed in ${activeCategory.name} mode. Clinical severity categorized under ${activeSeverity}.`
        : `General symptom assessment. Clinical severity categorized under ${activeSeverity}.`,
      messages: []
    };
    const updated = userPortalStorage.saveConversation(effectiveUser?.email, newConv);
    setConversations(updated);
  };

  // Example Prompt Chips click
  const handleSelectPromptChip = (chipText) => {
    setPromptText(chipText);
    const lower = chipText.toLowerCase();
    if (lower.includes('chest pain') || lower.includes('breathing')) {
      setActiveSeverity('RED');
    } else if (lower.includes('fever') || lower.includes('cough') || lower.includes('sugar') || lower.includes('triglycerides')) {
      setActiveSeverity('YELLOW');
    } else {
      setActiveSeverity('GREEN');
    }
  };

  // Voice dictation
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice dictation is supported in modern Chrome and Edge browsers.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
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
    if (!window.confirm('Delete this saved report?')) return;
    setPortalError('');
    const updated = userPortalStorage.deleteReport(effectiveUser?.email, reportId, (err) => setPortalError(err));
    setReports(updated);
  };

  const handleDeleteConversation = (convId) => {
    if (!window.confirm('Delete this saved conversation?')) return;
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

  // Example prompt chips to show below input
  const exampleChips = [
    activeCategory?.examplePrompt || t('chat', 'quickPrompt3', 'Mild dry cough and low-grade fever for 2 days'),
    t('chat', 'quickPrompt1', 'Severe right-side headache with sensitivity to bright lights'),
    t('chat', 'quickPrompt2', 'Chest tightness on exertion radiating to left shoulder'),
    t('chat', 'quickPrompt5', 'What is a normal blood pressure reading?')
  ];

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
          <p className="text-xs text-slate-500 leading-relaxed">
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
      className="h-screen w-full max-w-full overflow-hidden font-sans flex antialiased text-slate-900 transition-colors duration-300"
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
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          activeView={activeView}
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
                          className="text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-full text-white shadow-2xs"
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
                          className="flex-1 min-w-0 px-3 py-2.5 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none"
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
                          Explore
                        </button>
                      </form>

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

                    {/* Right-side Physician Card */}
                    <div
                      className="lg:col-span-4 flex flex-col items-center text-center p-6 rounded-[24px] bg-white/85 dark:bg-[#0B132B]/70 border border-white dark:border-slate-800 shadow-2xs"
                    >
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-sm mb-3.5 bg-white shrink-0">
                        <img
                          src="/assets/dr_pratap_founder_square.jpg"
                          alt="Dr. Pratap Madhukar"
                          className="w-full h-full object-cover object-top"
                          loading="eager"
                        />
                      </div>
                      <div className="text-xs font-bold text-[#856024] dark:text-amber-300">
                        {landingCopy.exp38}
                      </div>
                      <h3 className="text-base font-extrabold text-[#171B2E] dark:text-white mt-1">
                        {landingCopy.doctorName}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {landingCopy.doctorRole}
                      </p>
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
                    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      {[
                        { id: 'ai-health-search', title: 'AI Health Search', desc: 'Ask your health questions', prompt: 'I have a general health question', bgClass: 'from-[#EDF6FF] to-[#DFEEFF] border-[#CFE5FC]', arrowBg: '#0284C7', iconSrc: '/assets/icons/01_AI_Health_Brain.png', iconClip: 'inset(2% 2% 2% 2%)' },
                        { id: 'symptoms-diseases', title: 'Symptoms & Diseases', desc: 'Know what your symptoms may mean', prompt: 'Help me understand my symptoms', bgClass: 'from-[#FFF1F4] to-[#FCE3EA] border-[#F8CCD8]', arrowBg: '#E11D48', iconSrc: '/assets/icons/02_Symptoms_Stethoscope.png', iconClip: 'inset(2% 2% 2% 6%)' },
                        { id: 'my-medicines', title: 'My Medicines', desc: 'Uses, precautions and side effects', prompt: 'Tell me about medicine uses and precautions', bgClass: 'from-[#FFF8EC] to-[#FDEFD5] border-[#F9DFB4]', arrowBg: '#F59E0B', iconSrc: '/assets/icons/03_My_Medicines.png', iconClip: 'inset(2% 2% 2% 2%)' },
                        { id: 'my-lab-tests', title: 'My Lab Tests', desc: 'Learn about your medical tests', prompt: 'Help me understand my lab test report', bgClass: 'from-[#F8EFFF] to-[#F1E2FC] border-[#E4C9F9]', arrowBg: '#9333EA', iconSrc: '/assets/icons/04_My_Lab_Tests.png', iconClip: 'inset(2% 2% 2% 2%)' },
                        { id: 'my-nri-health', title: 'My NRI Health', desc: 'Health guidance across countries', prompt: 'I need NRI health guidance', bgClass: 'from-[#ECFBF9] to-[#DCF4F1] border-[#BEE7E2]', arrowBg: '#0D9488', iconSrc: '/assets/icons/05_My_NRI_Health.png', iconClip: 'inset(2% 2% 2% 2%)' },
                        { id: 'my-health-schemes', title: 'My Health Schemes', desc: 'Discover healthcare benefits and support', prompt: 'Tell me about government health schemes', bgClass: 'from-[#FFF9E6] to-[#FEF1CC] border-[#F9E1A3]', arrowBg: '#D97706', iconSrc: '/assets/icons/06_My_Health_Schemes.png', iconClip: 'inset(2% 2% 2% 11%)' },
                        { id: 'my-private-health', title: 'My Private Health', desc: 'Sensitive health questions with privacy', prompt: 'I have a private health question', bgClass: 'from-[#FFF0F4] to-[#FDE2E9] border-[#F8C8D6]', arrowBg: '#E11D48', iconSrc: '/assets/icons/07_My_Private_Health.png', iconClip: 'inset(2% 2% 2% 2%)' },
                        { id: 'my-medical-research', title: 'My Medical Research', desc: 'Latest medical research in simple words', prompt: 'Explain recent medical research simply', bgClass: 'from-[#EEF6FF] to-[#E1EEFD] border-[#C9E0FA]', arrowBg: '#2563EB', iconSrc: '/assets/icons/08_My_Medical_Research.png', iconClip: 'inset(2% 2% 2% 4%)' },
                      ].map((card) => {
                        const localized = landingCopy.cards?.[card.id] || { title: card.title, subtitle: card.desc };
                        return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => {
                            setPromptText(card.prompt);
                            setExternalPrompt({ text: card.prompt, nonce: Date.now() });
                            document.getElementById('dashboard-clinical-chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }}
                          className={`text-left px-4 py-3.5 min-h-[104px] rounded-[18px] border transition-all cursor-pointer group flex items-center justify-between gap-2.5 shadow-2xs hover:-translate-y-0.5 hover:shadow-md ${
                            isDark ? 'bg-[#0F1C36] border-slate-800' : `bg-gradient-to-br ${card.bgClass}`
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={card.iconSrc}
                              alt=""
                              className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
                              style={{ mixBlendMode: isDark ? 'normal' : 'multiply', clipPath: card.iconClip }}
                              loading="lazy"
                            />
                            <div className="min-w-0">
                              <div className="text-sm sm:text-[15px] font-extrabold text-[#171B2E] dark:text-white leading-snug">
                                {localized.title}
                              </div>
                              <p className="text-[11.5px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                                {localized.subtitle}
                              </p>
                            </div>
                          </div>
                          <span
                            className="w-7 h-7 rounded-full text-white flex items-center justify-center shrink-0 shadow-xs transition-transform group-hover:translate-x-0.5"
                            style={{ backgroundColor: card.arrowBg }}
                          >
                            <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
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

              {/* Hero-Themed Interactive Clinical Chatboard */}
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
                      desc: 'Immediate emergency guidance, red-flag detection, and 1,000+ acute clinical symptom checklists.',
                      isMain: true
                    }
                  }
                  externalPrompt={externalPrompt}
                  onSaveReport={handleSaveReport}
                  onMessagesChange={(msgs) => {
                    const userMsgs = msgs.filter((m) => m.sender === 'user');
                    if (userMsgs.length === 0) return;
                    const firstUserText = userMsgs[0].text || 'Health Consultation';
                    const lastMsg = msgs[msgs.length - 1];
                    const convId = activeConversationId || `conv-${Date.now()}`;
                    if (!activeConversationId) setActiveConversationId(convId);
                    const convPayload = {
                      id: convId,
                      title: firstUserText.length > 40 ? `${firstUserText.substring(0, 40)}...` : firstUserText,
                      categoryName: activeCategory ? activeCategory.name : 'General Guidance',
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
                  onMessageSent={(msgText) => {
                    setPromptText(msgText);
                    const lower = msgText.toLowerCase();
                    let nextSev = 'GREEN';
                    if (lower.includes('chest pain') || lower.includes('breathing') || lower.includes('blood') || lower.includes('severe') || lower.includes('unconscious')) {
                      nextSev = 'RED';
                    } else if (lower.includes('fever') || lower.includes('cough') || lower.includes('days') || lower.includes('headache') || lower.includes('sugar') || lower.includes('pain')) {
                      nextSev = 'YELLOW';
                    }
                    setActiveSeverity(nextSev);
                  }}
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
        />
      )}

    </div>
  );
}
