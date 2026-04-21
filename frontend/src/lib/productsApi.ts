import type { ProductType } from '@/lib/productSchema';
import { getApiUrl, getAdminApiUrl } from './apiConfig';
import type { BadgeType, SugarProduct } from '@/components/SugarProductCard';

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  
  // Check if we're on the client side and authenticated
  if (typeof window !== 'undefined') {
    const authStatus = localStorage.getItem('isAdminAuthenticated');
    const token = localStorage.getItem('sugar_admin_token');
    if (authStatus === 'true' && token) {
      headers['X-Admin-Auth'] = 'true';
    }
  }
  
  return headers;
}

export type ApiProduct = {
  id: string;
  name: string;
  slug: string;
  category: ProductType;
  subcategory: string;
  price: number;
  oldPrice: number | null;
  description: string;
  image: string;
  images: string[];
  badge: BadgeType | null;
  colors: string[];
  tags: string[];
  stockCount: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export function apiProductToSugar(p: ApiProduct): SugarProduct {
  return {
    id: p.id,
    name: p.name,
    description: p.description || undefined,
    price: p.price,
    oldPrice: p.oldPrice || undefined,
    image: p.image,
    badge: p.badge || undefined,
    category: p.subcategory || p.category,
    slug: p.slug || undefined,
    colors: p.colors?.length ? p.colors : undefined,
  };
}

export async function fetchProducts(params?: {
  searchQuery?: string;
  category?: ProductType | 'all';
  featured?: boolean;
  tags?: string[];
  limit?: number;
}): Promise<ApiProduct[]> {
  const sp = new URLSearchParams();
  if (params?.searchQuery) sp.set('search', params.searchQuery);
  if (params?.category && params.category !== 'all') sp.set('category', params.category);
  if (params?.featured) sp.set('featured', 'true');
  if (params?.tags?.length) sp.set('tags', params.tags.join(','));
  if (params?.limit) sp.set('limit', String(params.limit));

  const baseUrl = getApiUrl('products');
  const url = `${baseUrl}${sp.toString() ? `?${sp.toString()}` : ''}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load products');
  const data = await res.json();
  return Array.isArray(data.products) ? data.products : [];
}

export async function fetchProductById(id: string): Promise<ApiProduct> {
  const url = getApiUrl(`products/${id}`);
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Product not found');
  const data = await res.json();
  return data.product;
}

export async function createProduct(input: Partial<ApiProduct>): Promise<ApiProduct> {
  const url = getAdminApiUrl('products');
  const res = await fetch(url, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create product');
  return data.product;
}

export async function updateProduct(id: string, input: Partial<ApiProduct>): Promise<ApiProduct> {
  const url = getAdminApiUrl(`products/${id}`);
  const res = await fetch(url, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update product');
  return data.product;
}

export async function deleteProduct(id: string): Promise<void> {
  const url = getAdminApiUrl(`products/${id}`);
  const res = await fetch(url, { method: 'DELETE', headers: getAuthHeaders() });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || 'Failed to delete product');
  }
}
