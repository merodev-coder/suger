import { getApiUrl } from './apiConfig';

const TOKEN_KEY = 'sugar_user_token';

// ─── Token helpers ───
export function getUserToken(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${TOKEN_KEY}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function setToken(token: string) {
  document.cookie = `${TOKEN_KEY}=${encodeURIComponent(token)}; path=/; max-age=${7 * 86400}; SameSite=Lax`;
}

function clearToken() {
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
}

function authHeaders(): Record<string, string> {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getUserToken();
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

// ─── Types ───
export type UserProfile = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt?: string;
};

// ─── Register ───
export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<{ token: string; user: UserProfile }> {
  const res = await fetch(getApiUrl('user/register'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'فشل إنشاء الحساب');
  setToken(json.token);
  return json;
}

// ─── Login ───
export async function loginUser(email: string, password: string): Promise<{ token: string; user: UserProfile }> {
  const res = await fetch(getApiUrl('user/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'بيانات دخول غير صحيحة');
  setToken(json.token);
  return json;
}

// ─── Get Profile ───
export async function getProfile(): Promise<UserProfile> {
  const res = await fetch(getApiUrl('user/me'), {
    headers: authHeaders(),
    cache: 'no-store',
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'فشل جلب البيانات');
  return json.user;
}

// ─── Forgot Password ───
export async function forgotPassword(email: string): Promise<string> {
  const res = await fetch(getApiUrl('user/forgot-password'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'حدث خطأ');
  return json.message;
}

// ─── Verify Code ───
export async function verifyResetCode(email: string, code: string): Promise<void> {
  const res = await fetch(getApiUrl('user/verify-code'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'كود غير صحيح');
}

// ─── Reset Password ───
export async function resetPassword(email: string, code: string, newPassword: string): Promise<void> {
  const res = await fetch(getApiUrl('user/reset-password'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code, newPassword }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'فشل تغيير كلمة المرور');
}

// ─── Logout ───
export function logoutUser() {
  clearToken();
}

// ─── Check logged in ───
export function isUserLoggedIn(): boolean {
  return !!getUserToken();
}
