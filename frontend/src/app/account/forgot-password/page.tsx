'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Mail, KeyRound, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { forgotPassword, verifyResetCode, resetPassword } from '@/lib/userApi';
import { useLanguage } from '@/i18n/LanguageContext';

type Step = 'email' | 'code' | 'reset' | 'done';

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await forgotPassword(email);
      setStep('code');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await verifyResetCode(email, code);
      setStep('reset');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError(t.auth.passwordMismatch);
      return;
    }
    setLoading(true);
    try {
      await resetPassword(email, code, newPassword);
      setStep('done');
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
          <h1 className="text-2xl font-bold text-crimson mt-4">{t.auth.forgotTitle}</h1>
          <p className="text-text-muted text-sm mt-1">{t.auth.forgotSubtitle}</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {(['email', 'code', 'reset'] as const).map((s, i) => (
            <React.Fragment key={s}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step === s || (['code', 'reset', 'done'].indexOf(step) > ['email', 'code', 'reset'].indexOf(s) ? true : false)
                    ? 'bg-pink text-white'
                    : 'bg-sugar-border text-text-muted'
                }`}
              >
                {i + 1}
              </div>
              {i < 2 && <div className="w-8 h-0.5 bg-sugar-border" />}
            </React.Fragment>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-sugar-border p-6">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-200 mb-4">
              {error}
            </div>
          )}

          {/* Step 1: Email */}
          {step === 'email' && (
            <form onSubmit={handleSendCode} className="space-y-4">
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
              <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                {loading ? <Loader2 size={18} className="animate-spin" /> : t.auth.sendCode}
              </button>
            </form>
          )}

          {/* Step 2: Verify Code */}
          {step === 'code' && (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div className="text-center mb-2">
                <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <KeyRound size={24} className="text-pink" />
                </div>
                <p className="text-sm text-text-muted">{t.auth.codeSent}</p>
                <p className="text-xs text-pink font-medium mt-1" dir="ltr">{email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.enterCode}</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="sugar-input w-full text-center text-2xl tracking-[0.5em] font-bold"
                  placeholder="000000"
                  required
                  maxLength={6}
                  dir="ltr"
                />
              </div>
              <button type="submit" disabled={loading || code.length !== 6} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                {loading ? <Loader2 size={18} className="animate-spin" /> : t.auth.verifyCode}
              </button>
              <button type="button" onClick={() => setStep('email')} className="w-full text-center text-xs text-text-muted hover:text-pink transition-colors">
                {t.common.back}
              </button>
            </form>
          )}

          {/* Step 3: New Password */}
          {step === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <div className="text-center mb-2">
                <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Lock size={24} className="text-pink" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.newPassword}</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="sugar-input w-full"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">{t.auth.confirmPassword}</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="sugar-input w-full"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  dir="ltr"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                {loading ? <Loader2 size={18} className="animate-spin" /> : t.auth.resetPassword}
              </button>
            </form>
          )}

          {/* Done */}
          {step === 'done' && (
            <div className="text-center space-y-4 py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={32} className="text-green-500" />
              </div>
              <h2 className="text-lg font-bold text-text-primary">{t.auth.resetSuccess}</h2>
              <button onClick={() => router.push('/account/login')} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <ArrowRight size={16} />
                {t.auth.login}
              </button>
            </div>
          )}
        </div>

        {/* Back to login */}
        <p className="text-center text-sm text-text-muted mt-4">
          <Link href="/account/login" className="text-pink hover:text-crimson font-bold transition-colors">
            {t.auth.login}
          </Link>
        </p>
      </div>
    </div>
  );
}
