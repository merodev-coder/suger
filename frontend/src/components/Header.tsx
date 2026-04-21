'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Search, User, Menu, X, ChevronLeft, Heart } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartItems } = useStore();
  const { t } = useLanguage();
  const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const navItems = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.skincare, href: '/skincare' },
    { label: t.nav.haircare, href: '/haircare' },
    { label: t.nav.makeup, href: '/makeup' },
    { label: t.nav.accessories, href: '/accessories' },
    { label: t.nav.sugarFriends, href: '/sugar-friends' },
  ];

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* ─── Sticky Navigation ─── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-nav'
            : 'bg-white'
        }`}
      >
        {/* Top bar */}
        <div className="border-b border-sugar-border">
          <div className="section-container flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-pink flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-crimson">SUGAR</span>
              </div>
            </Link>

            {/* Desktop Search */}
            <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder={t.nav.searchPlaceholder}
                  className="w-full bg-sugar-light-pink border border-sugar-border rounded-pill py-2.5 px-5 pr-12 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-pink focus:ring-2 focus:ring-pink/20 transition-all"
                />
                <Search size={18} className="absolute top-1/2 -translate-y-1/2 right-4 text-pink" />
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-2">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="lg:hidden p-2.5 rounded-full hover:bg-pink-100 text-text-primary hover:text-pink transition-colors"
                aria-label={t.common.search}
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                href="#"
                className="hidden sm:flex p-2.5 rounded-full hover:bg-pink-100 text-text-primary hover:text-pink transition-colors relative"
                aria-label={t.nav.wishlist}
              >
                <Heart size={20} />
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className="hidden sm:flex p-2.5 rounded-full hover:bg-pink-100 text-text-primary hover:text-pink transition-colors"
                aria-label={t.nav.myAccount}
              >
                <User size={20} />
              </Link>

              {/* Cart */}
              <Link
                href="/checkout"
                id="global-cart-icon"
                className="p-2.5 rounded-full hover:bg-pink-100 text-text-primary hover:text-pink transition-colors relative"
                aria-label={t.nav.cart}
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -left-0.5 bg-pink text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 rounded-full hover:bg-pink-100 text-text-primary hover:text-pink transition-colors"
                aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:block border-b border-sugar-border/50 bg-white">
          <div className="section-container">
            <ul className="flex items-center gap-1 h-12">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link px-4 py-2 rounded-lg text-sm hover:bg-pink-50 transition-all"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile Search Drawer */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-b border-sugar-border overflow-hidden bg-white"
            >
              <div className="section-container py-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder={t.nav.searchPlaceholder}
                    className="w-full bg-sugar-light-pink border border-sugar-border rounded-pill py-2.5 px-5 pr-12 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-pink transition-all"
                    autoFocus
                  />
                  <Search size={18} className="absolute top-1/2 -translate-y-1/2 right-4 text-pink" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─── Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-[60] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer from right (RTL) */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-[85vw] max-w-[360px] bg-white z-[70] lg:hidden shadow-2xl overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-5 border-b border-sugar-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center">
                    <span className="text-white font-bold text-sm">S</span>
                  </div>
                  <span className="font-bold text-crimson">SUGAR</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full hover:bg-pink-100 text-text-muted hover:text-pink transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="p-4">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-3.5 px-3 rounded-xl text-text-primary hover:text-pink hover:bg-pink-50 font-medium transition-all"
                    >
                      <span>{item.label}</span>
                      <ChevronLeft size={16} className="text-text-muted" />
                    </Link>
                  </motion.div>
                ))}

                <div className="h-px bg-sugar-border my-4" />

                <Link
                  href="/checkout"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-3"
                >
                  <ShoppingBag size={16} />
                  <span>{t.nav.cart}</span>
                  {cartCount > 0 && (
                    <span className="bg-white text-pink text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
