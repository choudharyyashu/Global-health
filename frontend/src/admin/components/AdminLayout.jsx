import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  UploadCloud,
  BookOpen,
  Cpu,
  Users,
  Settings,
  LayoutGrid,
  Menu,
  X,
  Bell,
  Search,
  ExternalLink,
  ChevronDown,
  LogOut,
  User,
  ShieldCheck,
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAdminStore } from '../store/adminStore';
import ThemeToggle from '../../components/common/ThemeToggle';
import LanguageSelector from '../../components/common/LanguageSelector';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LandingHeartLogo } from '../../components/landing/LandingHeader';
import { buildLandingThemeStyleVars, getLandingThemeById, getSavedLandingThemeId } from '../../config/landingThemes';
import { BRAND } from '../../config/brand';

// Screens
import DashboardScreen from '../screens/DashboardScreen';
import UploadDocumentScreen from '../screens/UploadDocumentScreen';
import DocumentLibraryScreen from '../screens/DocumentLibraryScreen';
import AIManagementScreen from '../screens/AIManagementScreen';
import EmergencyRuleManagerScreen from '../screens/EmergencyRuleManagerScreen';
import LanguageApprovalManagerScreen from '../screens/LanguageApprovalManagerScreen';
import ContentVersionHistoryScreen from '../screens/ContentVersionHistoryScreen';
import UserManagementScreen from '../screens/UserManagementScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import SettingsScreen from '../screens/SettingsScreen';

export default function AdminLayout({ activeScreen, setActiveScreen, onExitToLanding }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { isDark } = useTheme();
  const { user, logout } = useAuth();
  const { settings, aiReadinessScore, activities } = useAdminStore();
  const { t, currentLang } = useLanguage();

  const isCustomAdmin = Boolean(user?.email && user.email !== 'admin@gmail.com');
  const displayName = isCustomAdmin ? (user.name || user.email) : settings.profile.name;
  const displayEmail = isCustomAdmin ? user.email : settings.profile.email;
  const displayAvatar = isCustomAdmin
    ? (user.name || 'AD').split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : settings.profile.avatar;

  // Exactly 6 menus as strictly required
  const navigationItems = [
    { id: 'dashboard', label: t('admin', 'dashboard', 'Dashboard'), icon: LayoutDashboard },
    { id: 'upload', label: t('admin', 'upload', 'Upload Document'), icon: UploadCloud },
    { id: 'library', label: t('admin', 'library', 'Document Library'), icon: BookOpen },
    { id: 'ai', label: t('admin', 'ai', 'AI Management'), icon: Cpu },
    { id: 'users', label: t('admin', 'users', 'User Management'), icon: Users },
    { id: 'categories', label: t('admin', 'categories', 'Categories'), icon: LayoutGrid },
    { id: 'settings', label: t('admin', 'settings', 'Settings'), icon: Settings }
  ];

  const handleNavClick = (id) => {
    setActiveScreen(id);
    setMobileMenuOpen(false);
    window.location.hash = `#admin/${id}`;
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className={`h-screen w-full flex flex-col font-sans selection:bg-rose-100 selection:text-rose-900 transition-colors duration-200 overflow-hidden ${
      isDark ? 'bg-[#080D1A] text-slate-100' : 'bg-[color:var(--landing-background,#FFF7F9)] text-slate-900'
    }`} style={buildLandingThemeStyleVars(getLandingThemeById(getSavedLandingThemeId()))}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[color:var(--landing-primary,#B5123B)] text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-400/30 text-xs sm:text-sm font-semibold animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Wrapper */}
      <div className="flex flex-1 h-full overflow-hidden">

        {/* SIDEBAR (Desktop) - Fixed/Stuck, will never scroll with dashboard */}
        <aside
          className={`hidden md:flex flex-col border-r transition-all duration-300 z-30 shrink-0 h-full select-none ${
            isDark ? 'bg-[#0B132B] border-slate-800' : 'bg-white border-[color:var(--landing-border,#F5C4D0)]'
          } ${
            sidebarCollapsed ? 'w-[76px]' : 'w-[260px]'
          }`}
        >
          {/* Sidebar Header: Logo & Branding */}
          <div className={`h-[68px] px-4 border-b flex items-center justify-between ${
            isDark ? 'border-slate-800' : 'border-[color:var(--landing-border,#F5C4D0)]'
          }`}>
            <div
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2.5 cursor-pointer overflow-hidden"
            >
              {/* Health2App Official Emblem */}
              <LandingHeartLogo className="w-8 h-8" />

              {!sidebarCollapsed && (
                <div className="flex flex-col leading-none">
                  <div className="flex items-center">
                    <span className={`text-[16px] font-black tracking-tight ${isDark ? 'text-white' : 'text-[color:var(--landing-primary,#B5123B)]'}`}>{BRAND.prefix}</span>
                    <span className="text-[11px] font-black text-white bg-[color:var(--landing-primary-dark,#8B0D2C)] px-1.5 py-0.5 rounded-full ml-1">{BRAND.suffix}™</span>
                  </div>
                  <span className="text-[11px] font-bold text-[color:var(--landing-primary,#B5123B)] tracking-wider uppercase mt-1">
                    {t('admin', 'adminConsole', 'ADMIN CONSOLE')}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={`p-1 rounded-lg transition-colors ${
                isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-[color:var(--landing-primary,#B5123B)] hover:bg-emerald-50'
              }`}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

          {/* Sidebar Navigation: EXACTLY 6 Menus */}
          <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
            {!sidebarCollapsed && (
              <div className="px-3 pb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                {t('admin', 'coreNav', 'Core Navigation')}
              </div>
            )}

            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[color:var(--landing-primary,#B5123B)] to-[color:var(--landing-primary-dark,#8B0D2C)] text-white shadow-md shadow-slate-900/10'
                      : isDark
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        : 'text-slate-600 hover:text-[color:var(--landing-primary,#B5123B)] hover:bg-[color:var(--landing-secondary,#FCE8EE)]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                  {!sidebarCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                  {!sidebarCollapsed && isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar Footer: Theme Toggle */}
          <div className={`p-3 border-t ${
            isDark ? 'border-slate-800 bg-[#0B132B]' : 'border-[color:var(--landing-border,#F5C4D0)] bg-[color:var(--landing-background,#FFF7F9)]'
          }`}>
            <ThemeToggle variant={sidebarCollapsed ? 'topbar' : 'sidebar'} />
          </div>
        </aside>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            ></div>
            <div className={`relative w-[280px] h-full flex flex-col z-10 shadow-2xl transition-colors duration-200 ${
              isDark ? 'bg-[#0B132B] text-slate-100' : 'bg-white text-slate-800'
            }`}>
              <div className={`h-[64px] px-4 border-b flex items-center justify-between ${
                isDark ? 'border-slate-800' : 'border-[color:var(--landing-border,#F5C4D0)]'
              }`}>
                <div className="flex items-center gap-2">
                  <LandingHeartLogo className="w-8 h-8" />
                  <div className="flex items-center gap-1.5">
                    <span className={`font-black ${isDark ? 'text-white' : 'text-[color:var(--landing-primary,#B5123B)]'}`}>{BRAND.prefix}</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#E11D48] text-white text-[11px] font-black tracking-wide">{BRAND.suffix}™</span>
                  </div>
                </div>
                <button aria-label="Close"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2 transition-colors ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                        isActive
                          ? 'bg-[color:var(--landing-primary,#B5123B)] text-white shadow-md'
                          : isDark
                            ? 'text-slate-300 hover:bg-slate-800'
                            : 'text-slate-700 hover:bg-[color:var(--landing-secondary,#FCE8EE)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className={`p-4 border-t space-y-2.5 ${
                isDark ? 'border-slate-800 bg-[#0B132B]' : 'border-[color:var(--landing-border,#F5C4D0)] bg-[color:var(--landing-background,#FFF7F9)]'
              }`}>
                <ThemeToggle variant="sidebar" />
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onExitToLanding();
                  }}
                  className={`w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-bold text-xs ${
                    isDark ? 'bg-slate-800 text-emerald-400' : 'bg-[color:var(--landing-secondary,#FCE8EE)] text-[color:var(--landing-primary,#B5123B)]'
                  }`}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Back to Live Website</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (logout) logout();
                    onExitToLanding();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-bold text-xs text-rose-700 hover:bg-rose-500/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
          
          {/* Top Admin Header Bar */}
          <header className={`h-[68px] border-b px-4 sm:px-6 lg:px-8 flex items-center justify-between shrink-0 z-20 shadow-2xs transition-colors duration-200 ${
            isDark ? 'bg-[#0B132B] border-slate-800' : 'bg-white border-[color:var(--landing-border,#F5C4D0)]'
          }`}>
            {/* Left: Mobile hamburger + Screen title */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 pr-2">
              <button aria-label="Open menu"
                onClick={() => setMobileMenuOpen(true)}
                className={`md:hidden p-2 -ml-1 transition-colors ${
                  isDark ? 'text-slate-300 hover:text-white' : 'text-slate-500 hover:text-[color:var(--landing-primary,#B5123B)]'
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="min-w-0">
                <h1 className={`text-[15px] sm:text-lg leading-tight font-black capitalize ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  {navigationItems.find(i => i.id === activeScreen)?.label || t('admin', 'dashboard', 'Dashboard')}
                </h1>
                <div className="text-[11px] font-medium text-slate-500 hidden sm:block">
                  {t('admin', 'subBanner', 'Health2App™ Healthcare SaaS • Knowledge Engineering')}
                </div>
              </div>
            </div>

            {/* Right: Quick actions, ThemeToggle, notifications, live site button */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              
              {/* Language Selector in Header */}
              <LanguageSelector compact="responsive" />

              {/* Theme Toggle in Header */}
              <ThemeToggle variant="topbar" />

              {/* Back to Website Pill Button */}
              <button
                onClick={onExitToLanding}
                aria-label={t('admin', 'viewWebsite', 'View Website')}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-colors cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-emerald-400'
                    : 'border-[color:var(--landing-border,#F5C4D0)] hover:border-[color:var(--landing-primary,#B5123B)] bg-[color:var(--landing-secondary,#FCE8EE)] hover:bg-[color:var(--landing-background,#FFF7F9)] text-[color:var(--landing-primary,#B5123B)]'
                }`}
                title="Return to public landing page"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">{t('admin', 'viewWebsite', 'View Website')}</span>
              </button>

              {/* Top-Right Admin Profile & Sign Out Dropdown */}
              <div ref={profileMenuRef} className={`relative pl-1.5 sm:pl-2 border-l ${
                isDark ? 'border-slate-700' : 'border-slate-200'
              }`}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen((prev) => !prev)}
                  aria-expanded={profileDropdownOpen}
                  aria-label="Admin Profile and Sign Out menu"
                  className={`flex items-center gap-2 px-1.5 py-1 rounded-xl transition-colors cursor-pointer ${
                    isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100/80'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-[color:var(--landing-primary,#B5123B)] border border-emerald-400/40 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                    {displayAvatar}
                  </div>
                  <div className="hidden lg:block text-left text-xs leading-none">
                    <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{displayName}</div>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">● {t('admin', 'adminRole', 'Admin')}</div>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-150 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileDropdownOpen && (
                  <div className={`absolute top-full right-0 mt-2 w-56 rounded-xl shadow-xl border p-1.5 z-50 text-xs ${
                    isDark ? 'bg-[#0F1C36] border-slate-700 text-slate-100' : 'bg-white border-[color:var(--landing-border,#F5C4D0)] text-slate-800'
                  }`}>
                    <div className={`px-3 py-2 border-b ${isDark ? 'border-slate-700/80' : 'border-slate-100'}`}>
                      <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{displayName}</div>
                      <div className="text-[11px] text-slate-500 truncate">{displayEmail}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        handleNavClick('settings');
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left cursor-pointer ${
                        isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-[color:var(--landing-secondary,#FCE8EE)]'
                      }`}
                    >
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      <span>{t('admin', 'adminProfileSettings', 'Admin Profile & Settings')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onExitToLanding();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[color:var(--landing-primary,#B5123B)] dark:text-emerald-400 hover:bg-emerald-500/10 rounded-lg text-left font-bold cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{t('admin', 'backToWebsite', 'Back to Live Website')}</span>
                    </button>
                    <div className={`my-1 border-t ${isDark ? 'border-slate-700/80' : 'border-slate-100'}`}></div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        if (logout) logout();
                        showToast(t('admin', 'adminSessionSignedOut', 'Admin session signed out.'));
                        onExitToLanding();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-rose-700 hover:bg-rose-500/10 rounded-lg text-left font-semibold cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{t('admin', 'signOut', 'Sign Out')}</span>
                    </button>
                  </div>
                )}
              </div>

            </div>
          </header>

          {/* Screen Body */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-6 lg:p-8 max-w-[1500px] mx-auto w-full">
            {activeScreen === 'dashboard' && (
              <DashboardScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'upload' && (
              <UploadDocumentScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'library' && (
              <DocumentLibraryScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'ai' && (
              <AIManagementScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'users' && (
              <UserManagementScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'categories' && (
              <CategoriesScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'settings' && (
              <SettingsScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'emergency-rules' && (
              <EmergencyRuleManagerScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'language-approvals' && (
              <LanguageApprovalManagerScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
            {activeScreen === 'version-history' && (
              <ContentVersionHistoryScreen navigateTo={handleNavClick} showToast={showToast} />
            )}
          </main>

        </div>

      </div>

    </div>
  );
}
