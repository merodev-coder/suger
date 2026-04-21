'use client';

import React from 'react';
import CategoryPageLayout from '@/components/CategoryPageLayout';

const filters = ['فرش', 'إسفنج', 'مرايا', 'حقائب', 'أدوات', 'تنظيف'];

export default function AccessoriesPage() {
  return (
    <CategoryPageLayout
      title="الإكسسوارات"
      subtitle="أدوات وإكسسوارات تجميل احترافية — كل ما تحتاجينه لإطلالة مثالية"
      bannerImage="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&h=400&fit=crop"
      bannerGradient="from-crimson-600 to-pink"
      apiCategory="accessories"
      filters={filters}
    />
  );
}
