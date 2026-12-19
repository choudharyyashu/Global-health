import React, { useState, useEffect } from 'react';
import { ArrowRight, HeartPulse } from 'lucide-react';
import { getClientCategories, localizeCategories } from '../ExploreCategories';
import { PORTAL_CATEGORIES } from '../../data/portalCategories';
import { apiUrl } from '../../config/api';
import { useLanguage } from '../../context/LanguageContext';
import LandingLibraryModal from './LandingLibraryModal';
import { getLandingCopy } from '../../i18n/landingTranslations';

export const EXPLORE_CARDS = [
  {
    id: 'ai-health-search',
    categoryId: 'symptoms',
    title: 'Health Search',
    subtitle: 'Ask your health questions',
    bgClass: 'from-[#EDF6FF] to-[#DFEEFF] border-[#CFE5FC]',
    arrowBg: '#0284C7',
    iconSrc: '/assets/icons/01_AI_Health_Brain.png',
    iconClip: 'inset(2% 2% 2% 2%)',
    action: 'ai-search',
  },
  {
    id: 'symptoms-diseases',
    categoryId: 'symptoms',
    title: 'Symptoms & Diseases',
    subtitle: 'Know what your symptoms may mean',
    bgClass: 'from-[#FFF1F4] to-[#FCE3EA] border-[#F8CCD8]',
    arrowBg: '#E11D48',
    iconSrc: '/assets/icons/02_Symptoms_Stethoscope.png',
    iconClip: 'inset(2% 2% 2% 12%)',
    action: 'navigate',
  },
  {
    id: 'my-medicines',
    categoryId: 'medicines',
    title: 'My Medicines',
    subtitle: 'Uses, precautions and side effects',
    bgClass: 'from-[#FFF8EC] to-[#FDEFD5] border-[#F9DFB4]',
    arrowBg: '#F59E0B',
    iconSrc: '/assets/icons/03_My_Medicines.png',
    iconClip: 'inset(2% 2% 2% 2%)',
    action: 'navigate',
  },
  {
    id: 'my-lab-tests',
    categoryId: 'medicine-tests',
    title: 'My Lab Tests',
    subtitle: 'Learn about your medical tests',
    bgClass: 'from-[#F8EFFF] to-[#F1E2FC] border-[#E4C9F9]',
    arrowBg: '#9333EA',
    iconSrc: '/assets/icons/04_My_Lab_Tests.png',
    iconClip: 'inset(2% 2% 2% 2%)',
    action: 'navigate',
  },
  {
    id: 'my-nri-health',
    categoryId: 'nri-health',
    title: 'My NRI Health',
    subtitle: 'Health guidance across countries',
    bgClass: 'from-[#ECFBF9] to-[#DCF4F1] border-[#BEE7E2]',
    arrowBg: '#0D9488',
    iconSrc: '/assets/icons/05_My_NRI_Health.png',
    iconClip: 'inset(2% 2% 2% 2%)',
    action: 'navigate',
  },
  {
    id: 'my-health-schemes',
    categoryId: 'health-schemes-india',
    title: 'My Health Schemes',
    subtitle: 'Discover healthcare benefits and support',
    bgClass: 'from-[#FFF9E6] to-[#FEF1CC] border-[#F9E1A3]',
    arrowBg: '#D97706',
    iconSrc: '/assets/icons/06_My_Health_Schemes.png',
    iconClip: 'inset(2% 2% 2% 17%)',
    action: 'navigate',
  },
  {
    id: 'my-private-health',
    categoryId: 'private-health',
    title: 'My Private Health',
    subtitle: 'Sensitive health questions with privacy',
    bgClass: 'from-[#FFF0F4] to-[#FDE2E9] border-[#F8C8D6]',
    arrowBg: '#E11D48',
    iconSrc: '/assets/icons/07_My_Private_Health.png',
    iconClip: 'inset(2% 2% 2% 2%)',
    action: 'navigate',
  },
  {
    id: 'my-personal-health',
    categoryId: 'personal-health',
    title: 'My Personal Health',
    subtitle: 'Everyday wellness and prevention',
    bgClass: 'from-[#EEF6FF] to-[#E1EEFD] border-[#C9E0FA]',
    arrowBg: '#2563EB',
    Icon: HeartPulse,
    action: 'navigate',
  },
];

export const RESEARCH_CARD = {
  id: 'my-medical-research',
  categoryId: 'my-research',
  title: 'My Medical Research',
  subtitle: 'Latest medical research in simple words',
};

export default function LandingExploreHealth({
  onSelectCategory,
  onOpenInlineSearch,
  libraryModalOpen,
  onCloseLibraryModal,
  onOpenLibraryModal,
}) {
  const { t, currentLang } = useLanguage();
  const copy = getLandingCopy(currentLang);
  const [remoteCategories, setRemoteCategories] = useState(null);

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
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && libraryModalOpen && onCloseLibraryModal) {
        onCloseLibraryModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [libraryModalOpen, onCloseLibraryModal]);

  const allCategories = localizeCategories(remoteCategories || getClientCategories(t), t);

  const buildCategoryPayload = (categoryId, fallbackTitle, fallbackDesc) => {
    const foundClient = allCategories.find((c) => c.id === categoryId);
    const foundPortal = PORTAL_CATEGORIES.find((c) => c.id === categoryId);
    if (foundClient || foundPortal) {
      const merged = { ...(foundPortal || {}), ...(foundClient || {}) };
      return {
        ...merged,
        id: categoryId,
        name: merged.title || merged.name || fallbackTitle,
        title: merged.title || merged.name || fallbackTitle,
        description: merged.desc || merged.description || fallbackDesc,
      };
    }
    return {
      id: categoryId,
      name: fallbackTitle,
      title: fallbackTitle,
      description: fallbackDesc,
    };
  };

  const handleCardClick = (card) => {
    if (card.action === 'ai-search' && onOpenInlineSearch) {
      onOpenInlineSearch();
      return;
    }
    if (onSelectCategory) {
      onSelectCategory(buildCategoryPayload(card.categoryId, card.title, card.subtitle));
    }
  };

  return (
    <section
      id="explore-health"
      className="py-3.5 sm:py-8 lg:py-10 max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-10"
    >
      {/* Section Heading */}
      <div className="flex items-center justify-between gap-4 mb-2.5 sm:mb-5">
        <div className="flex items-center gap-3 flex-1">
          <h2 className="text-[17px] sm:text-[28px] lg:text-[32px] font-extrabold tracking-tight landing-primary-text">
            {copy.exploreHeading}
          </h2>
          <div
            className="hidden sm:block h-[2px] flex-1 max-w-xs rounded-full opacity-25"
            style={{ background: 'var(--landing-primary)' }}
            aria-hidden="true"
          />
        </div>

        <button
          type="button"
          onClick={onOpenLibraryModal}
          className="inline-flex items-center min-h-[40px] gap-1.5 text-xs sm:text-[15px] font-bold landing-primary-text hover:underline cursor-pointer shrink-0"
        >
          <span>{copy.healthLibrary}</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3.5 lg:gap-5">
        {EXPLORE_CARDS.map((card) => {
          const localizedCard = copy.cards?.[card.id] || card;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card)}
              className={`landing-feature-card group relative w-full bg-gradient-to-br ${card.bgClass} border rounded-2xl p-2.5 sm:p-4 lg:p-5 text-left cursor-pointer shadow-[0_3px_10px_rgba(15,23,42,0.04)] flex flex-row md:flex-col xl:flex-row items-center justify-between gap-2 sm:gap-3 min-h-[76px] sm:min-h-[112px] lg:min-h-[144px]`}
            >
              <div className="flex flex-row md:flex-col xl:flex-row items-center gap-2 sm:gap-3 lg:gap-4 w-full min-w-0">
                <div className="w-11 h-11 sm:w-16 sm:h-16 lg:w-[84px] lg:h-[84px] flex items-center justify-center shrink-0">
                  {card.iconSrc ? (
                    <img
                      src={card.iconSrc}
                      alt=""
                      className="w-full h-full object-contain mix-blend-multiply select-none"
                      style={{ clipPath: card.iconClip }}
                      loading="eager"
                    />
                  ) : (
                    <card.Icon className="w-9 h-9 sm:w-12 sm:h-12 lg:w-16 lg:h-16" style={{ color: card.arrowBg }} strokeWidth={1.7} aria-hidden="true" />
                  )}
                </div>

                <div className="min-w-0 flex-1 w-full text-left md:text-center xl:text-left">
                  <h3 className="text-[13px] sm:text-[15px] lg:text-[17.5px] font-extrabold text-slate-900 leading-[1.2] break-words">
                    {localizedCard.title}
                  </h3>
                  <p className="hidden sm:block mt-1 text-[12.5px] lg:text-[13.5px] text-slate-600 font-medium leading-snug line-clamp-2">
                    {localizedCard.subtitle}
                  </p>
                </div>
              </div>

              {/* Circular Action Arrow */}
              <span
                className="hidden xl:inline-flex w-8 h-8 rounded-full items-center justify-center text-white shrink-0 shadow-2xs transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ backgroundColor: card.arrowBg }}
                aria-hidden="true"
              >
                <ArrowRight className="w-4 h-4 stroke-[2.6]" />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => handleCardClick(RESEARCH_CARD)}
        className="mt-3 sm:mt-4 w-full flex items-center gap-3 rounded-2xl border bg-white px-3 sm:px-5 py-2.5 text-left cursor-pointer hover:bg-slate-50"
        style={{ borderColor: 'var(--landing-border)' }}
      >
        <img
          src="/assets/icons/08_My_Medical_Research.png"
          alt=""
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain mix-blend-multiply shrink-0"
          style={{ clipPath: 'inset(2% 2% 2% 10%)' }}
        />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] sm:text-[16px] font-extrabold text-slate-900">
            {copy.cards?.[RESEARCH_CARD.id]?.title || RESEARCH_CARD.title}
          </span>
          <span className="block text-xs sm:text-[13.5px] text-slate-600">
            {copy.cards?.[RESEARCH_CARD.id]?.subtitle || RESEARCH_CARD.subtitle}
          </span>
        </span>
        <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--landing-primary)' }} />
      </button>

      {/* Health Library / All Categories Modal (Preserves full API-backed category browsing) */}
      <LandingLibraryModal
        isOpen={libraryModalOpen}
        onClose={onCloseLibraryModal}
        onSelectCategory={onSelectCategory}
        categoriesOverride={allCategories}
      />
    </section>
  );
}
