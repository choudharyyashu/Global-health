import React, { useState } from 'react';
import { useTx } from '../i18n/useTx';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Stethoscope,
  BookOpen,
  Award,
  User,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';
import { LandingHeartLogo } from './landing/LandingHeader';
import ThemeToggle from './common/ThemeToggle';
import LanguageSelector from './common/LanguageSelector';
import { getLandingCopy } from '../i18n/landingTranslations';
import { getSafetyCopy } from '../i18n/safetyCopy';
import { COMPANY_INFO } from '../config/company';
import { DEMO_FRONTEND_ONLY } from '../config/api';
import { getLandingThemeById, getSavedLandingThemeId, buildLandingThemeStyleVars } from '../config/landingThemes';

export default function LoginPage({ onNavigate, notice }) {
  const tx = useTx();
  const { login, loginWithGoogle, register } = useAuth();
  const { isDark } = useTheme();
  const { t, currentLang } = useLanguage();
  const landingCopy = getLandingCopy(currentLang);
  const loginCopy = landingCopy.login;
  const safety = getSafetyCopy(currentLang);
  // One-click demo sign-in is only offered where the app runs on demo data.
  const showDemoLogin = import.meta.env.DEV || DEMO_FRONTEND_ONLY;
  const themeVars = buildLandingThemeStyleVars(getLandingThemeById(getSavedLandingThemeId()));
  const openPolicy = (path) => (onNavigate ? onNavigate(path) : (window.location.pathname = path));
  const [googleLoading, setGoogleLoading] = useState(false);

  // Role: 'admin' | 'user'
  const [selectedRole, setSelectedRole] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Register Modal State
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regRole, setRegRole] = useState('user');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);
  const [regAdult, setRegAdult] = useState(false);
  const [regConsent, setRegConsent] = useState(false);

  // Switch role without prefilling credentials
  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage(tx('Please enter both email and password.'));
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      const result = await login(email, password, selectedRole);
      setIsLoading(false);
      if (result.success) {
        if (onNavigate) {
          onNavigate(result.redirect);
        } else {
          window.history.pushState({}, '', result.redirect);
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      } else {
        setErrorMessage(result.error);
      }
    }, 600);
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setGoogleLoading(true);
    try {
      const result = await loginWithGoogle();
      setGoogleLoading(false);
      if (result.success) {
        if (onNavigate) {
          onNavigate('/user/dashboard');
        } else {
          window.history.pushState({}, '', '/user/dashboard');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      } else {
        setErrorMessage(result.error || tx("Google authentication failed."));
      }
    } catch (err) {
      setGoogleLoading(false);
      setErrorMessage(err.message || tx("Google authentication error."));
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setRegError(tx('Please complete all required fields.'));
      return;
    }

    if (regPassword.length < 6) {
      setRegError(tx('Password must be at least 6 characters.'));
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError(tx('Passwords do not match.'));
      return;
    }

    if (!regAdult || !regConsent) {
      setRegError(tx('Please confirm your age and agree to the account data notice.'));
      return;
    }

    setRegLoading(true);

    setTimeout(async () => {
      const result = await register(regName, regEmail, regPassword, regRole);
      setRegLoading(false);

      if (result.success) {
        setRegSuccess(true);
        setTimeout(() => {
          setShowRegisterModal(false);
          if (onNavigate) {
            onNavigate(result.redirect);
          } else {
            window.history.pushState({}, '', result.redirect);
            window.dispatchEvent(new PopStateEvent('popstate'));
          }
        }, 800);
      } else {
        setRegError(result.error);
      }
    }, 700);
  };

  // 18 Floating particles matching the medical light theme
  const particles = [
    { top: '10%', left: '10%', size: 'w-1.5 h-1.5', delay: '0s', dur: '9s' },
    { top: '22%', left: '25%', size: 'w-2 h-2', delay: '2s', dur: '11s' },
    { top: '16%', left: '44%', size: 'w-1 h-1', delay: '1s', dur: '8s' },
    { top: '36%', left: '14%', size: 'w-2.5 h-2.5', delay: '3s', dur: '12s' },
    { top: '48%', left: '30%', size: 'w-1.5 h-1.5', delay: '1.5s', dur: '10s' },
    { top: '64%', left: '12%', size: 'w-2 h-2', delay: '2.5s', dur: '13s' },
    { top: '78%', left: '22%', size: 'w-1 h-1', delay: '0.5s', dur: '9s' },
    { top: '88%', left: '38%', size: 'w-2 h-2', delay: '4s', dur: '11s' },
    { top: '14%', left: '62%', size: 'w-1.5 h-1.5', delay: '2.2s', dur: '10s' },
    { top: '26%', left: '84%', size: 'w-2 h-2', delay: '3.5s', dur: '12s' },
    { top: '40%', left: '74%', size: 'w-1 h-1', delay: '1.8s', dur: '8.5s' },
    { top: '56%', left: '90%', size: 'w-2.5 h-2.5', delay: '4.2s', dur: '13s' },
    { top: '68%', left: '60%', size: 'w-1.5 h-1.5', delay: '0.8s', dur: '9.5s' },
    { top: '82%', left: '80%', size: 'w-2 h-2', delay: '2.8s', dur: '11.5s' },
    { top: '92%', left: '66%', size: 'w-1 h-1', delay: '1.2s', dur: '8s' },
    { top: '6%', left: '75%', size: 'w-1.5 h-1.5', delay: '3.1s', dur: '10s' },
    { top: '50%', left: '46%', size: 'w-2 h-2', delay: '2s', dur: '12s' },
    { top: '74%', left: '6%', size: 'w-1.5 h-1.5', delay: '1.6s', dur: '9s' }
  ];

  return (
    <div
      className={`min-h-screen w-full relative flex flex-col items-center justify-center p-3 sm:p-5 lg:p-6 overflow-y-auto overflow-x-hidden font-sans antialiased transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-[#080D1A] via-[#0B132B] to-[#040814] text-slate-100'
          : 'text-slate-900'
      }`}
      style={{
        ...themeVars,
        ...(!isDark ? { background: 'var(--landing-hero-gradient, linear-gradient(135deg, #FFF5F7 0%, #FFE4EC 48%, #DCEEFB 100%))' } : {}),
      }}
    >
      {/* Top Floating Controls: Back button, Language Selector & Dark/Light Mode Toggle */}
      <div className="relative z-30 w-full max-w-[1240px] mx-auto mb-4 lg:mb-0 lg:absolute lg:top-5 lg:inset-x-0 lg:px-6 flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
        <button
          type="button"
          onClick={() => onNavigate ? onNavigate('/') : (window.location.pathname = '/')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all shadow-2xs hover:shadow-xs cursor-pointer ${
            isDark
              ? 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200'
              : 'bg-white/95 hover:bg-white'
          }`}
          style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)', color: 'var(--landing-primary, #B5123B)' } : undefined}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{String(t('auth', 'backToHome', 'Return to Public Homepage')).replace(/^←\s*/, '')}</span>
        </button>

        <div className="flex items-center gap-2">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>

      {/* 1. ANIMATED BACKGROUND PARTICLES & GRADIENTS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-50" style={{ backgroundColor: 'var(--landing-secondary, #FCE8EE)' }} />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-45" style={{ backgroundColor: 'var(--landing-secondary, #FCE8EE)' }} />

        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full opacity-35"
            style={{
              width: undefined,
              backgroundColor: 'var(--landing-primary, #B5123B)',
              top: p.top,
              left: p.left,
              animation: `particleDriftUp ${p.dur} ease-in-out infinite`,
              animationDelay: p.delay
            }}
          />
        ))}
      </div>

      {/* 2. MAIN 2-COLUMN VIEWPORT-FITTING CONTAINER */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center my-auto pt-2 lg:pt-14">
        
        {/* ================= LEFT SIDE: BRANDING & CLINICAL INTEL ================= */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5">
          
          {/* Brand Logo & Medical Emblem */}
          <div className="flex items-center gap-3.5 cursor-pointer select-none" onClick={() => onNavigate && onNavigate('/')}>
            <LandingHeartLogo className="w-11 h-11 sm:w-12 sm:h-12" />

            <div className="flex flex-col">
              <div className="flex items-center leading-none">
                <span
                  className={`text-[26px] sm:text-[32px] font-black tracking-tight ${isDark ? 'text-white' : ''}`}
                  style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
                >
                  Health2
                </span>
                <span
                  className="text-[14px] sm:text-[16px] font-black text-white px-2.5 py-0.5 rounded-full ml-1.5 align-middle shadow-xs"
                  style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                >
                  App™
                </span>
              </div>
              <div
                className={`text-[11px] sm:text-xs font-bold tracking-wider uppercase mt-1 ${isDark ? 'text-slate-300' : ''}`}
                style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
              >
                {landingCopy.tagline}
              </div>
            </div>
          </div>

          {/* Hero Headlines */}
          <div className="space-y-2">
            <h1 className={`text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {loginCopy.headline1} <br className="hidden sm:inline" />
              <span
                className={isDark ? 'text-rose-300' : ''}
                style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
              >
                {loginCopy.headline2}
              </span>
            </h1>
            <p
              className="text-lg sm:text-xl font-bold dark:text-rose-300 tracking-tight"
              style={!isDark ? { color: 'var(--landing-primary-dark, #8B0D2C)' } : undefined}
            >
              {loginCopy.subhead}
            </p>
            <p className={`text-sm sm:text-[15px] leading-relaxed max-w-[540px] font-normal ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {loginCopy.desc}
            </p>
          </div>

          {/* Authority Glass Card */}
          <div
            className={`backdrop-blur-xl border rounded-2xl p-4 sm:p-5 max-w-[540px] space-y-3 transition-colors duration-200 ${
              isDark
                ? 'bg-[#0F1C36]/80 border-slate-700/80 text-slate-100 shadow-xl'
                : 'bg-white/90 text-slate-800 shadow-sm'
            }`}
            style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="w-11 h-11 rounded-xl text-white flex items-center justify-center shadow-xs shrink-0"
                style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
              >
                <Stethoscope className="w-5 h-5 stroke-[2.3]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-sm sm:text-[15px] font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                    {loginCopy.kbTitle}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      isDark ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : ''
                    }`}
                    style={
                      !isDark
                        ? {
                            backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                            color: 'var(--landing-primary, #B5123B)',
                            borderColor: 'var(--landing-border, #F5C4D0)',
                          }
                        : undefined
                    }
                  >
                    {loginCopy.kbBadge}
                  </span>
                </div>
                <div className={`text-xs font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {loginCopy.kbSub}
                </div>
              </div>
            </div>

            <div
              className={`grid grid-cols-2 gap-2.5 pt-2.5 border-t text-xs font-semibold ${
                isDark ? 'border-slate-700/80 text-slate-300' : 'text-slate-700'
              }`}
              style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>{loginCopy.f1}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>{loginCopy.f2}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#F04B0A] shrink-0" />
                <span>{loginCopy.f3}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{loginCopy.f4}</span>
              </div>
            </div>
          </div>

        </div>

        {/* ================= RIGHT SIDE: COMPACT TRANSLUCENT GLASS LOGIN CARD ================= */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div
            className={`w-full max-w-[450px] backdrop-blur-[24px] border rounded-[28px] p-5 sm:p-6 lg:p-7 transition-all duration-300 relative ${
              isDark
                ? 'bg-[#0F1C36]/90 border-slate-700/90 text-slate-100 shadow-2xl'
                : 'bg-white/95 text-slate-800'
            }`}
            style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)', boxShadow: '0 20px 50px var(--landing-shadow-tint, rgba(181, 18, 59, 0.14))' } : undefined}
          >
            
            {/* Top Theme Glow Accent Line */}
            <div
              className="absolute top-0 left-8 right-8 h-[2px] rounded-full opacity-55"
              style={{ background: 'linear-gradient(90deg, transparent, var(--landing-primary, #B5123B), transparent)' }}
            />

            {/* Card Header */}
            <div className="mb-4">
              <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {loginCopy.welcome}
              </h2>
              <p className={`text-xs font-medium mt-0.5 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {loginCopy.welcomeSub}
              </p>
            </div>

            {notice && (
              <div className="mb-3.5 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{notice}</span>
              </div>
            )}

            {/* Role Selection Tabs */}
            <div className="mb-3.5">
              <div className={`text-[11px] font-bold uppercase tracking-wider mb-1.5 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {loginCopy.selectAccess}
              </div>
              <div
                className={`grid grid-cols-2 gap-1.5 p-1 border rounded-xl backdrop-blur-md ${
                  isDark ? 'bg-slate-900/60 border-slate-700/80' : ''
                }`}
                style={!isDark ? { backgroundColor: 'var(--landing-background, #FFF7F9)', borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
              >
                <button
                  type="button"
                  onClick={() => handleRoleChange('admin')}
                  className={`py-2 px-2.5 rounded-lg font-bold text-xs tracking-wide transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                    selectedRole === 'admin'
                      ? 'text-white shadow-xs'
                      : isDark
                        ? 'bg-transparent text-slate-300 hover:bg-slate-800'
                        : 'bg-transparent text-slate-700 hover:bg-white/80'
                  }`}
                  style={selectedRole === 'admin' ? { background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' } : undefined}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t('auth', 'adminRole', 'ADMIN LOGIN')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleChange('user')}
                  className={`py-2 px-2.5 rounded-lg font-bold text-xs tracking-wide transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                    selectedRole === 'user'
                      ? 'text-white shadow-xs'
                      : isDark
                        ? 'bg-transparent text-slate-300 hover:bg-slate-800'
                        : 'bg-transparent text-slate-700 hover:bg-white/80'
                  }`}
                  style={selectedRole === 'user' ? { background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' } : undefined}
                >
                  <span>{t('auth', 'userRole', 'USER LOGIN')}</span>
                </button>
              </div>
            </div>

            {/* Error Notification */}
            {errorMessage && (
              <div
                role="alert"
                className={`mb-3.5 p-3 rounded-xl border flex items-start gap-2.5 animate-in fade-in shadow-xs ${
                  isDark
                    ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                <div className={`p-1 rounded-lg shrink-0 mt-0.5 ${isDark ? 'bg-rose-500/20 text-rose-300' : 'bg-rose-100 text-rose-600'}`}>
                  <AlertCircle className="w-4 h-4" />
                </div>
                <div className="text-xs leading-snug">
                  <div className="font-bold">{tx("Unable to sign in")}</div>
                  <div className={`mt-0.5 font-medium ${isDark ? 'text-rose-200/90' : 'text-rose-700'}`}>
                    {errorMessage}
                  </div>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              
              {/* Email Input */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold ${
                  isDark ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {t('auth', 'email', 'Email Address')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={loginCopy.emailPh}
                    aria-label={loginCopy.emailPh}
                    autoComplete="username"
                    className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs font-medium outline-none transition-all shadow-2xs ${
                      isDark
                        ? 'bg-[#0B132B] border-slate-700 text-white placeholder-slate-500 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20'
                        : 'bg-white/95 border-[var(--landing-border,#F5C4D0)] text-slate-800 placeholder-slate-400 focus:border-[var(--landing-primary,#B5123B)] focus:ring-2 focus:ring-[var(--landing-secondary,#FCE8EE)]'
                    }`}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold ${
                  isDark ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {t('auth', 'password', 'Password')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={loginCopy.passPh}
                    aria-label={loginCopy.passPh}
                    autoComplete="current-password"
                    className={`w-full pl-9 pr-9 py-2 rounded-xl border text-xs font-medium outline-none transition-all shadow-2xs ${
                      isDark
                        ? 'bg-[#0B132B] border-slate-700 text-white placeholder-slate-500 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20'
                        : 'bg-white/95 border-[var(--landing-border,#F5C4D0)] text-slate-800 placeholder-slate-400 focus:border-[var(--landing-primary,#B5123B)] focus:ring-2 focus:ring-[var(--landing-secondary,#FCE8EE)]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? tx("Hide password") : tx("Show password")}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-[11px] pt-0.5">
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-slate-300 accent-[var(--landing-primary,#B5123B)]"
                  />
                  <span className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {t('auth', 'rememberMe', 'Remember Me')}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => setErrorMessage(tx('Password reset by email is not available yet. Please write to {x} from your account email.', { x: COMPANY_INFO.supportEmail }))}
                  className="inline-flex items-center min-h-[40px] font-semibold dark:text-rose-400 hover:underline transition-colors cursor-pointer"
                  style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}
                >
                  {loginCopy.forgotPass}
                </button>
              </div>

              {/* Submit Button */}
              <div className="pt-1.5 space-y-2">
                <button
                  type="submit"
                  disabled={isLoading || googleLoading}
                  className="w-full py-2.5 sm:py-3 px-5 rounded-xl hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{t('auth', 'signingIn', 'Authenticating...')}</span>
                    </>
                  ) : (
                    <>
                      <span>{selectedRole === 'admin' ? t('auth', 'signInAdmin', 'Sign In as Administrator') : t('auth', 'signInUser', 'Sign In as Patient')}</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
                  {showDemoLogin && <button
                    type="button"
                    disabled={isLoading || googleLoading}
                    onClick={async () => {
                      const demoEmail = selectedRole === 'admin' ? 'admin@gmail.com' : 'demo@health2app.com';
                      const demoPassword = selectedRole === 'admin' ? '12345678' : 'DemoUser@123';
                      setEmail(demoEmail);
                      setPassword(demoPassword);
                      setErrorMessage('');
                      setIsLoading(true);
                      const result = await login(demoEmail, demoPassword, selectedRole);
                      setIsLoading(false);
                      if (result.success) {
                        if (onNavigate) {
                          onNavigate(result.redirect);
                        } else {
                          window.history.pushState({}, '', result.redirect);
                          window.dispatchEvent(new PopStateEvent('popstate'));
                        }
                      } else {
                        setErrorMessage(result.error);
                      }
                    }}
                    className={`w-full py-2 px-4 rounded-full border text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                      isDark
                        ? 'border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20'
                        : ''
                    }`}
                    style={!isDark ? { borderColor: 'var(--landing-border, #F5C4D0)', backgroundColor: 'var(--landing-secondary, #FCE8EE)', color: 'var(--landing-primary, #B5123B)' } : undefined}
                  >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedRole === 'admin' ? loginCopy.demoAdmin : loginCopy.demoPatient}</span>
                </button>}
              </div>

            </form>

            {/* Social Divider */}
            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <div className={`w-full border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`} />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase font-bold tracking-wider">
                <span className={`px-2 ${isDark ? 'bg-[#0F1C36] text-slate-400' : 'bg-white text-slate-500'}`}>
                  {loginCopy.orContinue}
                </span>
              </div>
            </div>

            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading || isLoading}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-xs ${
                isDark
                  ? 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
              }`}
            >
              {googleLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
                  <span>{tx("Connecting Google Account...")}</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>{loginCopy.googleSignIn}</span>
                </>
              )}
            </button>

            {/* Register New User Link */}
            <div className="mt-3.5 text-center text-xs">
              <span className={`font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t('auth', 'noAccount', "Don't have an account?")} </span>
              <button
                type="button"
                onClick={() => {
                  setShowRegisterModal(true);
                  setRegError('');
                  setRegSuccess(false);
                }}
                className="inline-flex items-center min-h-[40px] font-bold hover:underline cursor-pointer"
                style={{ color: 'var(--landing-primary, #B5123B)' }}
              >
                {t('auth', 'createAccount', 'Register New User')}
              </button>
            </div>

            {/* Footer Trust Badge */}
            <div className={`mt-4 pt-3 border-t flex items-center justify-center gap-1.5 text-[11px] font-medium ${
              isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200/60 text-slate-500'
            }`}>
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
              <button type="button" onClick={() => openPolicy('/privacy')} className="underline underline-offset-2 text-left cursor-pointer">{loginCopy.sslFooter}</button>
            </div>

          </div>
        </div>

      </div>

      {/* ================= SIGN UP / REGISTER MODAL POPUP ================= */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className={`w-full max-w-[460px] max-h-[92vh] overflow-y-auto backdrop-blur-2xl rounded-3xl p-6 sm:p-7 border shadow-2xl relative animate-in zoom-in-95 duration-200 ${
            isDark
              ? 'bg-[#0F1C36] border-slate-700 text-slate-100'
              : 'bg-white border-[var(--landing-border,#F5C4D0)] text-slate-800'
          }`}>
            
            {/* Top Controls in Modal: Close Button */}
            <div className="absolute top-5 right-5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowRegisterModal(false)}
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                }`}
                title={tx("Close")}
                aria-label={tx("Close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Header */}
            <div className="mb-4 pr-16">
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-2 border dark:bg-slate-800 dark:text-rose-300 dark:border-slate-700"
                style={!isDark ? { backgroundColor: 'var(--landing-secondary, #FCE8EE)', color: 'var(--landing-primary, #B5123B)', borderColor: 'var(--landing-border, #F5C4D0)' } : undefined}
              >
                <Sparkles className="w-3 h-3" style={{ color: 'var(--landing-primary, #B5123B)' }} />
                <span>{tx("For adults 18 and over")}</span>
              </div>
              <h3 className={`text-xl sm:text-2xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {tx("Create Your Account")}
              </h3>
              <p className={`text-xs font-medium mt-0.5 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {tx("Save your chats and educational summaries. You can read health topics without an account.")}
              </p>
            </div>

            {/* Error or Success notification */}
            {regError && (
              <div className="mb-3 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{regError}</span>
              </div>
            )}

            {regSuccess && (
              <div className="mb-3 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{tx("Account created successfully! Logging you in...")}</span>
              </div>
            )}

            {/* Register Form */}
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              
              {/* Full Name */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold ${
                  isDark ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {tx("Full Name")}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder={tx("Enter your name")}
                    aria-label={tx("Full name")}
                    className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs focus:outline-none transition-all ${
                      isDark
                        ? 'bg-[#080D1A] border-slate-700 text-white placeholder-slate-500 focus:border-rose-400'
                        : 'bg-slate-50 border-[var(--landing-border,#F5C4D0)] text-slate-800 placeholder-slate-400 focus:border-[var(--landing-primary,#B5123B)]'
                    }`}
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold ${
                  isDark ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {tx("Email Address")}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label={tx("Email address")}
                    className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs focus:outline-none transition-all ${
                      isDark
                        ? 'bg-[#080D1A] border-slate-700 text-white placeholder-slate-500 focus:border-rose-400'
                        : 'bg-slate-50 border-[var(--landing-border,#F5C4D0)] text-slate-800 placeholder-slate-400 focus:border-[var(--landing-primary,#B5123B)]'
                    }`}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className={`block text-xs font-bold ${
                    isDark ? 'text-slate-200' : 'text-slate-800'
                  }`}>
                    {tx("Password")}
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder={tx("Min 6 chars")}
                    aria-label={tx("Password")}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none transition-all ${
                        isDark
                          ? 'bg-[#080D1A] border-slate-700 text-white placeholder-slate-500 focus:border-rose-400'
                          : 'bg-slate-50 border-[var(--landing-border,#F5C4D0)] text-slate-800 placeholder-slate-400 focus:border-[var(--landing-primary,#B5123B)]'
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className={`block text-xs font-bold ${
                    isDark ? 'text-slate-200' : 'text-slate-800'
                  }`}>
                    {tx("Confirm Password")}
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder={tx("Repeat password")}
                    aria-label={tx("Confirm password")}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none transition-all ${
                        isDark
                          ? 'bg-[#080D1A] border-slate-700 text-white placeholder-slate-500 focus:border-rose-400'
                          : 'bg-slate-50 border-[var(--landing-border,#F5C4D0)] text-slate-800 placeholder-slate-400 focus:border-[var(--landing-primary,#B5123B)]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Age and account-data consent: never pre-ticked */}
              <div className="space-y-2.5 pt-1 text-[13px] leading-snug">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={regAdult} onChange={(e) => setRegAdult(e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0 accent-[var(--landing-primary,#B5123B)]" />
                  <span>{safety.consentAdult}</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={regConsent} onChange={(e) => setRegConsent(e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0 accent-[var(--landing-primary,#B5123B)]" />
                  <span>{safety.accountConsent}</span>
                </label>
                <p>
                  <a href="/privacy" target="_blank" rel="noopener" className="font-semibold underline">{landingCopy.linkPrivacy}</a>
                  {' · '}
                  <a href="/terms" target="_blank" rel="noopener" className="font-semibold underline">{landingCopy.linkTerms}</a>
                </p>
              </div>

              {/* Submit Register Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={regLoading || regSuccess || !regAdult || !regConsent}
                  className="w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
                >
                  {regLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{tx("Creating Account...")}</span>
                    </>
                  ) : (
                    <>
                      <span>{tx("Create account")}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Already have an account link */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className={`text-xs font-semibold ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500'}`}
                >
                  {tx("Already have an account?")} <span className="font-bold hover:underline" style={!isDark ? { color: 'var(--landing-primary, #B5123B)' } : undefined}>{tx("Sign In")}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
