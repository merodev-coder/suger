'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/AnnouncementBar';
import HeroSection from '@/components/HeroSection';
import SugarProductCard, { type SugarProduct } from '@/components/SugarProductCard';
import { ArrowLeft, Sparkles, Droplets, Scissors, Palette, Heart, Gift, Truck, ShieldCheck, RotateCcw, Star, Loader2 } from 'lucide-react';
import { fetchProducts, apiProductToSugar } from '@/lib/productsApi';

const categories = [
  { name: 'العناية بالبشرة', href: '/skincare', icon: Droplets, color: '#E91E8C', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop' },
  { name: 'العناية بالشعر', href: '/haircare', icon: Scissors, color: '#880E4F', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop' },
  { name: 'المكياج', href: '/makeup', icon: Palette, color: '#E91E8C', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop' },
  { name: 'الإكسسوارات', href: '/accessories', icon: Heart, color: '#880E4F', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop' },
  { name: 'شوقر فريندز', href: '/sugar-friends', icon: Gift, color: '#E91E8C', image: 'https://images.unsplash.com/photo-1559715541-5daf8a0296d0?w=400&h=400&fit=crop' },
];

const trustBadges = [
  { icon: Truck, title: 'شحن سريع', desc: 'توصيل خلال 2-3 أيام عمل' },
  { icon: ShieldCheck, title: 'منتجات أصلية', desc: 'ضمان أصالة المنتج 100%' },
  { icon: RotateCcw, title: 'إرجاع سهل', desc: 'إرجاع مجاني خلال 14 يوم' },
  { icon: Star, title: 'تقييم عالي', desc: 'أكثر من 10,000 تقييم إيجابي' },
];

// ─── Section Header ─────────────────────────────────────────────────────────

function SectionHeader({ title, subtitle, href }: { title: string; subtitle?: string; href?: string }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-crimson">{title}</h2>
        {subtitle && <p className="text-text-muted text-sm mt-1">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="flex items-center gap-1 text-sm font-medium text-pink hover:text-crimson transition-colors group">
          عرض الكل
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}

// ─── Homepage ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const [bestSellers, setBestSellers] = useState<SugarProduct[]>([]);
  const [loadingBest, setLoadingBest] = useState(true);

  useEffect(() => {
    fetchProducts({ featured: true, limit: 6 })
      .then((data) => setBestSellers(data.map(apiProductToSugar)))
      .catch(() => {})
      .finally(() => setLoadingBest(false));
  }, []);

  return (
    <div className="min-h-screen bg-sugar-bg">
      <AnnouncementBar />
      <Header />

      <main>
        {/* Hero */}
        <HeroSection />

        {/* Category Grid */}
        <section className="section-container section-padding">
          <SectionHeader title="تسوقي حسب الفئة" subtitle="اكتشفي مجموعتنا المتنوعة من المنتجات" />
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={cat.href}
                  className="group block relative overflow-hidden rounded-card bg-white border border-sugar-border hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-crimson/60 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center mx-auto mb-2">
                      <cat.icon size={20} style={{ color: cat.color }} />
                    </div>
                    <span className="text-white font-bold text-sm">{cat.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Best Sellers */}
        <section className="section-container section-padding bg-white">
          <SectionHeader title="الأكثر مبيعاً" subtitle="المنتجات المفضلة لدى عميلاتنا" href="/skincare" />
          {loadingBest ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={32} className="animate-spin text-pink" />
            </div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {bestSellers.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <SugarProductCard
                  product={product}
                  onAddToCart={() => console.log('Add to cart:', product.name)}
                />
              </motion.div>
            ))}
          </div>
          )}
        </section>

        {/* Trust Badges */}
        <section className="section-container section-padding">
          <SectionHeader title="لماذا شوقر بيوتي؟" subtitle="نضمن لك تجربة تسوق مميزة" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="trust-badge"
              >
                <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center mb-4">
                  <badge.icon size={24} className="text-pink" />
                </div>
                <h3 className="font-bold text-text-primary mb-1">{badge.title}</h3>
                <p className="text-sm text-text-muted">{badge.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Banner */}
        <section className="section-container pb-16">
          <div className="relative overflow-hidden rounded-card bg-gradient-to-l from-pink to-crimson p-8 lg:p-14">
            <div className="relative z-10 max-w-lg">
              <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-bold px-4 py-1.5 rounded-pill mb-4">
                <Sparkles size={14} />
                عرض حصري
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">خصم 25% على مجموعة العناية بالبشرة</h2>
              <p className="text-white/80 mb-6">استخدمي كود SUGAR25 عند الدفع واحصلي على خصم فوري على جميع منتجات العناية بالبشرة.</p>
              <Link href="/skincare" className="inline-flex items-center gap-2 bg-white text-crimson font-bold py-3 px-8 rounded-pill hover:bg-pink-50 transition-all">
                تسوقي الآن
                <ArrowLeft size={16} />
              </Link>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-[-40px] left-[-40px] w-[200px] h-[200px] rounded-full bg-white/10" />
            <div className="absolute bottom-[-60px] left-[30%] w-[300px] h-[300px] rounded-full bg-white/5" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}