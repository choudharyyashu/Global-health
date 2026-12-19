import React, { useMemo, useState } from 'react';
import LandingHeader from './landing/LandingHeader';
import LandingFooter from './landing/LandingFooter';
import LandingLibraryModal from './landing/LandingLibraryModal';
import EmergencyStrip from './EmergencyStrip';
import {
  getLandingThemeById,
  getSavedLandingThemeId,
  saveLandingThemeId,
  buildLandingThemeStyleVars,
} from '../config/landingThemes';
import { openHomeSearch } from '../utils/openHomeSearch';
import './landing/landing.css';

/** Header, emergency strip, footer and theme shared by policy, privacy and information pages. */
export default function PageShell({ activeNav = '', onNavigate, onOpenDisclaimer, onOpenAgeGate, children }) {
  const [themeId, setThemeId] = useState(() => getSavedLandingThemeId());
  const [libraryOpen, setLibraryOpen] = useState(false);
  const theme = useMemo(() => getLandingThemeById(themeId), [themeId]);

  return (
    <div
      className="landing-page-root min-h-screen w-full overflow-x-clip font-sans text-slate-900 flex flex-col"
      data-landing-theme={theme.id}
      style={buildLandingThemeStyleVars(theme)}
    >
      <LandingHeader
        activeThemeId={theme.id}
        onSelectTheme={(id) => {
          setThemeId(id);
          saveLandingThemeId(id);
        }}
        onNavigate={onNavigate}
        initialActiveNav={activeNav}
        onHomeClick={() => onNavigate('/')}
        onHealthSearch={() => openHomeSearch(onNavigate)}
        onOpenLibrary={() => setLibraryOpen(true)}
      />
      <main className="flex-1">
        <EmergencyStrip />
        <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-7 sm:py-12">{children}</div>
      </main>
      <LandingFooter onOpenDisclaimer={onOpenDisclaimer} onOpenAgeGate={onOpenAgeGate} onNavigate={onNavigate} />
      <LandingLibraryModal
        isOpen={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        onSelectCategory={(cat) => onNavigate(`/category/${cat?.id || 'symptoms'}`)}
      />
    </div>
  );
}
