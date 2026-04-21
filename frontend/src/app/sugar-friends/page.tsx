'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/AnnouncementBar';
import SugarProductCard, { type SugarProduct } from '@/components/SugarProductCard';
import { Gift, Heart, Star, ArrowLeft, Sparkles, Users, Loader2 } from 'lucide-react';
import { fetchProducts, apiProductToSugar } from '@/lib/productsApi';

const features = [
  { icon: Gift, title: 'بوكسات مجهزة', desc: 'مجموعات منسقة بعناية لكل مناسبة' },
  { icon: Heart, title: 'هدايا مميزة', desc: 'تغليف هدايا فاخر مجاناً' },
  { icon: Star, title: 'توفير حقيقي', desc: 'وفري حتى 40% مقارنة بالشراء المنفرد' },
  { icon: Users, title: 'مشاركة الجمال', desc: 'شاركي صديقاتك أفضل المنتجات' },
];

export default function SugarFriendsPage() {
  const [bundles, setBundles] = useState<SugarProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts({ category: 'bundles' })
      .then((data) => setBundles(data.map(apiProductToSugar)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-sugar-bg">
      <AnnouncementBar />
      <Header />

      <main>
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-l from-pink via-crimson to-pink-800">
          <div className="section-container py-20 lg:py-28 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-bold px-4 py-1.5 rounded-pill mb-6">
                <Sparkles size={14} />
                مجموعات حصرية
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">شوقر فريندز</h1>
              <p className="text-white/80 text-lg">بوكسات جمال منسقة بعناية — شاركي الجمال مع صديقاتك أو دللي نفسك بمجموعة متكاملة</p>
            </motion.div>
          </div>
          <div className="absolute top-[-50px] right-[-50px] w-[250px] h-[250px] rounded-full bg-white/10" />
          <div className="absolute bottom-[-80px] left-[20%] w-[350px] h-[350px] rounded-full bg-white/5" />
        </section>

        {/* Features */}
        <section className="section-container py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="trust-badge"
              >
                <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center mb-4">
                  <feature.icon size={24} className="text-pink" />
                </div>
                <h3 className="font-bold text-text-primary mb-1">{feature.title}</h3>
                <p className="text-sm text-text-muted">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bundles Grid */}
        <section className="section-container pb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-crimson">البوكسات المتاحة</h2>
              <p className="text-text-muted text-sm mt-1">اختاري البوكس المناسب لك أو كهدية مميزة</p>
            </div>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={32} className="animate-spin text-pink" />
            </div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {bundles.map((product, i) => (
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

        {/* CTA Banner */}
        <section className="section-container pb-16">
          <div className="relative overflow-hidden rounded-card bg-gradient-to-l from-crimson to-pink p-8 lg:p-14 text-center">
            <div className="relative z-10 max-w-lg mx-auto">
              <Gift size={48} className="text-white/80 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-3">لم تجدي ما تبحثين عنه؟</h2>
              <p className="text-white/80 mb-6">تواصلي معنا ونجهز لك بوكس مخصص حسب رغبتك وميزانيتك</p>
              <Link href="#" className="inline-flex items-center gap-2 bg-white text-crimson font-bold py-3 px-8 rounded-pill hover:bg-pink-50 transition-all">
                تواصلي معنا
                <ArrowLeft size={16} />
              </Link>
            </div>
            <div className="absolute top-[-30px] left-[-30px] w-[150px] h-[150px] rounded-full bg-white/10" />
            <div className="absolute bottom-[-40px] right-[20%] w-[200px] h-[200px] rounded-full bg-white/5" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
