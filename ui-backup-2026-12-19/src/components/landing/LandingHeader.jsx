import React, { useState, useRef, useEffect } from 'react';
import {
  Globe,
  ChevronDown,
  User,
  Menu,
  X,
  Palette,
  Check,
  Search,
  BookOpen,
  Info,
  Phone,
  Home,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { LANDING_THEMES } from '../../config/landingThemes';
import { getLandingCopy } from '../../i18n/landingTranslations';

/**
 * Dynamic Heart + ECG Pulse Logo scoped to the Landing Page.
 * Inherits `--landing-primary` and `--landing-primary-dark` from `.landing-page-root`.
 */
export function LandingHeartLogo({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${className} shrink-0 select-none`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="landing-heart-grad" x1="6" y1="8" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: 'var(--landing-accent, #E11D48)' }} />
          <stop offset="55%" style={{ stopColor: 'var(--landing-primary, #B5123B)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--landing-primary-dark, #8B0D2C)' }} />
        </linearGradient>
      </defs>
      <path
        d="M24 41.5C24 41.5 7 30.8 7 18.2C7 12.1 11.8 7.5 17.5 7.5C20.9 7.5 23.1 9.2 24 11.1C24.9 9.2 27.1 7.5 30.5 7.5C36.2 7.5 41 12.1 41 18.2C41 30.8 24 41.5 24 41.5Z"
        fill="url(#landing-heart-grad)"
      />
      {/* Subtle glossy highlight */}
      <path
        d="M12.5 16.5C12.5 13.4 14.8 11.2 17.6 11.2"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* ECG pulse waveform */}
      <path
        d="M9.5 22.5H16L19.2 15.5L23.5 30L27.6 18.5L30.5 22.5H38.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LandingHeader({
  activeThemeId,
  onSelectTheme,
  onNavigate,
  onHealthSearch,
  onOpenLibrary,
  onFocusSearch,
  onScrollToSection,
  initialActiveNav = 'home',
  onHomeClick = null,
}) {
  const { currentLang, setLanguage, supportedLanguages, t } = useLanguage();
  const { user, logout } = useAuth();
  const copy = getLandingCopy(currentLang);

  const [activeNav, setActiveNav] = useState(initialActiveNav);
  useEffect(() => {
    setActiveNav(initialActiveNav);
  }, [initialActiveNav]);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef(null);

  const navItems = [
    { id: 'home', label: copy.navHome, icon: Home },
    { id: 'health-search', label: copy.navHealthSearch, icon: Search },
    { id: 'health-library', label: copy.navHealthLibrary, icon: BookOpen },
    { id: 'about-us', label: copy.navAboutUs, icon: Info },
    { id: 'contact', label: copy.navContact, icon: Phone },
  ];

  useEffect(() => {
    function handleClickOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setLangDropdownOpen(false);
        setThemeDropdownOpen(false);
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavAction = (itemId) => {
    setActiveNav(itemId);
    setMobileMenuOpen(false);

    if (itemId === 'home') {
      if (onHomeClick) {
        onHomeClick();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (itemId === 'health-search') {
      if (onHealthSearch) {
        onHealthSearch();
      } else if (onFocusSearch) {
        onFocusSearch();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (itemId === 'health-library') {
      if (onOpenLibrary) {
        onOpenLibrary();
      } else if (onScrollToSection) {
        onScrollToSection('explore-health');
      }
      return;
    }
    if (itemId === 'about-us') {
      if (onScrollToSection) {
        onScrollToSection('about-dr-pratap');
      } else {
        document.getElementById('about-dr-pratap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (itemId === 'contact') {
      if (onScrollToSection) {
        onScrollToSection('landing-contact');
      } else {
        document.getElementById('landing-contact')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const activeTheme = LANDING_THEMES.find((th) => th.id === activeThemeId) || LANDING_THEMES[0];

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_14px_rgba(15,23,42,0.05)] transition-colors duration-200"
      >
        <div className="w-full max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-[56px] sm:h-[80px] gap-1.5 sm:gap-3">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setThemeDropdownOpen(false);
                setLangDropdownOpen(false);
              }}
              className="lg:hidden p-2 -ml-1 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Left: Health2App Logo + Tagline */}
            <button
              type="button"
              onClick={() => handleNavAction('home')}
              className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 cursor-pointer text-left group focus:outline-none"
            >
              <LandingHeartLogo className="w-7 h-7 sm:w-11 sm:h-11 transition-transform duration-200 group-hover:scale-105" />
              <div className="flex flex-col">
                <div className="flex items-start leading-none">
                  <span
                    className="text-[16px] sm:text-[26px] font-black tracking-tight transition-colors duration-200"
                    style={{ color: 'var(--landing-primary)' }}
                  >
                    Health2App
                  </span>
                  <span
                    className="text-[9px] sm:text-xs font-extrabold ml-0.5 mt-0.5"
                    style={{ color: 'var(--landing-primary)' }}
                  >
                    ™
                  </span>
                </div>
                <span className="text-[9px] sm:text-[12px] font-semibold text-slate-600 leading-tight mt-0.5">
                  {copy.tagline}
                </span>
              </div>
            </button>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary Navigation">
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavAction(item.id)}
                    className={`px-3 xl:px-4.5 py-2 xl:py-2.5 rounded-full text-[13px] xl:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${isActive
                      ? 'landing-nav-pill-active font-bold'
                      : 'text-slate-700 landing-nav-pill-idle'
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right: Theme Switcher, Language Selector, Sign In */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Theme Color Switcher */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setThemeDropdownOpen(!themeDropdownOpen);
                    setLangDropdownOpen(false);
                    setUserDropdownOpen(false);
                  }}
                  aria-label="Switch landing color theme"
                  aria-expanded={themeDropdownOpen}
                  title={`Theme: ${activeTheme.name}`}
                  className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-2xs transition-all cursor-pointer"
                >
                  <Palette className="w-4 h-4 shrink-0" style={{ color: 'var(--landing-primary)' }} />
                  <span
                    className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: activeTheme.primary }}
                  />
                </button>

                {themeDropdownOpen && (
                  <div
                    role="dialog"
                    aria-label="Choose Color Theme"
                    className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200/90 p-2 z-50 animate-fadeIn"
                  >
                    <div className="px-2.5 py-1.5 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                        Color Theme
                      </span>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--landing-secondary)',
                          color: 'var(--landing-primary)',
                        }}
                      >
                        {activeTheme.name}
                      </span>
                    </div>

                    <div className="mt-1.5 grid grid-cols-1 gap-1">
                      {LANDING_THEMES.map((themeItem) => {
                        const isSelected = themeItem.id === activeThemeId;
                        return (
                          <button
                            key={themeItem.id}
                            type="button"
                            data-theme-id={themeItem.id}
                            onClick={() => {
                              onSelectTheme(themeItem.id);
                              setThemeDropdownOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-colors cursor-pointer ${isSelected
                              ? 'bg-slate-100 text-slate-900 font-bold'
                              : 'text-slate-700 hover:bg-slate-50 font-medium'
                              }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className="w-4 h-4 rounded-full border border-black/15 shadow-2xs shrink-0"
                                style={{ backgroundColor: themeItem.primary }}
                              />
                              <span>{themeItem.name}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="text-[10px] font-mono text-slate-400">
                                {themeItem.primary}
                              </span>
                              {isSelected && (
                                <Check
                                  className="w-3.5 h-3.5 shrink-0"
                                  style={{ color: themeItem.primary }}
                                />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Language Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLangDropdownOpen(!langDropdownOpen);
                    setThemeDropdownOpen(false);
                    setUserDropdownOpen(false);
                  }}
                  aria-label="Select Language"
                  aria-expanded={langDropdownOpen}
                  className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-[13.5px] font-bold text-slate-800 shadow-2xs transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary)' }} />
                  <span className="font-bold">{currentLang}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-200/90 p-1.5 z-50 text-xs animate-fadeIn">
                    <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      4 Languages
                    </div>
                    <div className="mt-1 space-y-0.5">
                      {supportedLanguages.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          data-lang={l.code}
                          onClick={() => {
                            setLanguage(l.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-xl cursor-pointer flex items-center justify-between transition-colors ${currentLang === l.code
                            ? 'font-bold'
                            : 'text-slate-700 hover:bg-slate-50 font-medium'
                            }`}
                          style={
                            currentLang === l.code
                              ? {
                                backgroundColor: 'var(--landing-secondary)',
                                color: 'var(--landing-primary)',
                              }
                              : undefined
                          }
                        >
                          <span>{l.nativeName}</span>
                          <span className="text-[10px] text-slate-400 uppercase">{l.code}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sign In / Authenticated Account */}
              {user ? (
                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(!userDropdownOpen);
                      setThemeDropdownOpen(false);
                      setLangDropdownOpen(false);
                    }}
                    className="landing-cta-btn flex items-center gap-1.5 px-5 py-2.5 rounded-full text-white text-xs sm:text-[14px] font-bold cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span className="max-w-[95px] truncate">{user.name || 'Account'}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-85" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-slate-200 p-1.5 z-50 text-xs animate-fadeIn">
                      <div className="px-3 py-2 border-b border-slate-100">
                        <p className="font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-[10px] text-slate-500 truncate">{user.email || user.role}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onNavigate(user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 font-semibold transition-colors cursor-pointer"
                      >
                        My Dashboard
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          if (logout) logout();
                          if (onNavigate) onNavigate('/');
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-semibold transition-colors cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => (onNavigate ? onNavigate('/login') : (window.location.pathname = '/login'))}
                  className="hidden sm:inline-flex landing-cta-btn items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs sm:text-[14px] font-bold cursor-pointer whitespace-nowrap"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{copy.signIn}</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-3 border-t border-slate-200 bg-white space-y-3 animate-fadeIn">
              <div className="grid grid-cols-1 gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavAction(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-left transition-colors cursor-pointer ${isActive ? 'text-white font-bold' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      style={
                        isActive
                          ? { background: 'var(--landing-cta-gradient)' }
                          : undefined
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 px-1">
                {user ? (
                  <div className="flex items-center gap-2 w-full">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate(user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
                      }}
                      className="flex-1 landing-cta-btn py-2.5 px-4 rounded-full text-white text-xs font-bold text-center cursor-pointer"
                    >
                      My Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (logout) logout();
                      }}
                      className="py-2.5 px-4 rounded-full border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onNavigate) onNavigate('/login');
                    }}
                    className="w-full landing-cta-btn py-2.5 px-4 rounded-full text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>{copy.signIn}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
      <div className="h-[56px] sm:h-[80px]" aria-hidden="true" />
    </>
  );
}
