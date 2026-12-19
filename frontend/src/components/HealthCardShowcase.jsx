import React, { useState, useEffect } from 'react';
import { useTx } from '../i18n/useTx';
import {
  BookOpen,
  ListCheck,
  Search,
  AlertTriangle,
  ShieldCheck,
  XCircle,
  Users,
  CheckSquare,
  Lightbulb,
  Clock,
  ArrowRight,
  Brain,
  Heart,
  Thermometer,
  Activity,
  Layers,
  ChevronRight,
  Home,
  Check,
  Stethoscope
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSafetyCopy } from '../i18n/safetyCopy';
import CardFooter from './common/CardFooter';
import { getLocalizedCard, getLocalizedCatalog } from '../data/clinicalCardsCatalog';

export default function HealthCardShowcase({ 
  query = '', 
  onPrepareVisit, 
  initialCardId = null,
  showCardSelector = true,
  onNavigateHome = null,
}) {
  const tx = useTx();
  const { t, currentLang } = useLanguage();
  const safety = getSafetyCopy(currentLang);
  const [activeTab, setActiveTab] = useState('answer');
  const activeCatalog = getLocalizedCatalog(currentLang);
  const [selectedCardId, setSelectedCardId] = useState(() => {
    if (initialCardId && activeCatalog[initialCardId]) return initialCardId;
    return 'H-032';
  });

  // Automatically match the card based on the symptom query
  useEffect(() => {
    if (!query) return;
    const q = query.toLowerCase();
    if (q.includes('chest') || q.includes('heart') || q.includes('angina') || q.includes('arm pain')) {
      setSelectedCardId('H-001');
    } else if (q.includes('fever') || q.includes('chills') || q.includes('temperature') || q.includes('infection')) {
      setSelectedCardId('H-014');
    } else if (q.includes('stomach') || q.includes('abdomen') || q.includes('acidity') || q.includes('gastric') || q.includes('cramp')) {
      setSelectedCardId('H-045');
    } else if (q.includes('headache') || q.includes('migraine') || q.includes('head pain')) {
      setSelectedCardId('H-032');
    }
  }, [query]);

  const activeCard = getLocalizedCard(selectedCardId, currentLang);
  const [checkedSymptoms, setCheckedSymptoms] = useState({});

  // Reset checklist when card changes
  useEffect(() => {
    const initialCheck = {};
    activeCard.checklistItems.forEach(item => {
      initialCheck[item.id] = false;
    });
    setCheckedSymptoms(initialCheck);
  }, [selectedCardId]);

  const tabs = [
    { id: 'answer', label: t('cards', 'tabAnswer', 'Answer'), icon: BookOpen },
    { id: 'common', label: t('cards', 'tabCauses', 'Common Causes'), icon: ListCheck },
    { id: 'missed', label: t('cards', 'oftenMissedTitle', 'Often-Missed Causes'), icon: Search },
    { id: 'warning', label: t('cards', 'tabRedFlags', 'Warning Signs'), icon: AlertTriangle },
    { id: 'steps', label: t('cards', 'tabSafeSteps', 'Safe Steps Now'), icon: ShieldCheck },
    { id: 'donot', label: t('cards', 'doNotDoTitle', 'Do Not Do'), icon: XCircle },
    { id: 'groups', label: t('cards', 'tabSpecialGroups', 'Special Groups'), icon: Users },
    { id: 'mycheck', label: t('cards', 'tabChecklist', 'My Check'), icon: CheckSquare }
  ];

  const handleCheckboxToggle = (key) => {
    setCheckedSymptoms(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const hasRedFlagChecked = activeCard.checklistItems.some(
    item => item.red && checkedSymptoms[item.id]
  );

  const handlePrepareDoctorVisit = () => {
    const selectedLabels = activeCard.checklistItems
      .filter(item => checkedSymptoms[item.id])
      .map(item => item.label);

    const symptomString = selectedLabels.length > 0
      ? `${activeCard.title} with these symptoms ticked: ${selectedLabels.join(', ')}`
      : `${activeCard.title} `;

    if (onPrepareVisit) {
      onPrepareVisit(symptomString);
    } else {
      window.print();
    }
  };

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    const el = document.getElementById(`card-section-${tabId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const CardIcon = activeCard.icon || Brain;

  return (
    <div className="w-full space-y-4 animate-fadeIn">
      
      {/* Card switcher */}
      {showCardSelector && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border shadow-2xs"
          style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}
            />
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {t('cards', 'engineBanner', 'Health education cards')}
            </span>
            <span className="text-xs text-slate-500">
              ({t('cards', 'cardEngine', 'Medical review pending')})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {Object.values(activeCatalog).map((c) => {
              const isSelected = selectedCardId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCardId(c.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'landing-nav-pill-active text-white'
                      : 'bg-slate-50 text-slate-700 border hover:bg-white'
                  }`}
                  style={!isSelected ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
                >
                  {c.title.split('&')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Health Card matching Landing Page Theme */}
      <div
        id="health-card-main"
        className="rounded-[28px] p-4 sm:p-6 lg:p-7 border shadow-sm space-y-5 max-w-full overflow-hidden"
        style={{
          backgroundColor: 'var(--landing-background, #FFF7F9)',
          borderColor: 'var(--landing-border, #F5C4D0)',
        }}
      >
        
        {/* Breadcrumb Path */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 flex-wrap">
          <button
            type="button"
            onClick={() => (onNavigateHome ? onNavigateHome() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="inline-flex items-center justify-center gap-1 min-w-[32px] min-h-[32px] hover:underline cursor-pointer"
            style={{ color: 'var(--landing-primary, #B5123B)' }}
            aria-label={tx("Home")}
          >
            <Home className="w-3.5 h-3.5" />
          </button>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <button
            type="button"
            onClick={() => handleTabSelect('answer')}
            className="min-h-[32px] hover:underline cursor-pointer text-slate-600"
          >
            {activeCard.category}
          </button>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <button
            type="button"
            onClick={() => handleTabSelect('common')}
            className="min-h-[32px] hover:underline cursor-pointer text-slate-600"
          >
            {activeCard.subcategory}
          </button>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <span className="font-bold landing-primary-text">{activeCard.title}</span>
        </div>

        {/* Hero Banner: Illustration/Photo + Title + At a Glance Box */}
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-[24px] p-4 sm:p-6 border shadow-2xs"
          style={{
            borderColor: 'var(--landing-border, #F5C4D0)',
            background: 'linear-gradient(120deg, var(--landing-secondary, #FCE8EE) 0%, #FFFFFF 100%)',
          }}
        >
          
          {/* Clinical Visual Image */}
          <div className="md:col-span-3">
            <div
              className="relative w-full h-36 sm:h-40 rounded-2xl overflow-hidden bg-white border shadow-2xs p-1.5"
              style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
            >
              <img
                src={activeCard.image}
                srcSet={`${activeCard.image} 1x, ${activeCard.image} 2x`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 240px, 320px"
                alt={activeCard.title}
                className="w-full h-full object-contain object-center"
                style={{ imageRendering: '-webkit-optimize-contrast' }}
                loading="eager"
              />
            </div>
          </div>

          {/* Center Title & Clinical Question */}
          <div className="md:col-span-5 space-y-2 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full landing-badge-soft text-xs font-extrabold">
              <span>{t('cards', 'healthCardPrefix', 'Health Card')} {activeCard.id}</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black landing-primary-text tracking-tight">
              {activeCard.title}
            </h2>

            <p className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">
              {activeCard.question}
            </p>
          </div>

          {/* Right: Head Anatomy Illustration + At a Glance Box */}
          <div className="md:col-span-4 flex items-center gap-3">
            {activeCard.illustration ? (
              <div className="shrink-0 hidden sm:flex items-center justify-center w-16 h-20">
                <img
                  src={activeCard.illustration}
                  srcSet={`${activeCard.illustration} 1x, ${activeCard.illustration} 2x`}
                  alt={tx("Anatomy illustration")}
                  className="w-full h-full object-contain"
                  style={{ imageRendering: '-webkit-optimize-contrast' }}
                  loading="eager"
                />
              </div>
            ) : (
              <div
                className="w-10 h-10 rounded-xl hidden sm:flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                  color: 'var(--landing-primary, #B5123B)',
                }}
              >
                <CardIcon className="w-5 h-5 stroke-[2.2]" />
              </div>
            )}

            <div
              className="flex-1 p-3.5 sm:p-4 rounded-2xl border space-y-1.5 text-left shadow-2xs"
              style={{
                backgroundColor: 'var(--landing-background, #FFF7F9)',
                borderColor: 'var(--landing-border, #F5C4D0)',
              }}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black landing-primary-text uppercase tracking-wider">
                  {t('cards', 'atAGlanceTitle', 'At a Glance')}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-800 leading-relaxed">
                {activeCard.atAGlance}
              </p>
            </div>
          </div>

        </div>

        {/* Interactive Tab Navigation Bar */}
        <div
          className="flex flex-wrap items-center gap-2 pb-3 border-b"
          style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSelect(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'landing-nav-pill-active text-white'
                    : 'bg-white text-slate-700 border hover:bg-slate-50'
                }`}
                style={!isActive ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Content Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Left Column: Quick Answer */}
          <div
            id="card-section-answer"
            className={`lg:col-span-4 bg-white rounded-2xl p-4 sm:p-5 border shadow-xs flex flex-col justify-between text-left transition-all ${
              activeTab === 'answer' ? 'ring-2 ring-offset-1' : ''
            }`}
            style={{
              borderColor: activeTab === 'answer' ? 'var(--landing-primary, #B5123B)' : 'var(--landing-border, #F5C4D0)',
              '--tw-ring-color': 'var(--landing-primary, #B5123B)',
            }}
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                    color: 'var(--landing-primary, #B5123B)',
                  }}
                >
                  <Lightbulb className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h3 className="text-base font-extrabold landing-primary-text">{t('cards', 'tabAnswer', 'Quick Answer')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeCard.quickAnswer}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5" style={{ color: 'var(--landing-primary, #B5123B)' }} />
              <span>{t('cards', 'doctorReviewCredit', 'Medical review status: pending')}</span>
            </div>
          </div>

          {/* Right Column: Grid of Causes & Warnings */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Common Causes Card */}
            <div
              id="card-section-common"
              className={`bg-[#FFF9F5] rounded-2xl p-4 border border-amber-200/80 shadow-2xs text-left transition-all ${
                activeTab === 'common' ? 'ring-2 ring-offset-1' : ''
              }`}
              style={activeTab === 'common' ? { '--tw-ring-color': 'var(--landing-primary, #B5123B)' } : undefined}
            >
              <div className="flex items-center gap-2 mb-2 text-rose-800 font-extrabold text-sm">
                <ListCheck className="w-4 h-4 text-rose-600" />
                <span>{t('cards', 'causesTitle', 'Common Causes')}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                {activeCard.commonCauses.map((cause, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-rose-700 font-bold shrink-0">•</span>
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Often-Missed Causes Card */}
            <div
              id="card-section-missed"
              className={`bg-[#F8F9FE] rounded-2xl p-4 border border-blue-200/80 shadow-2xs text-left transition-all ${
                activeTab === 'missed' ? 'ring-2 ring-offset-1' : ''
              }`}
              style={activeTab === 'missed' ? { '--tw-ring-color': 'var(--landing-primary, #B5123B)' } : undefined}
            >
              <div className="flex items-center gap-2 mb-2 text-blue-800 font-extrabold text-sm">
                <Search className="w-4 h-4 text-blue-600" />
                <span>{t('cards', 'oftenMissedTitle', 'Often-Missed Causes')}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                {activeCard.oftenMissedCauses.map((cause, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-blue-700 font-bold shrink-0">•</span>
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Warning Signs Card */}
            <div
              id="card-section-warning"
              className={`bg-[#FFF5F5] rounded-2xl p-4 border border-red-200 shadow-2xs text-left transition-all ${
                activeTab === 'warning' ? 'ring-2 ring-offset-1' : ''
              }`}
              style={activeTab === 'warning' ? { '--tw-ring-color': 'var(--landing-primary, #B5123B)' } : undefined}
            >
              <div className="flex items-center gap-2 mb-2 text-red-800 font-extrabold text-sm">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span>{t('cards', 'tabRedFlags', 'Warning Signs – Seek Urgent Care')}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div className="p-2.5 rounded-xl bg-[#DC2626] text-white space-y-1">
                  <span className="block text-[11px] font-black uppercase tracking-wider">
                    {t('cards', 'redFlagsTitle', 'Emergency – Go to ER Now')}
                  </span>
                  <ul className="space-y-1 text-xs leading-snug">
                    {activeCard.emergencyRed.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-2.5 rounded-xl bg-[#FEF3C7] text-slate-900 space-y-1 border border-amber-300">
                  <span className="block text-[11px] font-black uppercase tracking-wider text-amber-900">
                    {t('cards', 'yellowFlagsTitle', 'See a Doctor Soon (24–48h)')}
                  </span>
                  <ul className="space-y-1 text-xs text-slate-800 leading-snug">
                    {activeCard.doctorSoonYellow.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Safe Steps & Do Not Do */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div
                id="card-section-steps"
                className={`p-3.5 rounded-2xl bg-[#F0FDF4] border border-emerald-200 text-left transition-all ${
                  activeTab === 'steps' ? 'ring-2 ring-offset-1' : ''
                }`}
                style={activeTab === 'steps' ? { '--tw-ring-color': 'var(--landing-primary, #B5123B)' } : undefined}
              >
                <div className="flex items-center gap-1.5 mb-1.5 text-emerald-800 font-bold text-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t('cards', 'tabSafeSteps', 'Safe Steps Now')}</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 leading-snug">
                  {activeCard.safeSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                id="card-section-donot"
                className={`p-3.5 rounded-2xl bg-[#FFF1F2] border border-rose-200 text-left transition-all ${
                  activeTab === 'donot' ? 'ring-2 ring-offset-1' : ''
                }`}
                style={activeTab === 'donot' ? { '--tw-ring-color': 'var(--landing-primary, #B5123B)' } : undefined}
              >
                <div className="flex items-center gap-1.5 mb-1.5 text-rose-800 font-bold text-xs">
                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>{t('cards', 'doNotDoTitle', 'Do Not Do')}</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 leading-snug">
                  {activeCard.doNotDo.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-rose-700 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Clinical Insights Bar */}
        <div
          id="card-section-groups"
          className={`grid grid-cols-1 md:grid-cols-3 gap-3 rounded-2xl transition-all ${
            activeTab === 'groups' ? 'ring-2 ring-offset-2 p-1' : ''
          }`}
          style={activeTab === 'groups' ? { '--tw-ring-color': 'var(--landing-primary, #B5123B)' } : undefined}
        >
          
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-2.5 text-left">
            <div className="p-2 rounded-xl bg-blue-100 text-blue-700 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-slate-900">
                {t('cards', 'specialGroupsTitle', 'Age & Special Groups')}
              </span>
              <p className="text-xs text-slate-600 leading-snug mt-0.5">
                {activeCard.specialGroups}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-2.5 text-left">
            <div
              className="p-2 rounded-xl shrink-0"
              style={{
                backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                color: 'var(--landing-primary, #B5123B)',
              }}
            >
              <Lightbulb className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold landing-primary-text">
                {t('cards', 'doctorInsightTitle', 'Good to know')}
              </span>
              <p className="text-xs text-slate-600 leading-snug mt-0.5">
                {activeCard.drPratapInsight}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-2.5 text-left">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700 shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-teal-900">
                {t('cards', 'practiceStoryTitle', 'Illustrative example (not a real patient)')}
              </span>
              <p className="text-xs text-slate-600 leading-snug mt-0.5">
                {activeCard.practiceStory}
              </p>
            </div>
          </div>

        </div>

        {hasRedFlagChecked && (
          <div role="alert" className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-red-700 text-white">
            <p className="text-sm font-bold flex-1 min-w-[200px]">{safety.urgentTitle}. {safety.emergencyBody}</p>
            <a href="tel:112" className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-white text-red-800 text-sm font-black">{safety.call112}</a>
          </div>
        )}

        {/* Interactive Symptom Checklist & Prepare for Doctor Visit Bar */}
        <div
          id="card-section-mycheck"
          className={`p-3.5 sm:p-4 rounded-2xl bg-white border shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 transition-all ${
            activeTab === 'mycheck' ? 'ring-2 ring-offset-1' : ''
          }`}
          style={{
            borderColor: 'var(--landing-border, #F5C4D0)',
            '--tw-ring-color': 'var(--landing-primary, #B5123B)',
          }}
        >
          
          <div className="flex items-center gap-2 shrink-0">
            <CheckSquare className="w-4 h-4" style={{ color: 'var(--landing-primary, #B5123B)' }} />
            <span className="text-xs sm:text-sm font-bold text-slate-900">
              {t('cards', 'mySymptomsCheck', 'My Symptoms (Check if you have):')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 flex-1">
            {activeCard.checklistItems.map((item) => (
              <label 
                key={item.id}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs cursor-pointer select-none transition-all ${
                  checkedSymptoms[item.id]
                    ? item.red
                      ? 'bg-rose-100 border-rose-400 text-rose-900 font-bold'
                      : 'font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
                style={
                  checkedSymptoms[item.id] && !item.red
                    ? {
                        backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                        borderColor: 'var(--landing-primary, #B5123B)',
                        color: 'var(--landing-primary-dark, #8B0D2C)',
                      }
                    : undefined
                }
              >
                <input
                  type="checkbox"
                  checked={Boolean(checkedSymptoms[item.id])}
                  onChange={() => handleCheckboxToggle(item.id)}
                  className="w-3.5 h-3.5 rounded"
                  style={{ accentColor: 'var(--landing-primary, #B5123B)' }}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={handlePrepareDoctorVisit}
            className={`w-full lg:w-auto px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer ${
              hasRedFlagChecked
                ? 'bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800'
                : 'landing-cta-btn'
            }`}
          >
            <span>{t('cards', 'prepareVisitBtn', 'Prepare for Doctor Visit')}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

        </div>

        <CardFooter
          contentId={activeCard.id}
          locale={currentLang}
          reviewStatus="pending"
        />

      </div>

    </div>
  );
}
