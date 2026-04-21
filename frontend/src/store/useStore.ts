'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ProductType } from '@/lib/productSchema';
import { getApiUrl, getAdminApiUrl } from '@/lib/apiConfig';

export type Tag = { id: string; name: string; slug: string };

export type Product = {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  image?: string;
  images: string[];
  category: ProductType;
  subcategory: string;
  price: number;
  oldPrice?: number;
  description?: string;
  stockCount: number;
  badge?: string;
  colors: string[];
  tags: string[];
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Order = {
  id: string;
  status: 'pending' | 'completed' | 'cancelled';
  items: { name: string; price: number; quantity: number; image?: string }[];
  totalPrice: number;
  createdAt: number;
};

export type SubCategory = {
  id: string;
  name: string;
  slug: string;
};

export type Filters = {
  searchQuery: string;
  category: ProductType | 'all';
  subcategory: string;
  tags: string[];
  priceRange: [number, number];
};

type CartItem = Product & { quantity: number };

type StoreState = {
  cartItems: CartItem[];
  orders: Order[];
  filters: Filters;
  products: Product[];
  productsLoading: boolean;
  tags: Tag[];
  availableSubCategories: SubCategory[];
  isAuthenticated: boolean;
  token: string | null;
};

type StoreActions = {
  setSearchQuery: (query: string) => void;
  setCategory: (category: Filters['category']) => void;
  setSubcategory: (subcategory: string) => void;
  toggleTag: (tag: string) => void;
  clearTags: () => void;
  setPriceRange: (priceRange: [number, number]) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: () => Promise<Order>;
  removeOrder: (id: string) => void;
  setProducts: (products: Product[]) => void;
  setProductsLoading: (loading: boolean) => void;
  setTags: (tags: Tag[]) => void;
  fetchProducts: (params?: {
    searchQuery?: string;
    category?: string;
    subcategory?: string;
    tags?: string[];
    minPrice?: number;
    maxPrice?: number;
  }) => Promise<void>;
  fetchTags: () => Promise<void>;
  createProduct: (product: Partial<Product>) => Promise<Product>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  getFilteredProducts: () => Product[];
  getTotalCartPrice: () => number;
};

function _getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days: number) {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function deleteCookie(name: string) {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

export const useStore = create<StoreState & StoreActions>()(
  persist(
    (set, get) => ({
      cartItems: [],
      orders: [],
      filters: { searchQuery: '', category: 'all', subcategory: '', tags: [], priceRange: [0, 5000] },
      products: [],
      productsLoading: false,
      tags: [],
      availableSubCategories: [],
      isAuthenticated: false,
      token: null,

      setSearchQuery: (query) => {
        set((state) => ({ filters: { ...state.filters, searchQuery: query } }));
        get().fetchProducts({
          searchQuery: query,
          category: get().filters.category,
          tags: get().filters.tags,
        });
      },

      setCategory: (category) => {
        set((state) => ({ filters: { ...state.filters, category, subcategory: '' } }));
        get().fetchProducts({
          searchQuery: get().filters.searchQuery,
          category,
          tags: get().filters.tags,
        });
      },

      setSubcategory: (subcategory) => {
        set((state) => ({ filters: { ...state.filters, subcategory } }));
        get().fetchProducts({
          searchQuery: get().filters.searchQuery,
          category: get().filters.category,
          subcategory,
          tags: get().filters.tags,
          minPrice: get().filters.priceRange[0],
          maxPrice: get().filters.priceRange[1],
        });
      },

      toggleTag: (tag) => {
        const current = get().filters.tags;
        const tags = current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag];
        set((state) => ({ filters: { ...state.filters, tags } }));
        get().fetchProducts({
          searchQuery: get().filters.searchQuery,
          category: get().filters.category,
          tags,
        });
      },

      setPriceRange: (priceRange: [number, number]) => {
        set((state) => ({ filters: { ...state.filters, priceRange } }));
        get().fetchProducts({
          searchQuery: get().filters.searchQuery,
          category: get().filters.category,
          tags: get().filters.tags,
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
        });
      },

      clearTags: () => {
        set((state) => ({ filters: { ...state.filters, tags: [], subcategory: '', priceRange: [0, 5000] } }));
        get().fetchProducts({
          searchQuery: get().filters.searchQuery,
          category: get().filters.category,
          tags: [],
          minPrice: 0,
          maxPrice: 5000,
        });
      },

      addToCart: (product) => {
        const existing = get().cartItems.find((p) => p.id === product.id);
        if (existing) {
          set((state) => ({
            cartItems: state.cartItems.map((p) =>
              p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
            ),
          }));
          return;
        }
        set((state) => ({ cartItems: [...state.cartItems, { ...product, quantity: 1 }] }));
      },

      removeFromCart: (id) => {
        set((state) => ({ cartItems: state.cartItems.filter((p) => p.id !== id) }));
      },

      updateCartQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(id);
          return;
        }
        set((state) => ({
          cartItems: state.cartItems.map((p) => (p.id === id ? { ...p, quantity } : p)),
        }));
      },

      clearCart: () => set({ cartItems: [] }),

      placeOrder: async () => {
        const state = get();
        const totalPrice = state.cartItems.reduce((sum, p) => sum + p.price * p.quantity, 0);
        const order: Order = {
          id: `SB-${Math.floor(Math.random() * 90000) + 10000}`,
          status: 'pending',
          items: state.cartItems.map((p) => ({
            name: p.name,
            price: p.price,
            quantity: p.quantity,
            image: p.image,
          })),
          totalPrice,
          createdAt: Date.now(),
        };

        const res = await fetch(getApiUrl('orders'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderID: order.id,
            customerName: 'عميل',
            phone: '',
            items: order.items,
            totalPrice,
          }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error || data?.message || 'فشل إنشاء الطلب');
        }
        set((state) => ({ orders: [order, ...state.orders], cartItems: [] }));
        return order;
      },

      removeOrder: (id) => {
        set((state) => ({ orders: state.orders.filter((o) => o.id !== id) }));
      },

      setProducts: (products) => set({ products }),
      setProductsLoading: (loading) => set({ productsLoading: loading }),
      setTags: (tags) => set({ tags }),

      fetchTags: async () => {
        try {
          const res = await fetch(getApiUrl('products/tags'), { cache: 'no-store' });
          if (!res.ok) throw new Error('Failed to fetch tags');
          const data = await res.json();
          set({ tags: data.tags || [] });
        } catch (error) {
          console.error('Error fetching tags:', error);
          set({ tags: [] });
        }
      },

      fetchProducts: async (params) => {
        set({ productsLoading: true });
        try {
          const searchParams = new URLSearchParams();
          if (params?.searchQuery) searchParams.set('search', params.searchQuery);
          if (params?.category && params.category !== 'all')
            searchParams.set('category', params.category);
          if (params?.subcategory) searchParams.set('subcategory', params.subcategory);
          if (params?.tags?.length) searchParams.set('tags', params.tags.join(','));
          if (params?.minPrice !== undefined) searchParams.set('minPrice', String(params.minPrice));
          if (params?.maxPrice !== undefined) searchParams.set('maxPrice', String(params.maxPrice));

          const baseUrl = getApiUrl('products');
          const url = `${baseUrl}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;

          const res = await fetch(url, { cache: 'no-store' });
          if (!res.ok) throw new Error('Failed to fetch products');

          const data = await res.json();

          set({
            products: data.products || [],
            availableSubCategories: data.availableSubCategories || [],
          });
        } catch (error) {
          console.error('Error fetching products:', error);
          set({ products: [] });
        } finally {
          set({ productsLoading: false });
        }
      },

      createProduct: async (product) => {
        const token = _getCookie('sugar_admin_token');
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (token) headers.Authorization = `Bearer ${token}`;

        const res = await fetch(getAdminApiUrl('products'), {
          method: 'POST',
          headers,
          body: JSON.stringify(product),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Failed to create product');
        }
        const data = await res.json();
        await get().fetchProducts();
        return data.product;
      },

      updateProduct: async (id, product) => {
        const token = _getCookie('sugar_admin_token');
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (token) headers.Authorization = `Bearer ${token}`;

        const res = await fetch(getAdminApiUrl(`products/${id}`), {
          method: 'PUT',
          headers,
          body: JSON.stringify(product),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Failed to update product');
        }
        const data = await res.json();
        await get().fetchProducts();
        return data.product;
      },

      deleteProduct: async (id) => {
        const token = _getCookie('sugar_admin_token');
        const headers: Record<string, string> = {};
        if (token) headers.Authorization = `Bearer ${token}`;

        const res = await fetch(getAdminApiUrl(`products/${id}`), {
          method: 'DELETE',
          headers,
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Failed to delete product');
        }
        await get().fetchProducts();
      },

      login: async (username, password) => {
        const res = await fetch(getApiUrl('auth/login'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        const data = await res.json();
        if (!res.ok || !data.token) {
          throw new Error(data.error || 'بيانات دخول غير صحيحة');
        }
        setCookie('sugar_admin_token', data.token, 7);
        set({ isAuthenticated: true, token: data.token });
        return true;
      },

      logout: () => {
        deleteCookie('sugar_admin_token');
        set({ isAuthenticated: false, token: null });
      },

      getFilteredProducts: () => {
        const { products, filters } = get();
        const q = filters.searchQuery.trim().toLowerCase();
        return products.filter((p) => {
          if (filters.category !== 'all' && p.category !== filters.category) return false;
          if (q) {
            const hay = `${p.name} ${p.subcategory} ${p.description || ''}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          if (filters.tags.length > 0) {
            if (!filters.tags.some((t) => p.tags.includes(t))) return false;
          }
          if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;
          return true;
        });
      },

      getTotalCartPrice: () => {
        return get().cartItems.reduce((sum, p) => sum + p.price * p.quantity, 0);
      },
    }),
    {
      name: 'sugar-beauty-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cartItems: state.cartItems,
        orders: state.orders,
      }),
    }
  )
);
