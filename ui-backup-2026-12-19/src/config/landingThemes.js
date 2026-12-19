/**
 * Scoped Landing Page Theme Presets
 * Keeps all 6 color themes strictly isolated to the public landing page
 * via CSS custom properties on `.landing-page-root`.
 */

export const LANDING_THEME_STORAGE_KEY = 'health2app_landing_theme';
export const DEFAULT_LANDING_THEME_ID = 'cherry-red';

export const LANDING_THEMES = [
  {
    id: 'cherry-red',
    name: 'Cherry Red',
    primary: '#B5123B',
    primaryDark: '#8B0D2C',
    secondary: '#FCE8EE',
    accent: '#E11D48',
    background: '#FFF7F9',
    cardBackground: '#FFFFFF',
    text: '#1E1B2E',
    mutedText: '#475569',
    border: '#F5C4D0',
    heroGradient: 'linear-gradient(135deg, #FFF5F7 0%, #FFE4EC 48%, #DCEEFB 100%)',
    heroBlobBg: 'linear-gradient(135deg, #5BA4DF 0%, #2B7BC1 55%, #1D5FA0 100%)',
    heroRingColor: '#B5123B',
    badgeBg: '#FADBE3',
    badgeText: '#B5123B',
    ctaGradient: 'linear-gradient(135deg, #C81542 0%, #9E0E32 100%)',
    shadowTint: 'rgba(181, 18, 59, 0.22)',
  },
  {
    id: 'sea-green',
    name: 'Teal',
    primary: '#087F73',
    primaryDark: '#055E55',
    secondary: '#E6F5F3',
    accent: '#0D9488',
    background: '#F4FAF9',
    cardBackground: '#FFFFFF',
    text: '#102A2E',
    mutedText: '#475569',
    border: '#BCE3DD',
    heroGradient: 'linear-gradient(135deg, #F2FBF9 0%, #DFF4F0 48%, #DCEEFB 100%)',
    heroBlobBg: 'linear-gradient(135deg, #5BA4DF 0%, #16879D 55%, #087F73 100%)',
    heroRingColor: '#087F73',
    badgeBg: '#D8F1ED',
    badgeText: '#087F73',
    ctaGradient: 'linear-gradient(135deg, #099183 0%, #066B61 100%)',
    shadowTint: 'rgba(8, 127, 115, 0.22)',
  },
  {
    id: 'green',
    name: 'Green',
    primary: '#218447',
    primaryDark: '#176437',
    secondary: '#EAF6EE',
    accent: '#22A05A',
    background: '#F7FBF8',
    cardBackground: '#FFFFFF',
    text: '#17251B',
    mutedText: '#475569',
    border: '#C7E5D0',
    heroGradient: 'linear-gradient(135deg, #F5FBF6 0%, #E3F4E8 48%, #DCEEFB 100%)',
    heroBlobBg: 'linear-gradient(135deg, #67B98A 0%, #32965B 55%, #176437 100%)',
    heroRingColor: '#218447',
    badgeBg: '#DFF1E5',
    badgeText: '#218447',
    ctaGradient: 'linear-gradient(135deg, #2B9855 0%, #176437 100%)',
    shadowTint: 'rgba(33, 132, 71, 0.22)',
  },
  {
    id: 'purple',
    name: 'Purple',
    primary: '#7838B5',
    primaryDark: '#5A248F',
    secondary: '#F3EBFC',
    accent: '#9333EA',
    background: '#FAF7FF',
    cardBackground: '#FFFFFF',
    text: '#1E1B2E',
    mutedText: '#475569',
    border: '#DEC6F7',
    heroGradient: 'linear-gradient(135deg, #FAF6FF 0%, #EDE2FC 48%, #E1ECFC 100%)',
    heroBlobBg: 'linear-gradient(135deg, #7C6BE6 0%, #6842C2 55%, #5A248F 100%)',
    heroRingColor: '#7838B5',
    badgeBg: '#EADCF9',
    badgeText: '#7838B5',
    ctaGradient: 'linear-gradient(135deg, #8643C7 0%, #642A9B 100%)',
    shadowTint: 'rgba(120, 56, 181, 0.22)',
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    primary: '#1686C5',
    primaryDark: '#0F6699',
    secondary: '#E8F5FC',
    accent: '#0EA5E9',
    background: '#F4FAFF',
    cardBackground: '#FFFFFF',
    text: '#0F2438',
    mutedText: '#475569',
    border: '#BDE2F7',
    heroGradient: 'linear-gradient(135deg, #F3FAFF 0%, #DFEFFC 48%, #D3E8FA 100%)',
    heroBlobBg: 'linear-gradient(135deg, #60B4EC 0%, #2492D4 55%, #166FA8 100%)',
    heroRingColor: '#1686C5',
    badgeBg: '#DDF0FB',
    badgeText: '#1686C5',
    ctaGradient: 'linear-gradient(135deg, #1A95DA 0%, #106EA3 100%)',
    shadowTint: 'rgba(22, 134, 197, 0.22)',
  },
  {
    id: 'orange',
    name: 'Orange',
    primary: '#F07816',
    primaryDark: '#C45C09',
    secondary: '#FFF1E5',
    accent: '#F97316',
    background: '#FFF9F4',
    cardBackground: '#FFFFFF',
    text: '#291D14',
    mutedText: '#475569',
    border: '#FAD4B4',
    heroGradient: 'linear-gradient(135deg, #FFF9F3 0%, #FFEAD6 48%, #E1EFFB 100%)',
    heroBlobBg: 'linear-gradient(135deg, #F8A34B 0%, #E87D20 55%, #BD5A0B 100%)',
    heroRingColor: '#F07816',
    badgeBg: '#FFE7D1',
    badgeText: '#C45C09',
    ctaGradient: 'linear-gradient(135deg, #F58322 0%, #CE6108 100%)',
    shadowTint: 'rgba(240, 120, 22, 0.22)',
  },
  {
    id: 'pink',
    name: 'Pink',
    primary: '#D93683',
    primaryDark: '#B02365',
    secondary: '#FCEBF3',
    accent: '#EC4899',
    background: '#FFF6FA',
    cardBackground: '#FFFFFF',
    text: '#261722',
    mutedText: '#475569',
    border: '#F8C6DE',
    heroGradient: 'linear-gradient(135deg, #FFF5FA 0%, #FCE2EF 48%, #E3ECFC 100%)',
    heroBlobBg: 'linear-gradient(135deg, #EB6CA9 0%, #D93683 55%, #A6205F 100%)',
    heroRingColor: '#D93683',
    badgeBg: '#FADBE9',
    badgeText: '#B02365',
    ctaGradient: 'linear-gradient(135deg, #E3418D 0%, #B7266A 100%)',
    shadowTint: 'rgba(217, 54, 131, 0.22)',
  },
];

export function getLandingThemeById(themeId) {
  return LANDING_THEMES.find((t) => t.id === themeId) || LANDING_THEMES[0];
}

export function getSavedLandingThemeId() {
  try {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(LANDING_THEME_STORAGE_KEY);
      if (saved && LANDING_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_LANDING_THEME_ID;
}

export function applyGlobalLandingTheme(themeId) {
  try {
    if (typeof document !== 'undefined') {
      const theme = getLandingThemeById(themeId);
      const vars = buildLandingThemeStyleVars(theme);
      Object.entries(vars).forEach(([key, value]) => {
        document.documentElement.style.setProperty(key, value);
      });
    }
  } catch {
    // ignore DOM errors
  }
}

export function saveLandingThemeId(themeId) {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANDING_THEME_STORAGE_KEY, themeId);
    }
  } catch {
    // ignore storage errors
  }
  applyGlobalLandingTheme(themeId);
}

export function buildLandingThemeStyleVars(theme) {
  return {
    '--landing-primary': theme.primary,
    '--landing-primary-dark': theme.primaryDark,
    '--landing-secondary': theme.secondary,
    '--landing-accent': theme.accent,
    '--landing-background': theme.background,
    '--landing-card-background': theme.cardBackground,
    '--landing-text': theme.text,
    '--landing-muted-text': theme.mutedText,
    '--landing-border': theme.border,
    '--landing-hero-gradient': theme.heroGradient,
    '--landing-hero-blob': theme.heroBlobBg,
    '--landing-hero-ring': theme.heroRingColor,
    '--landing-badge-bg': theme.badgeBg,
    '--landing-badge-text': theme.badgeText,
    '--landing-cta-gradient': theme.ctaGradient,
    '--landing-shadow-tint': theme.shadowTint,
  };
}
