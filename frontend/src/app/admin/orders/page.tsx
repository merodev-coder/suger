'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, Eye, Filter, Loader2 } from 'lucide-react';
import { fetchOrders, type ApiOrder } from '@/lib/adminApi';

const statusColorMap: Record<string, string> = {
  Pending: 'bg-pink-100 text-pink',
  Processing: 'bg-yellow-100 text-yellow-700',
  Shipping: 'bg-blue-100 text-blue-700',
  Completed: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-600',
};

const statusLabelMap: Record<string, string> = {
  Pending: 'جديد',
  Processing: 'قيد التجهيز',
  Shipping: 'قيد التوصيل',
  Completed: 'مكتمل',
  Cancelled: 'ملغي',
};

const paymentLabels: Record<string, string> = {
  card: 'بطاقة ائتمان',
  bank_transfer: 'تحويل بنكي',
  cod: 'الدفع عند الاستلام',
  apple_pay: 'Apple Pay',
};

const statusFilters = [
  { key: 'all', label: 'الكل' },
  { key: 'Pending', label: 'جديد' },
  { key: 'Processing', label: 'قيد التجهيز' },
  { key: 'Shipping', label: 'قيد التوصيل' },
  { key: 'Completed', label: 'مكتمل' },
  { key: 'Cancelled', label: 'ملغي' },
];

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchOrders()
      .then(setOrders)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = orders.filter((o) => {
    const matchesSearch = (o.customerName || '').includes(search) || (o.orderID || '').includes(search) || (o.email || '').includes(search);
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-crimson">الطلبات</h1>
        <p className="text-text-muted text-sm mt-1">إدارة ومتابعة جميع طلبات العملاء</p>
      </div>

      {/* Filters */}
      <div className="admin-card p-4 mb-6 space-y-4">
        <div className="relative">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="ابحثي برقم الطلب أو اسم العميل..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field w-full pr-10"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={14} className="text-text-muted" />
          {statusFilters.map((s) => (
            <button
              key={s.key}
              onClick={() => setStatusFilter(s.key)}
              className={`filter-tab text-xs ${statusFilter === s.key ? 'active' : ''}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-text-muted mb-4">عرض {filtered.length} طلب</p>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={32} className="animate-spin text-pink" />
        </div>
      ) : (
      /* Orders Table */
      <div className="admin-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sugar-border bg-pink-50/50">
              <th className="text-right p-4 text-text-muted font-medium text-xs">رقم الطلب</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">العميل</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">المنتجات</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">المبلغ</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">طريقة الدفع</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">الحالة</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">التاريخ</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order, i) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-sugar-border/50 hover:bg-pink-50/30 transition-colors"
              >
                <td className="p-4 font-bold text-crimson">{order.orderID}</td>
                <td className="p-4">
                  <div>
                    <p className="font-bold text-text-primary">{order.customerName}</p>
                    <p className="text-xs text-text-muted">{order.email}</p>
                  </div>
                </td>
                <td className="p-4 text-text-primary">{order.items.reduce((s, it) => s + (it.quantity || 1), 0)} منتجات</td>
                <td className="p-4 font-bold text-text-primary">{order.totalPrice.toLocaleString()} ر.س</td>
                <td className="p-4 text-text-muted text-xs">{paymentLabels[order.paymentMethod] || order.paymentMethod}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusColorMap[order.status] || 'bg-gray-100 text-gray-700'}`}>
                    {statusLabelMap[order.status] || order.status}
                  </span>
                </td>
                <td className="p-4 text-text-muted">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</td>
                <td className="p-4">
                  <Link href={`/admin/orders/${order.id}`} className="p-1.5 rounded-lg hover:bg-pink-50 text-text-muted hover:text-pink transition-colors inline-flex">
                    <Eye size={14} />
                  </Link>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-text-muted">لا توجد طلبات مطابقة</div>
        )}
      </div>
      )}
    </div>
  );
}
