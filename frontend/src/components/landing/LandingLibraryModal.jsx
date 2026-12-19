import React, { useState, useEffect } from 'react';
import { useTx } from '../../i18n/useTx';
import { X, Search, LayoutGrid } from 'lucide-react';
import { getClientCategories, localizeCategories } from '../ExploreCategories';
import { PORTAL_CATEGORIES } from '../../data/portalCategories';
import { apiUrl } from '../../config/api';
import { useLanguage } from '../../context/LanguageContext';

export default function LandingLibraryModal({
  isOpen,
  onClose,
  onSelectCategory,
  categoriesOverride = null,
}) {
  const tx = useTx();
  const { t } = useLanguage();
  const [libraryQuery, setLibraryQuery] = useState('');
  const [apiCategories, setApiCategories] = useState([]);

  useEffect(() => {
    if (!isOpen || categoriesOverride) return;
    let cancelled = false;
    fetch(apiUrl('/api/categories'))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.success && Array.isArray(data.categories)) {
          setApiCategories(data.categories);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isOpen, categoriesOverride]);

  if (!isOpen) return null;

  const clientCategories = getClientCategories(t);
  const allCategories =
    categoriesOverride ||
    (apiCategories.length > 0 ? localizeCategories(apiCategories, t) : clientCategories);

  const buildCategoryPayload = (categoryId, fallbackTitle, fallbackDesc) => {
    const foundClient = clientCategories.find((c) => c.id === categoryId);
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

  const filteredCategories = allCategories.filter((cat) => {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (cat.title || cat.name || '').toLowerCase().includes(q) ||
      (cat.desc || cat.description || '').toLowerCase().includes(q)
    );
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tx("Health Library")}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border p-5 sm:p-7 space-y-4 max-h-[86vh] overflow-hidden flex flex-col"
        style={{ borderColor: 'var(--landing-border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: 'var(--landing-secondary)',
                color: 'var(--landing-primary)',
              }}
            >
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {tx("Health2App™ Health Library")}
              </h3>
              <p className="text-xs text-slate-500">
                {tx("Browse")} {allCategories.length} {tx("health topics")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tx("Close Health Library")}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input aria-label={tx("Search health topics (e.g. Symptoms, Medicines, Lab Tests, NRI Health)...")}
            type="text"
            value={libraryQuery}
            onChange={(e) => setLibraryQuery(e.target.value)}
            placeholder={tx("Search health topics (e.g. Symptoms, Medicines, Lab Tests, NRI Health)...")}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none landing-focus-ring"
          />
        </div>

        <div className="overflow-y-auto pr-1 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {filteredCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  if (onClose) onClose();
                  if (onSelectCategory) {
                    onSelectCategory(
                      buildCategoryPayload(
                        cat.id,
                        cat.title || cat.name,
                        cat.desc || cat.description
                      )
                    );
                  }
                }}
                className="p-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-left transition-all cursor-pointer group flex items-start gap-2.5"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5"
                  style={{ backgroundColor: 'var(--landing-primary)' }}
                />
                <div className="min-w-0 flex-1">
                  <span className="font-bold text-xs sm:text-sm text-slate-800 block truncate">
                    {cat.title || cat.name}
                  </span>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                    {cat.desc || cat.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
