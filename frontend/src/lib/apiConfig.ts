const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5001';

export function getApiUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  // بنضمن إننا بنكلم /api/ وبعدها الـ endpoint مباشرة
  return `${API_BASE_URL}/api/${cleanEndpoint}`;
}

export function getAdminApiUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  return getApiUrl(`admin/${cleanEndpoint}`);
}

export const API_ENDPOINTS = {
  PRODUCTS: 'products',
  ORDERS: 'orders',
  ADMIN_ORDERS: 'orders', // خليتها orders مباشرة عشان تروح لـ /api/orders
} as const;