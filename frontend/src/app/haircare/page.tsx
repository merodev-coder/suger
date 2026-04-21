'use client';

import React from 'react';
import CategoryPageLayout from '@/components/CategoryPageLayout';

const filters = ['شامبو', 'بلسم', 'زيت', 'ماسك', 'سيروم', 'تصفيف', 'حماية'];

export default function HaircarePage() {
  return (
    <CategoryPageLayout
      title="العناية بالشعر"
      subtitle="حلول متكاملة لجميع أنواع الشعر — من التنظيف والترطيب حتى التصفيف والحماية"
      bannerImage="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=400&fit=crop"
      bannerGradient="from-crimson to-pink-800"
      apiCategory="haircare"
      filters={filters}
    />
  );
}
