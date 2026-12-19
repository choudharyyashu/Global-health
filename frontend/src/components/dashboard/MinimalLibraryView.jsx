import React, { useEffect, useState } from 'react';
import { useTx } from '../../i18n/useTx';
import { createPortal } from 'react-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { getSafetyCopy } from '../../i18n/safetyCopy';
import { buildLandingThemeStyleVars, getLandingThemeById, getSavedLandingThemeId } from '../../config/landingThemes';
import {
  Search,
  BookMarked,
  FileText,
  Clock,
  Download,
  Share2,
  Trash2,
  Edit3,
  ArrowRight,
  Eye,
  X
} from 'lucide-react';

// Reports may come from the chat ({ summary, sources }) or from older saves ({ summaryText, sourcesCited }).
const normaliseReport = (r) => {
  const sources = r.sourcesCited || r.sources;
  return {
    ...r,
    title: r.title || 'Saved summary',
    summaryText: r.summaryText || r.summary || '',
    sourceText: Array.isArray(sources)
      ? sources.map((s) => (typeof s === 'string' ? s : [s?.title, s?.institution].filter(Boolean).join(', '))).filter(Boolean).join('; ')
      : sources || '',
  };
};

const formatDate = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString();
};

export default function MinimalLibraryView({
  reports: rawReports = [],
  conversations = [],
  onOpenConversation,
  onDeleteReport,
  onDeleteConversation,
  onRenameConversation
}) {
  const tx = useTx();
  const { isDark } = useTheme();
  const { t, currentLang } = useLanguage();
  const safety = getSafetyCopy(currentLang);
  const reports = rawReports.map(normaliseReport);
  const urgencyLabel = { RED: safety.badgeRed, YELLOW: safety.badgeYellow };
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' | 'conversations'
  const [search, setSearch] = useState('');
  const [previewReport, setPreviewReport] = useState(null);

  const filteredReports = reports.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    (r.summaryText && r.summaryText.toLowerCase().includes(search.toLowerCase()))
  );

  const filteredConversations = conversations.filter(c =>
    (c.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.preview && c.preview.toLowerCase().includes(search.toLowerCase()))
  );

  const [printNow, setPrintNow] = useState(false);

  // Prints only the open summary (see the print rules in landing.css).
  useEffect(() => {
    if (!printNow || !previewReport) return;
    window.print();
    setPrintNow(false);
  }, [printNow, previewReport]);

  useEffect(() => {
    if (!previewReport) return undefined;
    const onKey = (e) => e.key === 'Escape' && setPreviewReport(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewReport]);

  const handlePrint = (report) => {
    setPreviewReport(report);
    setPrintNow(true);
  };

  const handleShare = (report) => {
    const text = `*Health2App™ — Health Education Summary*\n\n${report.title}\n${report.summaryText}\n\n_${safety.answerDisclaimer}_`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <div className="space-y-6 max-w-4xl w-full mx-auto py-4 animate-in fade-in duration-200 overflow-hidden">
      
      {/* Header */}
      <div
        className="border-b dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
      >
        <div>
          <h1
            className="text-xl sm:text-2xl font-bold dark:text-white tracking-tight"
            style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
          >
            {t('dashboard', 'personalHealthLibrary', 'Personal Health Library')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t('dashboard', 'mySavedReports', 'Your saved summaries and past chats.')}
          </p>
        </div>

        {/* Tab switch */}
        <div
          className="flex items-center dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold border dark:border-slate-700"
          style={
            !isDark
              ? {
                  backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                  borderColor: 'var(--landing-border, #F5C4D0)',
                }
              : undefined
          }
        >
          <button
            type="button"
            onClick={() => setActiveTab('reports')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'reports' ? 'bg-white dark:bg-slate-700 dark:text-white shadow-2xs font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            style={activeTab === 'reports' && !isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
          >
            {t('dashboard', 'savedReports', 'Saved Reports')} ({reports.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('conversations')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'conversations' ? 'bg-white dark:bg-slate-700 dark:text-white shadow-2xs font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            style={activeTab === 'conversations' && !isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
          >
            {t('dashboard', 'pastConsultations', 'Past Chats')} ({conversations.length})
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input aria-label={tx("Search by topic, symptom, or summary...")}
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={tx("Search by topic, symptom, or summary...")}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1C36] border border-[var(--landing-border,#F5C4D0)] dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[var(--landing-primary,#B5123B)] shadow-2xs"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 dark:text-slate-500" />
      </div>

      {/* Reports List */}
      {activeTab === 'reports' && (
        <div className="space-y-3">
          {filteredReports.length === 0 ? (
            <div className="bg-white dark:bg-[#0F1C36] rounded-2xl border border-[var(--landing-border,#F5C4D0)] dark:border-slate-800 p-10 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('dashboard', 'emptyReports', 'No saved reports found')}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx("Save an AI answer from the chat to keep it here.")}
              </p>
            </div>
          ) : (
            filteredReports.map((rep) => {
              const severityBadge = {
                YELLOW: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
                RED: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
              }[rep.urgency];

              return (
                <div
                  key={rep.id}
                  className="bg-white dark:bg-[#0F1C36] rounded-xl border border-[var(--landing-border,#F5C4D0)] dark:border-slate-800 hover:border-[var(--landing-primary,#B5123B)] dark:hover:border-slate-700 p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {severityBadge && (
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${severityBadge}`}>
                          {urgencyLabel[rep.urgency]}
                        </span>
                      )}
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {formatDate(rep.date)}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[var(--landing-primary,#B5123B)] transition-colors truncate">
                      {rep.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {rep.summaryText}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewReport(rep)}
                      className="p-2.5 sm:p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer text-xs flex items-center gap-1 font-medium"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{tx("View")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePrint(rep)}
                      className="p-2.5 sm:p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                      title={tx("Print or save as PDF")}
                      aria-label={tx("Print or save as PDF")}
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewReport(rep)}
                      aria-label={tx("Share")}
                      className="p-2.5 sm:p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                      title={tx("Share")}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteReport && onDeleteReport(rep.id)}
                      className="p-2.5 sm:p-1.5 rounded-lg text-slate-500 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                      title={tx("Delete")}
                      aria-label={tx("Delete")}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Past Conversations List */}
      {activeTab === 'conversations' && (
        <div className="space-y-3">
          {filteredConversations.length === 0 ? (
            <div className="bg-white dark:bg-[#0F1C36] rounded-2xl border border-[var(--landing-border,#F5C4D0)] dark:border-slate-800 p-10 text-center space-y-2">
              <Clock className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">{tx("No past chats")}</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx("Chats appear here if you keep chat saving turned on in Profile.")}
              </p>
            </div>
          ) : (
            filteredConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => onOpenConversation(conv.id)}
                className="bg-white dark:bg-[#0F1C36] rounded-xl border border-[var(--landing-border,#F5C4D0)] dark:border-slate-800 hover:border-[var(--landing-primary,#B5123B)] dark:hover:border-slate-700 p-4 shadow-2xs hover:shadow-xs transition-all flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {conv.categoryName || tx("My Symptoms")}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {formatDate(conv.updatedAt || conv.date)}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[var(--landing-primary,#B5123B)] transition-colors truncate">
                    {conv.title}
                  </h4>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {conv.preview}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--landing-primary,#B5123B)] group-hover:translate-x-0.5 transition-transform">
                    <span>{tx("Open")}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  {onRenameConversation && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextTitle = window.prompt('Rename conversation:', conv.title || '');
                        if (nextTitle !== null && nextTitle.trim()) {
                          onRenameConversation(conv.id, nextTitle.trim());
                        }
                      }}
                      title={tx("Rename conversation")}
                      className="p-2.5 sm:p-1.5 rounded-lg text-slate-500 hover:text-[var(--landing-primary,#B5123B)] hover:bg-[var(--landing-secondary,#FCE8EE)] dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {onDeleteConversation && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation(conv.id);
                      }}
                      title={tx("Delete conversation")}
                      className="p-2.5 sm:p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Summary preview: also the only thing that prints */}
      {previewReport && createPortal(
        <div
          className="print-portal fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-4 bg-slate-900/50"
          style={buildLandingThemeStyleVars(getLandingThemeById(getSavedLandingThemeId()))}
          onClick={(e) => e.target === e.currentTarget && setPreviewReport(null)}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="summary-title" className="print-sheet w-full max-w-xl max-h-[90vh] flex flex-col bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="text-xs font-bold" style={{ color: 'var(--landing-primary, #B5123B)' }}>{tx("Health2App™ saved educational summary")}</p>
                <h3 id="summary-title" className="text-base font-bold text-slate-900 break-words">{previewReport.title}</h3>
                <p className="text-xs text-slate-500">{formatDate(previewReport.date)}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewReport(null)}
                aria-label={tx("Close")}
                className="print-hide p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="print-body flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3 text-sm leading-relaxed">
              {urgencyLabel[previewReport.urgency] && <p className="font-bold">{urgencyLabel[previewReport.urgency]}</p>}
              <p className="whitespace-pre-wrap break-words">{previewReport.summaryText}</p>
              {previewReport.sourceText && (
                <p className="text-xs text-slate-600"><span className="font-semibold">{tx("Sources listed by the AI:")} </span>{previewReport.sourceText}</p>
              )}
              <p className="text-xs text-slate-600 border-t border-slate-200 pt-3">{safety.answerDisclaimer}</p>
            </div>

            <div className="print-hide p-4 border-t border-slate-200 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => handlePrint(previewReport)}
                className="min-h-[44px] px-4 rounded-full border border-slate-300 hover:bg-slate-50 text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {tx("Print / PDF")}
              </button>
              <button
                type="button"
                onClick={() => handleShare(previewReport)}
                className="min-h-[44px] px-4 rounded-full text-sm font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                style={{ background: 'var(--landing-cta-gradient, #B5123B)' }}
              >
                <Share2 className="w-4 h-4" />
                {tx("Share on WhatsApp")}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}
