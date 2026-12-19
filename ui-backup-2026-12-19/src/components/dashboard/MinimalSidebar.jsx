import React, { useState, useRef, useEffect } from 'react';
import {
  Plus,
  BookMarked,
  HelpCircle,
  Settings,
  ChevronRight,
  ChevronDown,
  Check,
  Sparkles,
  LogOut,
  X
} from 'lucide-react';
import { getClientCategories, localizeCategories } from '../ExploreCategories';
import { apiUrl } from '../../config/api';
import ThemeToggle from '../common/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import HealthOrbitLogo from '../common/HealthOrbitLogo';
import { BRAND } from '../../config/brand';

export default function MinimalSidebar({
  activeCategory,
  onSelectCategory,
  onNewChat,
  onOpenLibrary,
  activeView, // 'workspace' | 'library'
  onOpenHelp,
  onOpenProfile,
  user,
  mobileOpen,
  setMobileOpen,
  onNavigateHome
}) {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(true);
  const [remoteCategories, setRemoteCategories] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch(apiUrl('/api/categories'))
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.success && Array.isArray(data.categories)) {
          setRemoteCategories(data.categories);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const dashboardCategories = localizeCategories(remoteCategories ?? getClientCategories(t), t).map((cat) => ({
    ...cat,
    name: cat.title,
    description: cat.desc,
    dotColor: cat.isMain ? 'bg-[#B5123B]' : 'bg-[#E11D48]'
  }));

  const getCategoryName = (cat) => {
    if (!cat) return '';
    return cat.title || t('categoryNames', cat.id, cat.name);
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* 260px Fixed Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-[260px] border-r flex flex-col justify-between transition-all duration-200 select-none ${
          isDark
            ? 'bg-[#0B132B] border-slate-800 text-slate-100'
            : 'bg-white text-slate-800'
        } ${mobileOpen ? 'translate-x-0 visible' : '-translate-x-full invisible lg:visible pointer-events-none lg:pointer-events-auto'} lg:translate-x-0`}
        style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
      >
        {/* Top Header & Navigation */}
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          
          {/* 1. Minimalist Brand Logo */}
          <div
            className="h-16 flex items-center justify-between px-5 border-b dark:border-slate-800 shrink-0"
            style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
          >
            <div
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 cursor-pointer group"
              title={t('dashboard', 'returnHome', 'Return to Homepage')}
            >
              {/* Official Health2App Emblem */}
              <HealthOrbitLogo className="w-8 h-8" idPrefix="min-sidebar-logo" />

              <div className="flex items-center leading-none">
                <span
                  className={`text-[17px] font-bold tracking-tight ${isDark ? 'text-white' : ''}`}
                  style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
                >
                  {BRAND.prefix}
                </span>
                <span
                  className="text-[10px] font-black text-white px-1.5 py-0.5 rounded-full ml-1"
                  style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                >
                  {BRAND.suffix}™
                </span>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2. Primary CTA: Sleek "+ New Assessment Chat" button */}
          <div className="p-3.5 pb-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onNewChat();
                if (mobileOpen) setMobileOpen(false);
              }}
              className="w-full py-2.5 px-3.5 rounded-full text-white text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group"
              style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
            >
              <Plus className="w-4 h-4 text-rose-100 group-hover:rotate-90 transition-transform stroke-[2.5]" />
              <span>{t('dashboard', 'newChat', 'New Assessment Chat')}</span>
            </button>
          </div>

          {/* 3. Main Menu: Library (Saved Reports & Past Chats) */}
          <div className="px-3.5 py-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                onOpenLibrary();
                if (mobileOpen) setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeView === 'library'
                  ? 'dark:bg-slate-800 dark:text-rose-300 font-bold border dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
              style={
                activeView === 'library' && !isDark
                  ? {
                      backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                      color: 'var(--landing-primary, #B5123B)',
                      borderColor: 'var(--landing-border, #F5C4D0)',
                    }
                  : undefined
              }
            >
              <BookMarked
                className="w-4 h-4 dark:text-rose-400"
                style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
              />
              <span>{t('dashboard', 'library', 'Library')}</span>
              <span className="ml-auto text-[10px] text-slate-400 dark:text-slate-500 font-medium">{t('dashboard', 'savedReports', 'Saved Reports')}</span>
            </button>
          </div>

          {/* 4. Health Focus Categories (Compact Dropdown Selector) */}
          <div ref={dropdownRef} className="px-3.5 py-3 relative">
            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {t('dashboard', 'healthFocus', 'Health Focus Categories')}
              </span>
              <span
                className="text-[10px] font-bold dark:text-rose-300 dark:bg-slate-800 border dark:border-slate-700 px-1.5 py-0.5 rounded-full font-mono"
                style={
                  !isDark
                    ? {
                        color: 'var(--landing-primary, #B5123B)',
                        backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                        borderColor: 'var(--landing-border, #F5C4D0)',
                      }
                    : undefined
                }
              >
                {dashboardCategories.length}
              </span>
            </div>

            {/* Dropdown Trigger Button */}
            <button
              type="button"
              onClick={() => setCategoriesDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={categoriesDropdownOpen}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition-all cursor-pointer text-left ${
                categoriesDropdownOpen
                  ? 'bg-white dark:bg-slate-800 shadow-xs'
                  : 'dark:bg-slate-800/80 dark:hover:bg-slate-800 dark:border-slate-700 text-slate-800 dark:text-slate-200'
              }`}
              style={
                !isDark
                  ? categoriesDropdownOpen
                    ? { borderColor: 'var(--landing-primary, #B5123B)' }
                    : {
                        backgroundColor: 'var(--landing-background, #FFF7F9)',
                        borderColor: 'var(--landing-border, #F5C4D0)',
                      }
                  : undefined
              }
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {activeCategory ? (
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}
                  />
                ) : (
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                  />
                )}
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                  {activeCategory ? getCategoryName(activeCategory) : t('dashboard', 'allCategories', 'All Health Categories')}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 transition-transform duration-200 ${
                  categoriesDropdownOpen ? 'rotate-180' : ''
                }`}
                style={categoriesDropdownOpen && !isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
              />
            </button>

            {/* Dropdown Menu */}
            {categoriesDropdownOpen && (
              <div
                role="listbox"
                className="mt-2 bg-white dark:bg-[#0F1C36] border rounded-xl shadow-xs p-1.5 space-y-0.5"
                style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
              >
                {/* Option 1: All Categories (General Guidance Mode) */}
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(null);
                    if (mobileOpen) setMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer text-left ${
                    !activeCategory && activeView === 'workspace'
                      ? 'font-bold border'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  style={
                    !activeCategory && activeView === 'workspace'
                      ? {
                          backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                          color: 'var(--landing-primary, #B5123B)',
                          borderColor: 'var(--landing-border, #F5C4D0)',
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                    />
                    <span className="font-semibold leading-snug">{t('dashboard', 'allCategories', 'All Categories (General Guidance)')}</span>
                  </div>
                  {!activeCategory && activeView === 'workspace' && (
                    <Check className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                  )}
                </button>

                <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />

                {/* Official Health Focus Categories */}
                {dashboardCategories.map((cat) => {
                  const isSelected = activeCategory?.id === cat.id && activeView === 'workspace';

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat);
                        if (mobileOpen) setMobileOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer text-left ${
                        isSelected
                          ? 'font-semibold border'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                      style={
                        isSelected
                          ? {
                              backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                              color: 'var(--landing-primary, #B5123B)',
                              borderColor: 'var(--landing-border, #F5C4D0)',
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}
                        />
                        <span className="truncate">{getCategoryName(cat)}</span>
                      </div>

                      {isSelected && (
                        <Check className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Flexible Spacer */}
          <div className="flex-1" />

        </div>

        {/* 5. Bottom Footer: Profile Settings */}
        <div
          className="p-3 border-t dark:border-slate-800 shrink-0 space-y-1.5"
          style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
        >
          {/* Profile Settings with Avatar */}
          <button
            type="button"
            onClick={() => {
              onOpenProfile();
              if (mobileOpen) setMobileOpen(false);
            }}
            className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs font-bold shrink-0">
                {user?.email ? user.email.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {user?.name || 'Patient Account'}
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
                  {t('dashboard', 'profileSettings', 'Profile & Settings')}
                </div>
              </div>
            </div>
            
            <Settings className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 shrink-0" />
          </button>

        </div>

      </aside>
    </>
  );
}
