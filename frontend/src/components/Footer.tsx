'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Camera, MessageCircle } from 'lucide-react';

const footerSections = [
  {
    title: 'تسوقي',
    links: [
      { label: 'العناية بالبشرة', href: '/skincare' },
      { label: 'العناية بالشعر', href: '/haircare' },
      { label: 'المكياج', href: '/makeup' },
      { label: 'الإكسسوارات', href: '/accessories' },
      { label: 'شوقر فريندز', href: '/sugar-friends' },
    ],
  },
  {
    title: 'خدمة العملاء',
    links: [
      { label: 'تتبع الطلب', href: '#' },
      { label: 'سياسة الإرجاع', href: '#' },
      { label: 'الشحن والتوصيل', href: '#' },
      { label: 'الأسئلة الشائعة', href: '#' },
    ],
  },
  {
    title: 'عن شوقر بيوتي',
    links: [
      { label: 'من نحن', href: '#' },
      { label: 'تواصلي معنا', href: '#' },
      { label: 'شروط الاستخدام', href: '#' },
      { label: 'سياسة الخصوصية', href: '#' },
    ],
  },
];

const socialLinks = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp' },
];

const Footer = memo(function Footer() {
  return (
    <footer className="bg-footer text-white mt-16">
      {/* Newsletter Band */}
      <div className="bg-crimson">
        <div className="section-container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">اشتركي في نشرتنا البريدية</h3>
            <p className="text-white/70 text-sm">احصلي على أحدث العروض والمنتجات الجديدة</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="بريدك الإلكتروني..."
              className="flex-1 md:w-72 bg-white/10 border border-white/20 rounded-pill py-3 px-5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white/50 transition-all"
            />
            <button className="bg-pink hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-pill transition-all text-sm whitespace-nowrap">
              اشتركي الآن
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="section-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-full bg-pink flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-white">شوقر بيوتي</span>
                <span className="text-[10px] text-pink-300 font-medium tracking-wider">SUGAR BEAUTY</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              وجهتك المثالية لمستحضرات التجميل والعناية بالبشرة والشعر. منتجات أصلية بأسعار منافسة.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white/70 hover:bg-pink hover:text-white transition-all duration-200"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="lg:col-span-2">
              <h4 className="text-white font-bold mb-5 text-sm">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-pink transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-5 text-sm">تواصلي معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-pink flex-shrink-0">
                  <Phone size={16} />
                </div>
                <span dir="ltr" className="text-white/70 text-sm">+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-pink flex-shrink-0">
                  <Mail size={16} />
                </div>
                <span className="text-white/70 text-sm">info@sugarbeauty.com</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-pink flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <span className="text-white/70 text-sm">الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} شوقر بيوتي. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/40">الدفع الآمن</span>
            <div className="flex items-center gap-2">
              {['Visa', 'Mastercard', 'Mada'].map((method) => (
                <span
                  key={method}
                  className="text-[10px] bg-white/10 text-white/60 px-2 py-1 rounded font-medium"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
