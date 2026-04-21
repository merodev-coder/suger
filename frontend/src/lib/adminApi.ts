import { getApiUrl, getAdminApiUrl } from './apiConfig';

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getCookie('sugar_admin_token');
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

// ─── Auth ───
export async function loginAdmin(username: string, password: string): Promise<string> {
  const url = getApiUrl('auth/login');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  document.cookie = `sugar_admin_token=${data.token}; path=/; max-age=86400; SameSite=Lax`;
  return data.token;
}

export function logoutAdmin() {
  document.cookie = 'sugar_admin_token=; path=/; max-age=0';
}

export function isLoggedIn(): boolean {
  return !!getCookie('sugar_admin_token');
}

// ─── Dashboard Stats ───
export type DashboardStats = {
  stats: {
    totalRevenue: number;
    revenueChange: string;
    revenueUp: boolean;
    totalOrders: number;
    ordersChange: string;
    ordersUp: boolean;
    totalProducts: number;
    totalCustomers: number;
    customersChange: string;
    customersUp: boolean;
  };
  recentOrders: {
    id: string;
    orderID: string;
    customerName: string;
    totalPrice: number;
    status: string;
    itemCount: number;
    createdAt: string;
  }[];
  topProducts: {
    name: string;
    totalSold: number;
    revenue: number;
  }[];
};

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const url = getAdminApiUrl('stats');
  const res = await fetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

// ─── Orders ───
export type ApiOrder = {
  id: string;
  orderID: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  items: { name: string; price: number; quantity: number; image?: string }[];
  totalPrice: number;
  shippingCost: number;
  paymentMethod: string;
  status: string;
  trackingNumber: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export async function fetchOrders(params?: { search?: string; status?: string }): Promise<ApiOrder[]> {
  const sp = new URLSearchParams();
  if (params?.search) sp.set('search', params.search);
  if (params?.status && params.status !== 'all') sp.set('status', params.status);
  const url = `${getAdminApiUrl('orders')}${sp.toString() ? `?${sp.toString()}` : ''}`;
  const res = await fetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch orders');
  const data = await res.json();
  return data.orders || [];
}

export async function fetchOrderById(id: string): Promise<ApiOrder> {
  const url = `${getApiUrl('orders')}/${id}`;
  const res = await fetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Order not found');
  const data = await res.json();
  return data.order;
}

export async function updateOrderStatus(id: string, status: string, trackingNumber?: string): Promise<ApiOrder> {
  const url = `${getAdminApiUrl('orders')}/${id}`;
  const body: Record<string, string> = { status };
  if (trackingNumber) body.trackingNumber = trackingNumber;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update');
  return data.order;
}

export async function deleteOrder(id: string): Promise<void> {
  const url = `${getAdminApiUrl('orders')}/${id}`;
  const res = await fetch(url, { method: 'DELETE', headers: getAuthHeaders() });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || 'Failed to delete order');
  }
}

// ─── Analytics ───
export type MonthlyPerformance = {
  month: string;
  revenue: number;
  profit: number;
  itemsSold: number;
  orderCount: number;
}[];

export async function fetchMonthlyPerformance(): Promise<MonthlyPerformance> {
  const url = getAdminApiUrl('monthly-performance');
  const res = await fetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch analytics');
  const data = await res.json();
  return data.data || data.months || [];
}

export async function fetchTopSelling(): Promise<{ name: string; totalSold: number; revenue: number }[]> {
  const url = getAdminApiUrl('top-selling');
  const res = await fetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch top selling');
  const data = await res.json();
  return data.data || data.items || [];
}
