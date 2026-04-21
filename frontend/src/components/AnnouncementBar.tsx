'use client';

import React from 'react';
import { Gift } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function AnnouncementBar() {
  const { t } = useLanguage();
  return (
    <div className="announcement-bar flex items-center justify-center gap-2">
      <Gift size={14} />
      <span>{t.announcement.text}</span>
    </div>
  );
}
