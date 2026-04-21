'use client';

import React from 'react';
import CategoryPageLayout from '@/components/CategoryPageLayout';

const filters = ['سيروم', 'مرطب', 'غسول', 'تونر', 'ماسك', 'واقي شمس', 'زيت', 'مقشر'];

export default function SkincarePage() {
  return (
    <CategoryPageLayout
      title="العناية بالبشرة"
      subtitle="اكتشفي مجموعتنا المتكاملة للعناية ببشرتك — من التنظيف حتى الحماية"
      bannerImage="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200&h=400&fit=crop"
      bannerGradient="from-pink to-crimson"
      apiCategory="skincare"
      filters={filters}
    />
  );
}
