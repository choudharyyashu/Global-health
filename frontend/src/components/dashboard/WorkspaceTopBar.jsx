import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, HelpCircle, LogOut, Menu, PhoneCall, Settings, X } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import LanguageSelector from '../common/LanguageSelector';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

export default function WorkspaceTopBar({
  activeCategory,
  onSelectCategory,
  onOpenMobileSidebar,
  onOpenHelp,
  activeView,
  user,
  onOpenProfile,
  onLogout
}) {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const avatarInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : user?.email
      ? user.email.charAt(0).toUpperCase()
      : 'U';

  const getCategoryName = (cat) => {
    if (!cat) return '';
    return cat.title || t('categoryNames', cat.id, cat.name);
  };

  return (
    <header
      className={`sticky top-0 z-30 h-14 backdrop-blur-md border-b px-2.5 sm:px-6 lg:px-8 flex items-center justify-between transition-colors duration-200 w-full max-w-full ${
        isDark
          ? 'bg-[#080D1A]/95 border-slate-800 text-slate-100'
          : 'bg-white/95 text-slate-800'
      }`}
      style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
    >
      
      {/* Left: Mobile Toggle & Category Pill */}
      <div className="flex items-center gap-1.5 xs:gap-2.5 min-w-0 flex-1 overflow-hidden mr-1.5 sm:mr-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Minimalist Breadcrumb / Focused Mode Pill */}
        <div className="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
          {activeView === 'library' ? (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 xs:px-3 py-1 rounded-full dark:bg-slate-800 dark:text-rose-300 border dark:border-slate-700 text-xs font-semibold truncate max-w-full"
              style={
                !isDark
                  ? {
                      backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                      color: 'var(--landing-primary, #B5123B)',
                      borderColor: 'var(--landing-border, #F5C4D0)',
                    }
                  : undefined
              }
            >
              <span>{t('dashboard', 'personalHealthLibrary', 'Personal Health Library')}</span>
            </span>
          ) : activeCategory ? (
            <div
              className="inline-flex items-center gap-1.5 xs:gap-2 px-2.5 xs:px-3 py-1 rounded-full bg-white dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border dark:border-slate-700 text-xs font-medium shadow-2xs min-w-0 max-w-full"
              style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}
              />
              <span className="text-slate-500 dark:text-slate-400 text-[11px] xs:text-[11px] font-normal shrink-0 hidden xs:inline">{t('dashboard', 'focused', 'Focused:')}</span>
              <span className="font-bold text-slate-900 dark:text-white truncate">{getCategoryName(activeCategory)}</span>
              <button
                type="button"
                onClick={() => onSelectCategory && onSelectCategory(null)}
                className="ml-0.5 p-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition-colors shrink-0"
                title="Clear category focus"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <div
              className="inline-flex items-center gap-1.5 xs:gap-2 px-2.5 xs:px-3 py-1 rounded-full bg-white dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border dark:border-slate-700 text-xs font-medium shadow-2xs min-w-0 max-w-full"
              style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
              />
              <span className="text-slate-500 dark:text-slate-400 text-[11px] xs:text-[11px] font-normal shrink-0 hidden xs:inline">{t('dashboard', 'triageMode', 'Guidance Mode:')}</span>
              <span className="font-bold text-slate-900 dark:text-white truncate text-xs">{t('dashboard', 'allCategories', 'All Categories / General')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right: Language Selector, Theme Toggle & Emergency Helpline Pill */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* Dynamic 6-Language Selector */}
        <LanguageSelector align="right" />

        {/* Theme Toggle */}
        <ThemeToggle />

        <button
          type="button"
          onClick={onOpenHelp}
          aria-label={t('helpModal', 'title', 'Help')}
          title={t('helpModal', 'title', 'Help')}
          className="p-2 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer hidden xs:inline-flex"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Emergency Helpline Pill */}
        <a
          href="tel:112"
          className="inline-flex items-center gap-1 px-2 xs:px-2.5 sm:px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 border border-red-200/80 dark:border-red-900/60 text-xs font-semibold transition-colors cursor-pointer shadow-2xs shrink-0"
          title="Call 112"
          aria-label="Call 112 for an emergency"
        >
          <PhoneCall className="w-3.5 h-3.5 text-red-500 dark:text-red-400 shrink-0" />
          <span className="hidden sm:inline">{t('dashboard', 'emergencyHelpline', 'Emergency: 112')}</span>
          <span className="sm:hidden font-bold">112</span>
        </a>

        {/* Top-Right User Profile & Sign Out Dropdown */}
        <div ref={profileRef} className="relative pl-1.5 sm:pl-2 border-l border-slate-200 dark:border-slate-700 shrink-0">
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-expanded={profileOpen}
            aria-label="User Profile and Sign Out menu"
            className="flex items-center gap-1.5 sm:gap-2 px-1.5 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <div
              className="w-7 h-7 rounded-full text-white flex items-center justify-center text-xs font-bold shrink-0"
              style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}
            >
              {avatarInitial}
            </div>
            <div className="hidden md:block text-left leading-none">
              <div className="text-xs font-bold text-slate-900 dark:text-white max-w-[110px] truncate">
                {user?.name || 'My account'}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {t('dashboard', 'profileSettings', 'Profile & Settings')}
              </div>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-150 ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          {profileOpen && (
            <div
              className={`absolute top-full right-0 mt-2 w-52 rounded-xl shadow-xl border p-1.5 z-50 text-xs ${
                isDark ? 'bg-[#0F1C36] border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
              }`}
              style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
            >
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700/80">
                <div className="font-bold text-slate-900 dark:text-white truncate">{user?.name || 'My account'}</div>
                {user?.email && <div className="text-[11px] text-slate-500 truncate">{user.email}</div>}
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  if (onOpenProfile) onOpenProfile();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-slate-500" />
                <span>{t('dashboard', 'profileSettings', 'Profile & Settings')}</span>
              </button>
              {onLogout && (
                <>
                  <div className="my-1 border-t border-slate-100 dark:border-slate-700/80" />
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t('dashboard', 'signOut', 'Sign Out')}</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

    </header>
  );
}
