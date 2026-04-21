'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit2, Trash2, Eye, Loader2 } from 'lucide-react';
import { fetchProducts, deleteProduct, type ApiProduct } from '@/lib/productsApi';
import ProductForm from '@/components/admin/ProductForm';

const categoryLabels: Record<string, string> = {
  skincare: 'العناية بالبشرة',
  haircare: 'العناية بالشعر',
  makeup: 'المكياج',
  accessories: 'الإكسسوارات',
  bundles: 'شوقر فريندز',
};

function stockStatus(count: number) {
  if (count === 0) return { label: 'نفذ', style: 'bg-red-100 text-red-600' };
  if (count <= 10) return { label: 'قليل', style: 'bg-yellow-100 text-yellow-700' };
  return { label: 'متاح', style: 'bg-green-100 text-green-700' };
}

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ApiProduct | undefined>();

  const loadProducts = () => {
    setLoading(true);
    fetchProducts()
      .then(setProducts)
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadProducts(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنتِ متأكدة من حذف هذا المنتج؟')) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch { /* ignore */ }
  };

  const handleAddProduct = () => {
    setEditingProduct(undefined);
    setShowProductForm(true);
  };

  const handleEditProduct = (product: ApiProduct) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleProductFormClose = () => {
    setShowProductForm(false);
    setEditingProduct(undefined);
  };

  const handleProductFormSuccess = () => {
    loadProducts();
  };

  const filtered = products.filter((p) =>
    p.name.includes(search) || (categoryLabels[p.category] || '').includes(search)
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-crimson">المنتجات</h1>
          <p className="text-text-muted text-sm mt-1">إدارة جميع المنتجات في المتجر</p>
        </div>
        <button onClick={handleAddProduct} className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5">
          <Plus size={16} />
          إضافة منتج
        </button>
      </div>

      {/* Search & Filters */}
      <div className="admin-card p-4 mb-6">
        <div className="relative">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="ابحثي عن منتج..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field w-full pr-10"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={32} className="animate-spin text-pink" />
        </div>
      ) : (
      /* Products Table */
      <div className="admin-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sugar-border bg-pink-50/50">
              <th className="text-right p-4 text-text-muted font-medium text-xs">المنتج</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">الفئة</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">السعر</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">المخزون</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">الحالة</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product, i) => {
              const ss = stockStatus(product.stockCount);
              return (
              <motion.tr
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-sugar-border/50 hover:bg-pink-50/30 transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="font-bold text-text-primary">{product.name}</span>
                  </div>
                </td>
                <td className="p-4 text-text-muted">{categoryLabels[product.category] || product.category}</td>
                <td className="p-4 font-bold text-crimson">{product.price} ر.س</td>
                <td className="p-4 text-text-primary">{product.stockCount}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${ss.style}`}>
                    {ss.label}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-pink-50 text-text-muted hover:text-pink transition-colors">
                      <Eye size={14} />
                    </button>
                    <button onClick={() => handleEditProduct(product)} className="p-1.5 rounded-lg hover:bg-pink-50 text-text-muted hover:text-pink transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-text-muted hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </motion.tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-text-muted">لا توجد منتجات مطابقة</div>
        )}
      </div>
      )}
      {/* Product Form Modal */}
      <ProductForm
        product={editingProduct}
        isOpen={showProductForm}
        onClose={handleProductFormClose}
        onSuccess={handleProductFormSuccess}
      />
    </div>
  );
}
