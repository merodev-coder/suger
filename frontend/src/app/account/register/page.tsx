'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2, Mail, Lock, User, Phone } from 'lucide-react';
import { registerUser } from '@/lib/userApi';
import { useLanguage } from '@/i18n/LanguageContext';

export default function RegisterPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t.auth.passwordMismatch);
      return;
    }

    setLoading(true);
    try {
      await registerUser({ name, email, password, phone: phone || undefined });
      router.push('/account');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sugar-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-pink flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-crimson mt-4">{t.auth.registerTitle}</h1>
          <p className="text-text-muted text-sm mt-1">{t.auth.registerSubtitle}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-sugar-border p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-200">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.name}</label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="sugar-input w-full pr-10"
                required
                minLength={2}
              />
              <User size={16} className="absolute top-1/2 -translate-y-1/2 right-3 text-text-muted" />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.email}</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="sugar-input w-full pr-10"
                placeholder="example@email.com"
                required
                dir="ltr"
              />
              <Mail size={16} className="absolute top-1/2 -translate-y-1/2 right-3 text-text-muted" />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.phone}</label>
            <div className="relative">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="sugar-input w-full pr-10"
                placeholder="+966..."
                dir="ltr"
              />
              <Phone size={16} className="absolute top-1/2 -translate-y-1/2 right-3 text-text-muted" />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.password}</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="sugar-input w-full pr-10"
                placeholder="••••••••"
                required
                minLength={6}
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 -translate-y-1/2 right-3 text-text-muted hover:text-pink transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.confirmPassword}</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="sugar-input w-full pr-10"
                placeholder="••••••••"
                required
                minLength={6}
                dir="ltr"
              />
              <Lock size={16} className="absolute top-1/2 -translate-y-1/2 right-3 text-text-muted" />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : t.auth.createAccount}
          </button>

          {/* Login link */}
          <p className="text-center text-sm text-text-muted">
            {t.auth.hasAccount}{' '}
            <Link href="/account/login" className="text-pink hover:text-crimson font-bold transition-colors">
              {t.auth.login}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
