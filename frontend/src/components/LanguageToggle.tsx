'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

// Egypt flag SVG for Arabic
function EgyptFlag({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 640 480" className="rounded-sm">
      <rect width="640" height="160" fill="#CE1126" />
      <rect width="640" height="160" y="160" fill="#FFF" />
      <rect width="640" height="160" y="320" fill="#000" />
      {/* Eagle emblem simplified */}
      <g transform="translate(290,180) scale(0.12)">
        <path d="M250 0c-30 40-80 60-80 120s50 100 80 120c30-20 80-60 80-120S280 40 250 0z" fill="#C09300" />
      </g>
    </svg>
  );
}

// US flag SVG for English
function USFlag({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 640 480" className="rounded-sm">
      {/* Stripes */}
      <rect width="640" height="480" fill="#FFF" />
      <g>
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} width="640" height={37} y={i * 37} fill="#B22234" />
        ))}
      </g>
      {/* Blue canton */}
      <rect width="256" height="259" fill="#3C3B6E" />
      {/* Stars simplified as dots */}
      <g fill="#FFF">
        {[0, 1, 2, 3, 4].map((row) =>
          Array.from({ length: row % 2 === 0 ? 6 : 5 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={21 + col * 42 + (row % 2 === 0 ? 0 : 21)}
              cy={18 + row * 28}
              r={6}
            />
          ))
        )}
      </g>
    </svg>
  );
}

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  const toggleLocale = () => {
    setLocale(locale === 'ar' ? 'en' : 'ar');
  };

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-pink-50 border border-sugar-border transition-all text-xs font-medium text-text-primary"
      aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
      title={locale === 'ar' ? 'English' : 'العربية'}
    >
      {locale === 'ar' ? (
        <>
          <USFlag size={18} />
          <span>EN</span>
        </>
      ) : (
        <>
          <EgyptFlag size={18} />
          <span>عربي</span>
        </>
      )}
    </button>
  );
}
