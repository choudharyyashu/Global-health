import React from 'react';

/**
 * Custom vibrant 3D-inspired medical SVG illustrations for the 8 Explore Your Health cards.
 */

export function BrainSearchIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="brain-grad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="#E0F2FE" />
      <path
        d="M23 19C17.5 19 14 23.2 14 28C14 30.8 15.3 33.2 17.3 34.7C16.5 36.1 16 37.8 16 39.5C16 44.2 19.8 48 24.5 48C27.2 48 29.6 46.7 31 44.8V19.6C29.5 19.2 27.9 19 26.2 19H23Z"
        fill="url(#brain-grad)"
      />
      <path
        d="M41 19C46.5 19 50 23.2 50 28C50 30.8 48.7 33.2 46.7 34.7C47.5 36.1 48 37.8 48 39.5C48 44.2 44.2 48 39.5 48C36.8 48 34.4 46.7 33 44.8V19.6C34.5 19.2 36.1 19 37.8 19H41Z"
        fill="#38BDF8"
      />
      <path d="M21 27C23.5 27 25 28.5 25 31M22 38C24.5 38 26.5 36.5 27 34.5" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M43 27C40.5 27 39 28.5 39 31M42 38C39.5 38 37.5 36.5 37 34.5" stroke="#F0F9FF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StethoscopeIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FFE4EA" />
      <path
        d="M19 15V26C19 32.6 24.4 38 31 38C37.6 38 43 32.6 43 26V15"
        stroke="#B5123B"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="19" cy="14" r="2.8" fill="#64748B" />
      <circle cx="43" cy="14" r="2.8" fill="#64748B" />
      <path
        d="M31 38V43C31 47.4 34.6 51 39 51C43.4 51 47 47.4 47 43V37"
        stroke="#9F1239"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="47" cy="33" r="6" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="47" cy="33" r="2.4" fill="#FFFFFF" />
    </svg>
  );
}

export function MedicinesIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FEF3C7" />
      <rect x="20" y="13" width="20" height="7" rx="2.5" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="17" y="20" width="26" height="29" rx="5" fill="#F59E0B" />
      <rect x="17" y="27" width="26" height="14" fill="#FFFBEB" />
      <path d="M30 30.5V37.5M26.5 34H33.5" stroke="#EA580C" strokeWidth="2.6" strokeLinecap="round" />
      {/* Capsule & Pill */}
      <g transform="rotate(-22 44 46)">
        <rect x="35" y="42" width="16" height="8" rx="4" fill="#EF4444" />
        <rect x="43" y="42" width="8" height="8" rx="4" fill="#FFFFFF" />
      </g>
      <circle cx="24" cy="48" r="5" fill="#FB7185" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export function LabTestsIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#F3E8FF" />
      {/* Tube 1 */}
      <rect x="15" y="14" width="9" height="35" rx="4.5" fill="#FFFFFF" stroke="#C084FC" strokeWidth="1.8" />
      <rect x="16.5" y="29" width="6" height="18.5" rx="3" fill="#E11D48" />
      <rect x="14" y="12" width="11" height="4" rx="1.5" fill="#7C3AED" />
      {/* Tube 2 */}
      <rect x="27.5" y="14" width="9" height="35" rx="4.5" fill="#FFFFFF" stroke="#C084FC" strokeWidth="1.8" />
      <rect x="29" y="25" width="6" height="22.5" rx="3" fill="#BE123C" />
      <rect x="26.5" y="12" width="11" height="4" rx="1.5" fill="#A855F7" />
      {/* Tube 3 */}
      <rect x="40" y="14" width="9" height="35" rx="4.5" fill="#FFFFFF" stroke="#C084FC" strokeWidth="1.8" />
      <rect x="41.5" y="33" width="6" height="14.5" rx="3" fill="#3B82F6" />
      <rect x="39" y="12" width="11" height="4" rx="1.5" fill="#6366F1" />
    </svg>
  );
}

export function NriHealthIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#CCFBF1" />
      <circle cx="30" cy="34" r="17" fill="#0EA5E9" />
      <path d="M20 26C24 24 27 29 25 34C23 39 27 44 31 44C34 44 37 39 36 35C35 31 39 28 43 29" stroke="#34D399" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      {/* Airplane */}
      <g transform="translate(28, 13) rotate(-18)">
        <path
          d="M2 12L24 4L18 14L23 20L15 17L10 22L10 15L2 12Z"
          fill="#FFFFFF"
          stroke="#0F766E"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function HealthSchemesIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="shield-gold" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="#FEF3C7" />
      <path
        d="M32 12L49 18.5V31C49 41.5 41.5 49.5 32 53C22.5 49.5 15 41.5 15 31V18.5L32 12Z"
        fill="url(#shield-gold)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <rect x="29" y="23" width="6" height="17" rx="1.8" fill="#FFFFFF" />
      <rect x="23.5" y="28.5" width="17" height="6" rx="1.8" fill="#FFFFFF" />
    </svg>
  );
}

export function PrivateHealthIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="heart-priv" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="#FFE4E6" />
      <path
        d="M32 50C32 50 13 38.5 13 24.5C13 18 18 13.5 24 13.5C27.6 13.5 30.3 15.3 32 18C33.7 15.3 36.4 13.5 40 13.5C46 13.5 51 18 51 24.5C51 38.5 32 50 32 50Z"
        fill="url(#heart-priv)"
      />
      <rect x="25" y="29" width="14" height="11" rx="2.5" fill="#FFFFFF" />
      <path d="M28 29V25.5C28 23.3 29.8 21.5 32 21.5C34.2 21.5 36 23.3 36 25.5V29" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="34.5" r="1.6" fill="#E11D48" />
    </svg>
  );
}

export function MedicalResearchIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#DBEAFE" />
      {/* Books */}
      <rect x="26" y="42" width="24" height="6" rx="2" fill="#F59E0B" />
      <rect x="28" y="36" width="20" height="6" rx="2" fill="#3B82F6" />
      {/* Microscope */}
      <path d="M16 48H32" stroke="#1E40AF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M22 48V37C22 30 26 26 30 26" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="26" y="13" width="7" height="17" rx="2" transform="rotate(24 26 13)" fill="#1D4ED8" />
      <rect x="16" y="33" width="13" height="3.5" rx="1.5" fill="#60A5FA" />
    </svg>
  );
}
