import React, { useState, useMemo } from 'react';
import {
  FileText,
  CheckCircle,
  Tag,
  Database,
  Activity,
  ArrowUpRight,
  TrendingUp,
  Cpu,
  ShieldAlert,
  ShieldCheck,
  UploadCloud,
  BookOpen,
  Sliders,
  ChevronRight,
  Sparkles,
  Layers,
  Clock
} from 'lucide-react';
import { useAdminStore } from '../store/adminStore';
import { useLanguage } from '../../context/LanguageContext';

export default function DashboardScreen({ navigateTo, showToast }) {
  const { t } = useLanguage();
  const {
    totalDocuments,
    approvedDocuments,
    knowledgeTopicsCount,
    totalChunks,
    indexedContentPercent,
    backendTelemetry,
    aiConfig,
    feedback,
    updateFeedbackStatus,
    categoryCounts,
    activities,
    clearActivities,
  } = useAdminStore();

  const [fbSearch, setFbSearch] = useState('');
  const [fbStatusFilter, setFbStatusFilter] = useState('all');
  const [fbPage, setFbPage] = useState(1);
  const filteredFeedback = useMemo(() => {
    const q = fbSearch.trim().toLowerCase();
    return (feedback || []).filter((fb) => {
      const matchesStatus = fbStatusFilter === 'all' || fb.status === fbStatusFilter;
      const matchesQuery = !q ||
        (fb.category || '').toLowerCase().includes(q) ||
        (fb.message || '').toLowerCase().includes(q) ||
        (fb.email || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [feedback, fbSearch, fbStatusFilter]);
  const fbTotalPages = Math.max(1, Math.ceil(filteredFeedback.length / 5));
  const paginatedFeedback = filteredFeedback.slice((fbPage - 1) * 5, fbPage * 5);

  const measuredApprovalPercent = totalDocuments > 0
    ? ((approvedDocuments / totalDocuments) * 100).toFixed(1)
    : '0.0';
  const activeModel = backendTelemetry?.model || 'Not Connected';
  const activeProvider = backendTelemetry?.provider || 'Unavailable';
  const embeddingActive = Boolean(backendTelemetry?.embeddingConfigured);
  const retrievalLabel = embeddingActive ? 'Hybrid (FULLTEXT + Embeddings)' : 'MySQL FULLTEXT / Keyword';
  const totalCardsCount = backendTelemetry?.kbStats?.totalCards;

  // Category translation helper
  const getCategoryName = (cat) => {
    if (cat === 'Medical Research') return t('admin', 'catMedicalResearch', 'Medical Research');
    if (cat === 'Health Guidelines') return t('admin', 'catHealthGuidelines', 'Health Guidelines');
    if (cat === 'Educational Content') return t('admin', 'catEducationalContent', 'Educational Content');
    if (cat === 'Other Content') return t('admin', 'catOtherContent', 'Other Content');
    return cat;
  };

  const getActionLabel = (actAction) => {
    if (actAction.includes('Indexed')) return t('admin', 'actDocIndexed', 'Document Indexed');
    if (actAction.includes('Uploaded')) return t('admin', 'actDocUploaded', 'Document Uploaded');
    if (actAction.includes('User')) return t('admin', 'actUserChanged', 'User Role Changed');
    if (actAction.includes('AI')) return t('admin', 'actAIUpdated', 'AI Config Updated');
    return actAction;
  };

  // Color mapping for content distribution (Health2App™ clinical palette)
  const categoryPalette = {
    'Medical Research': { bg: 'bg-[#B5123B]', fill: '#B5123B', text: 'text-[#B5123B]' },
    'Health Guidelines': { bg: 'bg-[#2563EB]', fill: '#2563EB', text: 'text-[#2563EB]' },
    'Educational Content': { bg: 'bg-[#B45309]', fill: '#B45309', text: 'text-[#B45309]' },
    'Other Content': { bg: 'bg-slate-500', fill: '#64748B', text: 'text-slate-600' }
  };

  const totalCatDocs = Object.values(categoryCounts).reduce((a, b) => a + b, 0) || 1;

  // Compute SVG Donut Chart slices
  let accumulatedAngle = 0;
  const donutSlices = Object.entries(categoryCounts).map(([cat, count]) => {
    const fraction = count / totalCatDocs;
    const degrees = fraction * 360;
    const startAngle = accumulatedAngle;
    accumulatedAngle += degrees;
    return {
      category: cat,
      count,
      percent: Math.round(fraction * 100),
      startAngle,
      degrees,
      color: categoryPalette[cat]?.fill || '#94a3b8'
    };
  });

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">

      {/* 1. TOP 3 CORE STATISTICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* Card 1: Total Documents */}
        <div className="bg-white dark:bg-[#0B132B] rounded-2xl p-5 border border-[color:var(--landing-border,#F5C4D0)] dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {t('admin', 'kpiTotalDocs', 'Total Documents')}
            </span>
            <div className="w-9 h-9 rounded-xl bg-[color:var(--landing-secondary,#FCE8EE)] text-[color:var(--landing-primary,#B5123B)] flex items-center justify-center">
              <FileText className="w-4 h-4 stroke-[2.3]" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-1">
            {totalDocuments}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{t('admin', 'kpiActiveAssets', 'Active knowledge assets')}</span>
          </div>
        </div>

        {/* Card 2: Approved Documents (All admin documents are approved knowledge sources) */}
        <div className="bg-white rounded-2xl p-5 border border-[color:var(--landing-border,#F5C4D0)] shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('admin', 'kpiApprovedDocs', 'Approved Documents')}</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 stroke-[2.3]" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">
            {approvedDocuments}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span>{t('admin', 'kpiApprovedSub', 'Clinically approved knowledge docs')}</span>
          </div>
        </div>

        {/* Card 3: Knowledge Topics */}
        <div className="bg-white rounded-2xl p-5 border border-[color:var(--landing-border,#F5C4D0)] shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t('admin', 'kpiKnowledgeTopics', 'Knowledge Topics')}</span>
            <div className="w-9 h-9 rounded-xl bg-pink-50 text-[color:var(--landing-primary-dark,#8B0D2C)] flex items-center justify-center">
              <Tag className="w-4 h-4 stroke-[2.3]" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">
            {knowledgeTopicsCount}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[color:var(--landing-primary-dark,#8B0D2C)]">
            <span>{t('admin', 'kpiTopicsSub', 'Categorized clinical tags')}</span>
          </div>
        </div>

      </div>

      {/* 2. CONTENT DISTRIBUTION DONUT CHART */}
      <div className="bg-white rounded-2xl p-6 border border-[color:var(--landing-border,#F5C4D0)] shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[color:var(--landing-primary-dark,#8B0D2C)]" />
              <span>{t('admin', 'contentDistributionTitle', 'Content Distribution')}</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {t('admin', 'contentDistributionSub', 'Knowledge base document share by clinical category.')}
            </p>
          </div>

          {/* Interactive Donut Illustration */}
          <div className="py-4 flex flex-col items-center justify-center">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {donutSlices.map((slice, idx) => {
                  const strokeDasharray = `${(slice.degrees / 360) * 282.7} 282.7`;
                  const strokeDashoffset = -((slice.startAngle / 360) * 282.7);
                  return (
                    <circle
                      key={idx}
                      cx="50"
                      cy="50"
                      r="45"
                      fill="transparent"
                      stroke={slice.color}
                      strokeWidth="10"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-500 hover:opacity-80"
                    />
                  );
                })}
              </svg>
              {/* Inner Center Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-900">{totalDocuments}</span>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{t('admin', 'docsLabel', 'DOCS')}</span>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full grid grid-cols-2 gap-2 mt-4 text-xs font-semibold">
              {donutSlices.map((slice, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: slice.color }}></span>
                  <div className="truncate">
                    <span className="text-slate-700">{getCategoryName(slice.category)}</span>
                    <span className="text-slate-500 ml-1 font-bold">({slice.count})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigateTo('library')}
            className="w-full mt-2 py-2 rounded-xl bg-[color:var(--landing-secondary,#FCE8EE)] text-[color:var(--landing-primary,#B5123B)] font-bold text-xs hover:bg-[color:var(--landing-background,#FFF7F9)] border border-[color:var(--landing-border,#F5C4D0)] transition-colors cursor-pointer text-center"
          >
            {t('admin', 'exploreLibraryBtn', 'Explore Library')}
          </button>
      </div>

      {/* 3. PATIENT FEEDBACK INBOX (Live from MariaDB /api/feedback) */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[color:var(--landing-border,#F5C4D0)] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-black text-slate-900">Patient Feedback Inbox</h3>
            <p className="text-xs text-slate-500">Submitted feedback stored in backend database</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input aria-label="Search feedback..."
              type="text"
              value={fbSearch}
              onChange={(e) => { setFbSearch(e.target.value); setFbPage(1); }}
              placeholder="Search feedback..."
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-[color:var(--landing-primary,#B5123B)]"
            />
            <select aria-label="Filter by status"
              value={fbStatusFilter}
              onChange={(e) => { setFbStatusFilter(e.target.value); setFbPage(1); }}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white outline-none"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="reviewed">Reviewed</option>
              <option value="resolved">Resolved</option>
            </select>
            <span className="px-2.5 py-1 rounded-full bg-[color:var(--landing-secondary,#FCE8EE)] text-[color:var(--landing-primary,#B5123B)] text-xs font-bold">
              {filteredFeedback.length} entries
            </span>
          </div>
        </div>
        {filteredFeedback.length === 0 ? (
          <div className="text-xs text-slate-500 py-4 text-center border border-dashed border-slate-200 rounded-xl">
            No matching patient feedback found.
          </div>
        ) : (
          <>
          <div className="space-y-2.5">
            {paginatedFeedback.map((fb) => (
              <div key={fb.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <div className="font-bold text-slate-900 flex flex-wrap items-center gap-2">
                    <span>{fb.category || 'General'}</span>
                    <span className="text-amber-600">★ {fb.rating}/5</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[11px] uppercase">{fb.status}</span>
                  </div>
                  <p className="text-slate-600 break-words">{fb.message}</p>
                  {fb.admin_notes && (
                    <p className="text-[11px] text-[color:var(--landing-primary,#B5123B)] font-semibold">Note: {fb.admin_notes}</p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {fb.status !== 'reviewed' && (
                    <button
                      type="button"
                      onClick={async () => {
                        const notes = window.prompt('Optional admin note:', fb.admin_notes || '');
                        if (notes === null) return;
                        const r = await updateFeedbackStatus(fb.id, 'reviewed', notes.trim() || null);
                        if (showToast) showToast(r.ok ? 'Feedback marked as reviewed.' : 'Failed to update feedback status.');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-[color:var(--landing-primary,#B5123B)] text-slate-700 font-semibold cursor-pointer"
                    >
                      Mark Reviewed
                    </button>
                  )}
                  {fb.status !== 'resolved' && (
                    <button
                      type="button"
                      onClick={async () => {
                        const notes = window.prompt('Optional resolution note:', fb.admin_notes || '');
                        if (notes === null) return;
                        const r = await updateFeedbackStatus(fb.id, 'resolved', notes.trim() || null);
                        if (showToast) showToast(r.ok ? 'Feedback marked as resolved.' : 'Failed to update feedback status.');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[color:var(--landing-primary,#B5123B)] text-white font-semibold hover:bg-[color:var(--landing-primary-dark,#8B0D2C)] cursor-pointer"
                    >
                      Resolve
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          {fbTotalPages > 1 && (
            <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
              <span>Page {fbPage} of {fbTotalPages}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={fbPage <= 1}
                  onClick={() => setFbPage(p => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={fbPage >= fbTotalPages}
                  onClick={() => setFbPage(p => Math.min(fbTotalPages, p + 1))}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
          </>
        )}
      </div>

    </div>
  );
}
