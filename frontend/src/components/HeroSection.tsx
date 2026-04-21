'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react';

const springTransition = {
  type: 'spring' as const,
  stiffness: 150,
  damping: 25,
  mass: 0.8,
};

const HeroSection = memo(function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-pink-50 via-white to-sugar-light-pink">
      {/* Decorative blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-pink-200/30 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full bg-pink-100/40 blur-[80px] pointer-events-none" />

      <div className="section-container relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springTransition}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springTransition, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-pink-100 text-pink text-sm font-bold border border-pink-200">
                <Sparkles size={14} />
                وصل حديثاً — مجموعة الصيف
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="mb-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springTransition, delay: 0.15 }}
                className="block text-4xl sm:text-5xl lg:text-6xl font-bold text-crimson leading-[1.15] tracking-tight"
              >
                جمالك يبدأ
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springTransition, delay: 0.2 }}
                className="block text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight text-pink"
              >
                من شوقر بيوتي
              </motion.span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...springTransition, delay: 0.25 }}
              className="text-lg text-text-muted max-w-lg mb-8 leading-relaxed"
            >
              اكتشفي أفضل مستحضرات التجميل والعناية بالبشرة والشعر. منتجات أصلية ١٠٠٪ بأسعار لا تُقاوم.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springTransition, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link href="/skincare" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5">
                تسوقي الآن
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link href="/makeup" className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5">
                اكتشفي المكياج
              </Link>
            </motion.div>

            
          </motion.div>

          {/* Hero Image/Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springTransition, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-pink-100 to-pink-200 aspect-[4/5] lg:aspect-[3/4]">
              {/* Placeholder hero image */}
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=1000&fit=crop"
                alt="مستحضرات تجميل شوقر بيوتي"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-pink-900/20 to-transparent" />

              {/* Floating discount badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springTransition, delay: 0.5 }}
                className="absolute bottom-6 right-6 bg-white rounded-2xl p-4 shadow-card"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
                    <Star size={20} className="text-pink fill-pink" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-crimson">خصم 15%</p>
                    <p className="text-xs text-text-muted">على أول طلب</p>
                  </div>
                </div>
              </motion.div>

             
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;