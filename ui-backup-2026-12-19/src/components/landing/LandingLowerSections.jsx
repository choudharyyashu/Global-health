import React from 'react';
import {
  Users,
  ChevronRight,
  ShieldCheck,
  Layers,
  Cpu,
  Globe,
  Baby,
  GraduationCap,
  Heart,
  Activity,
  Sparkles,
  UserCheck,
  Home,
  Search,
  BookOpen,
  MessageCircle,
  User,
  AlertCircle,
  Mail,
  ExternalLink,
} from 'lucide-react';
import LandingFooter from './LandingFooter';
import { BRAND } from '../../config/brand';
import { COMPANY_INFO, FOUNDER_INFO } from '../../config/company';
import { useLanguage } from '../../context/LanguageContext';
import { getLandingCopy } from '../../i18n/landingTranslations';

const LIFE_STAGES = [
  {
    id: 'baby-child',
    categoryId: 'parenting',
    title: 'Baby & Child Health',
    icon: Baby,
    bg: 'bg-[#FFF3E8] border-[#FADAC0]',
    iconColor: 'text-[#EA580C]',
  },
  {
    id: 'teenage',
    categoryId: 'life-stages',
    title: 'Teenage Health',
    icon: GraduationCap,
    bg: 'bg-[#EEF6FF] border-[#C9E1FC]',
    iconColor: 'text-[#2563EB]',
  },
  {
    id: 'womens-health',
    categoryId: 'womens-health',
    title: "Women's Health",
    icon: Heart,
    bg: 'bg-[#FFF0F5] border-[#F8CBE0]',
    iconColor: 'text-[#DB2777]',
  },
  {
    id: 'mens-health',
    categoryId: 'mens-health',
    title: "Men's Health",
    icon: Activity,
    bg: 'bg-[#ECFDF5] border-[#BDEBD9]',
    iconColor: 'text-[#059669]',
  },
  {
    id: 'health-after-40',
    categoryId: 'personal-health',
    title: 'Health After 40',
    icon: Sparkles,
    bg: 'bg-[#F5F3FF] border-[#DDD6FE]',
    iconColor: 'text-[#7C3AED]',
  },
  {
    id: 'senior-citizens',
    categoryId: 'family-health',
    title: "Senior Citizens' Health",
    icon: UserCheck,
    bg: 'bg-[#FFFBEB] border-[#FDE68A]',
    iconColor: 'text-[#D97706]',
  },
];

export default function LandingLowerSections({
  onSelectCategory,
  onOpenDisclaimer,
  onOpenAgeGate,
  onNavigate,
  onFocusSearch,
  onOpenLibrary,
  user,
}) {
  const { currentLang } = useLanguage();
  const copy = getLandingCopy(currentLang);

  const handleLifeStageClick = (stage) => {
    if (onSelectCategory) {
      onSelectCategory({
        id: stage.categoryId,
        name: stage.title,
        title: stage.title,
        description: `Doctor-curated guidance and educational health cards for ${stage.title}.`,
      });
    }
  };

  const handleOpenAllLifeStages = () => {
    if (onSelectCategory) {
      onSelectCategory({
        id: 'life-stages',
        name: 'Your Health at Every Stage of Life',
        title: 'My Life Stages',
        description: 'Adolescent growth, midlife wellness, and healthy aging guidance curated by Dr. Pratap Madhukar.',
      });
    }
  };

  return (
    <>
      {/* ================= LOWER PROMOTIONAL SECTIONS ================= */}
      <section className="pb-5 sm:pb-10 max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-10 space-y-4 sm:space-y-6">
        <div>
          {/* Your Health at Every Stage of Life */}
          <div
            id="life-stages"
            className="bg-white rounded-2xl border shadow-[0_6px_22px_rgba(15,23,42,0.05)] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between"
            style={{ borderColor: 'var(--landing-border)' }}
          >
            <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
              <button
                type="button"
                onClick={handleOpenAllLifeStages}
                className="flex items-center gap-2.5 text-left group cursor-pointer"
              >
                <div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: 'var(--landing-secondary)',
                    color: 'var(--landing-primary)',
                  }}
                >
                  <Users className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5" />
                </div>
                <h3 className="text-[16px] sm:text-[20px] lg:text-[21px] font-extrabold text-slate-900 leading-tight group-hover:underline">
                  {copy.lifeStagesTitle}
                </h3>
              </button>

              <button
                type="button"
                onClick={handleOpenAllLifeStages}
                aria-label="Explore Life Stage Health Guides"
                className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer shrink-0"
                style={{ color: 'var(--landing-primary)' }}
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* 6 Life Stages Interactive Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 flex-1">
              {LIFE_STAGES.map((stage) => {
                const Icon = stage.icon;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleLifeStageClick(stage)}
                    className={`group rounded-xl border ${stage.bg} p-2.5 sm:p-3.5 flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 transition-all hover:-translate-y-0.5 hover:shadow-sm cursor-pointer`}
                  >
                    <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 flex items-center justify-center shadow-2xs transition-transform group-hover:scale-105">
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stage.iconColor}`} />
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-bold text-slate-800 leading-tight">
                      {copy.stages?.[stage.id] || stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM TRUST INDICATOR BAR ================= */}
        <div
          className="bg-white rounded-2xl border shadow-[0_4px_18px_rgba(15,23,42,0.04)] px-4 sm:px-7 py-3.5 sm:py-4.5"
          style={{ borderColor: 'var(--landing-border)' }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/90 gap-y-3 lg:gap-y-0">
            <div className="flex items-center justify-start lg:justify-center gap-2.5 sm:gap-3 px-2 py-1">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.9} />
              <span className="text-[12.5px] sm:text-[15px] font-bold text-slate-800">
                {copy.trust1}
              </span>
            </div>

            <div className="flex items-center justify-start lg:justify-center gap-2.5 sm:gap-3 px-2 py-1">
              <Layers className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.9} />
              <span className="text-[12.5px] sm:text-[15px] font-bold text-slate-800">
                {copy.trust2}
              </span>
            </div>

            <div className="flex items-center justify-start lg:justify-center gap-2.5 sm:gap-3 px-2 py-1">
              <Cpu className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.9} />
              <span className="text-[12.5px] sm:text-[15px] font-bold text-slate-800">
                {copy.trust3}
              </span>
            </div>

            <div className="flex items-center justify-start lg:justify-center gap-2.5 sm:gap-3 px-2 py-1">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" style={{ color: 'var(--landing-primary)' }} strokeWidth={1.9} />
              <span className="text-[12.5px] sm:text-[15px] font-bold text-slate-800">
                {copy.trust4}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPACT ABOUT & GOVERNANCE FOOTER (Matches Header Anchors) ================= */}
      <LandingFooter
        onOpenDisclaimer={onOpenDisclaimer}
        onOpenAgeGate={onOpenAgeGate}
        onNavigate={onNavigate}
      />

      {/* ================= MOBILE FIXED BOTTOM NAV BAR (Matches Image 1) ================= */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] grid grid-cols-5 items-center shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold cursor-pointer"
          style={{ color: 'var(--landing-primary)' }}
        >
          <Home className="w-4.5 h-4.5" />
          <span>{copy.mobileHome}</span>
        </button>

        <button
          type="button"
          onClick={onFocusSearch}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-slate-600 cursor-pointer"
        >
          <Search className="w-4.5 h-4.5" />
          <span>{copy.mobileSearch}</span>
        </button>

        <button
          type="button"
          onClick={onOpenLibrary}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-slate-600 cursor-pointer"
        >
          <BookOpen className="w-4.5 h-4.5" />
          <span>{copy.mobileLibrary}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onSelectCategory &&
            onSelectCategory({
              id: 'symptoms',
              name: 'My Symptoms',
              title: 'My Symptoms',
              description: 'Quick symptom guidance and WhatsApp-ready doctor summaries.',
            })
          }
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-slate-600 cursor-pointer"
        >
          <MessageCircle className="w-4.5 h-4.5" />
          <span>{copy.mobileWhatsApp}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigate &&
            onNavigate(
              user ? (user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard') : '/login'
            )
          }
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-slate-600 cursor-pointer"
        >
          <User className="w-4.5 h-4.5" />
          <span>{user ? 'Account' : 'Profile'}</span>
        </button>
      </nav>
    </>
  );
}
