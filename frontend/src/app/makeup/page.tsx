'use client';

import React from 'react';
import CategoryPageLayout from '@/components/CategoryPageLayout';

const filters = ['كريم أساس', 'عيون', 'شفاه', 'بودرة', 'هايلايتر', 'كونسيلر', 'بلاشر'];

export default function MakeupPage() {
  return (
    <CategoryPageLayout
      title="بوابة الجمال — المكياج"
      subtitle="اكتشفي عالم المكياج الاحترافي — ألوان نابضة بالحياة وتركيبات عالية الجودة"
      bannerImage="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1200&h=400&fit=crop"
      bannerGradient="from-pink-800 to-pink"
      apiCategory="makeup"
      filters={filters}
    />
  );
}
