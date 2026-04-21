'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/AnnouncementBar';
import SugarProductCard, { type SugarProduct } from '@/components/SugarProductCard';
import { SlidersHorizontal, Grid3X3, LayoutList, Loader2 } from 'lucide-react';
import type { ProductType } from '@/lib/productSchema';
import { fetchProducts, apiProductToSugar } from '@/lib/productsApi';

interface CategoryPageLayoutProps {
  title: string;
  subtitle: string;
  bannerImage: string;
  bannerGradient?: string;
  apiCategory: ProductType;
  filters: string[];
}

export default function CategoryPageLayout({
  title,
  subtitle,
  bannerImage,
  bannerGradient = 'from-pink to-crimson',
  apiCategory,
  filters,
}: CategoryPageLayoutProps) {
  const [activeFilter, setActiveFilter] = useState('الكل');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [products, setProducts] = useState<SugarProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchProducts({ category: apiCategory })
      .then((data) => setProducts(data.map(apiProductToSugar)))
      .catch((err) => setError(err.message || 'فشل تحميل المنتجات'))
      .finally(() => setLoading(false));
  }, [apiCategory]);

  const allFilters = ['الكل', ...filters];

  const filteredProducts =
    activeFilter === 'الكل'
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-sugar-bg">
      <AnnouncementBar />
      <Header />

      <main>
        {/* Hero Banner */}
        <section className={`relative overflow-hidden bg-gradient-to-l ${bannerGradient}`}>
          <div className="section-container py-16 lg:py-24 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">{title}</h1>
              <p className="text-white/80 text-lg max-w-lg">{subtitle}</p>
            </motion.div>
          </div>
          {/* Decorative */}
          <div className="absolute top-[-30px] left-[-30px] w-[180px] h-[180px] rounded-full bg-white/10" />
          <div className="absolute bottom-[-50px] left-[40%] w-[250px] h-[250px] rounded-full bg-white/5" />
        </section>

        {/* Filter Bar + Products */}
        <section className="section-container py-10">
          {/* Controls */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 flex-wrap">
              <SlidersHorizontal size={16} className="text-text-muted ml-2" />
              {allFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-2 bg-white border border-sugar-border rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-pink text-white' : 'text-text-muted hover:text-pink'}`}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-pink text-white' : 'text-text-muted hover:text-pink'}`}
              >
                <LayoutList size={16} />
              </button>
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={32} className="animate-spin text-pink" />
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="text-center py-20">
              <p className="text-red-500 text-lg mb-4">{error}</p>
              <button onClick={() => window.location.reload()} className="btn-primary px-6 py-2">حاولي مرة أخرى</button>
            </div>
          )}

          {!loading && !error && (
            <>
              {/* Results count */}
              <p className="text-sm text-text-muted mb-6">
                عرض {filteredProducts.length} منتج
              </p>

              {/* Products Grid */}
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'flex flex-col gap-4'
                }
              >
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <SugarProductCard
                      product={product}
                      onAddToCart={() => console.log('Add to cart:', product.name)}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Empty state */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-text-muted text-lg">لا توجد منتجات في هذه الفئة</p>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
