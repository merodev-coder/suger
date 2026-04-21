'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  Eye,
  Loader2,
} from 'lucide-react';
import { fetchDashboardStats, type DashboardStats } from '@/lib/adminApi';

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

export default function AdminOverviewPage() {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 size={32} className="animate-spin text-pink" />
      </div>
    );
  }

  const s = data?.stats;
  const stats = [
    { label: 'إجمالي المبيعات', value: `${(s?.totalRevenue || 0).toLocaleString()} ر.س`, change: s?.revenueChange || '0%', up: s?.revenueUp ?? true, icon: DollarSign, color: 'bg-pink-100 text-pink' },
    { label: 'الطلبات', value: String(s?.totalOrders || 0), change: s?.ordersChange || '0%', up: s?.ordersUp ?? true, icon: ShoppingCart, color: 'bg-green-100 text-green-600' },
    { label: 'المنتجات', value: String(s?.totalProducts || 0), change: '', up: true, icon: Package, color: 'bg-blue-100 text-blue-600' },
    { label: 'العملاء', value: String(s?.totalCustomers || 0), change: s?.customersChange || '0%', up: s?.customersUp ?? true, icon: Users, color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-crimson">نظرة عامة</h1>
        <p className="text-text-muted text-sm mt-1">ملخص أداء المتجر</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="admin-card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon size={18} />
              </div>
              {stat.change && (
                <span className={`flex items-center gap-1 text-xs font-bold ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                  {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.change}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
            <p className="text-xs text-text-muted mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="xl:col-span-2 admin-card">
          <div className="flex items-center justify-between p-5 border-b border-sugar-border">
            <h2 className="font-bold text-text-primary">آخر الطلبات</h2>
            <Link href="/admin/orders" className="text-xs text-pink hover:text-crimson flex items-center gap-1">
              عرض الكل <ArrowLeft size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-sugar-border">
                  <th className="text-right p-4 text-text-muted font-medium text-xs">رقم الطلب</th>
                  <th className="text-right p-4 text-text-muted font-medium text-xs">العميل</th>
                  <th className="text-right p-4 text-text-muted font-medium text-xs">المبلغ</th>
                  <th className="text-right p-4 text-text-muted font-medium text-xs">الحالة</th>
                  <th className="text-right p-4 text-text-muted font-medium text-xs">التاريخ</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {(data?.recentOrders || []).map((order) => (
                  <tr key={order.id} className="border-b border-sugar-border/50 hover:bg-pink-50/30 transition-colors">
                    <td className="p-4 font-bold text-crimson">{order.orderID}</td>
                    <td className="p-4 text-text-primary">{order.customerName}</td>
                    <td className="p-4 font-bold text-text-primary">{order.totalPrice.toLocaleString()} ر.س</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusColorMap[order.status] || 'bg-gray-100 text-gray-700'}`}>
                        {statusLabelMap[order.status] || order.status}
                      </span>
                    </td>
                    <td className="p-4 text-text-muted">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</td>
                    <td className="p-4">
                      <Link href={`/admin/orders/${order.id}`} className="text-pink hover:text-crimson">
                        <Eye size={16} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="admin-card">
          <div className="p-5 border-b border-sugar-border">
            <h2 className="font-bold text-text-primary">المنتجات الأكثر مبيعاً</h2>
          </div>
          <div className="p-4 space-y-4">
            {(data?.topProducts || []).map((product, i) => (
              <div key={product.name} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-pink-100 text-pink flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-text-primary truncate">{product.name}</p>
                  <p className="text-xs text-text-muted">{product.totalSold} مبيعات</p>
                </div>
                <span className="text-sm font-bold text-crimson whitespace-nowrap">{product.revenue.toLocaleString()} ر.س</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
