'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, Calendar, LogOut, Loader2, ShieldCheck } from 'lucide-react';
import { getProfile, logoutUser, isUserLoggedIn, type UserProfile } from '@/lib/userApi';
import { useLanguage } from '@/i18n/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AccountPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isUserLoggedIn()) {
      router.replace('/account/login');
      return;
    }
    getProfile()
      .then(setUser)
      .catch(() => {
        logoutUser();
        router.replace('/account/login');
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = () => {
    logoutUser();
    router.push('/account/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sugar-bg flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-pink" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-sugar-bg py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-sugar-border overflow-hidden">
            {/* Header Gradient */}
            <div className="h-24 bg-gradient-to-l from-pink to-crimson relative">
              <div className="absolute -bottom-10 right-6">
                <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center">
                  <span className="text-3xl font-bold text-pink">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-14 px-6 pb-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-xl font-bold text-text-primary">{user.name}</h1>
                  <span className="inline-flex items-center gap-1 text-xs text-pink bg-pink-50 px-2 py-0.5 rounded-full mt-1">
                    <ShieldCheck size={12} />
                    {user.role === 'admin' ? 'Admin' : t.auth.profile}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 font-medium transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
                >
                  <LogOut size={16} />
                  {t.auth.logout}
                </button>
              </div>

              {/* Info Grid */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-sugar-light-pink rounded-xl">
                  <div className="w-9 h-9 rounded-full bg-pink-100 flex items-center justify-center">
                    <Mail size={16} className="text-pink" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">{t.auth.email}</p>
                    <p className="text-sm font-medium text-text-primary" dir="ltr">{user.email}</p>
                  </div>
                </div>

                {user.phone && (
                  <div className="flex items-center gap-3 p-3 bg-sugar-light-pink rounded-xl">
                    <div className="w-9 h-9 rounded-full bg-pink-100 flex items-center justify-center">
                      <Phone size={16} className="text-pink" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">{t.auth.phone}</p>
                      <p className="text-sm font-medium text-text-primary" dir="ltr">{user.phone}</p>
                    </div>
                  </div>
                )}

                {user.createdAt && (
                  <div className="flex items-center gap-3 p-3 bg-sugar-light-pink rounded-xl">
                    <div className="w-9 h-9 rounded-full bg-pink-100 flex items-center justify-center">
                      <Calendar size={16} className="text-pink" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">
                        {t.auth.welcome}
                      </p>
                      <p className="text-sm font-medium text-text-primary">
                        {new Date(user.createdAt).toLocaleDateString('ar-EG', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Admin link */}
              {user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="mt-6 btn-primary w-full flex items-center justify-center gap-2 py-3"
                >
                  <ShieldCheck size={16} />
                  {t.admin.dashboard}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
