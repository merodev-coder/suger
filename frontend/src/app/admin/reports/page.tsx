'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Users,
  ArrowUp,
  ArrowDown,
  BarChart3,
  PieChart,
  Loader2,
} from 'lucide-react';
import { fetchDashboardStats, fetchMonthlyPerformance, type DashboardStats, type MonthlyPerformance } from '@/lib/adminApi';

const categoryBreakdown = [
  { name: 'العناية بالبشرة', percentage: 35, color: 'bg-pink' },
  { name: 'المكياج', percentage: 28, color: 'bg-crimson' },
  { name: 'العناية بالشعر', percentage: 20, color: 'bg-purple-500' },
  { name: 'الإكسسوارات', percentage: 12, color: 'bg-blue-500' },
  { name: 'شوقر فريندز', percentage: 5, color: 'bg-green-500' },
];

export default function AdminReportsPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [monthly, setMonthly] = useState<MonthlyPerformance>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchDashboardStats(), fetchMonthlyPerformance().catch(() => [])])
      .then(([s, m]) => { setStats(s); setMonthly(m); })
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

  const s = stats?.stats;
  const totalRevenue = s?.totalRevenue || 0;
  const totalOrders = s?.totalOrders || 0;
  const avgOrder = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const summaryStats = [
    { label: 'إجمالي الإيرادات', value: `${totalRevenue.toLocaleString()} ر.س`, change: s?.revenueChange || '0%', up: s?.revenueUp ?? true, icon: DollarSign },
    { label: 'متوسط قيمة الطلب', value: `${avgOrder} ر.س`, change: '', up: true, icon: TrendingUp },
    { label: 'إجمالي الطلبات', value: String(totalOrders), change: s?.ordersChange || '0%', up: s?.ordersUp ?? true, icon: ShoppingCart },
    { label: 'العملاء', value: String(s?.totalCustomers || 0), change: s?.customersChange || '0%', up: s?.customersUp ?? true, icon: Users },
  ];

  const monthlyRevenue = monthly.length > 0
    ? monthly.map((m) => ({ month: m.month, revenue: m.revenue, orders: m.orderCount }))
    : [];
  const maxRevenue = monthlyRevenue.length > 0 ? Math.max(...monthlyRevenue.map((m) => m.revenue)) : 1;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-crimson">التقارير</h1>
        <p className="text-text-muted text-sm mt-1">تحليل أداء المتجر والمبيعات</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {summaryStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="admin-card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink flex items-center justify-center">
                <stat.icon size={18} />
              </div>
              {stat.change && (
              <span className={`flex items-center gap-1 text-xs font-bold ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                {stat.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                {stat.change}
              </span>
              )}
            </div>
            <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
            <p className="text-xs text-text-muted mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart (bar chart visual) */}
        <div className="xl:col-span-2 admin-card">
          <div className="flex items-center justify-between p-5 border-b border-sugar-border">
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-pink" />
              <h2 className="font-bold text-text-primary">الإيرادات الشهرية</h2>
            </div>
            <span className="text-xs text-text-muted">آخر 6 أشهر</span>
          </div>
          <div className="p-5">
            {monthlyRevenue.length === 0 ? (
              <div className="text-center py-16 text-text-muted">لا توجد بيانات شهرية بعد</div>
            ) : (
            <>
            <div className="flex items-end gap-3 h-48">
              {monthlyRevenue.map((m, i) => (
                <motion.div
                  key={m.month}
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex-1 flex flex-col items-center justify-end"
                >
                  <div
                    className="w-full bg-gradient-to-t from-crimson to-pink rounded-t-lg relative group cursor-pointer"
                    style={{ height: '100%' }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-crimson text-white text-[10px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {m.revenue.toLocaleString()} ر.س
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex gap-3 mt-3">
              {monthlyRevenue.map((m) => (
                <div key={m.month} className="flex-1 text-center">
                  <span className="text-[10px] text-text-muted">{m.month}</span>
                </div>
              ))}
            </div>
            </>
            )}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="admin-card">
          <div className="flex items-center justify-between p-5 border-b border-sugar-border">
            <div className="flex items-center gap-2">
              <PieChart size={18} className="text-pink" />
              <h2 className="font-bold text-text-primary">المبيعات حسب الفئة</h2>
            </div>
          </div>
          <div className="p-5 space-y-4">
            {categoryBreakdown.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-text-primary">{cat.name}</span>
                  <span className="text-xs font-bold text-crimson">{cat.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-pink-50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percentage}%` }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }}
                    className={`h-full rounded-full ${cat.color}`}
                  />
                </div>
                <span className="text-[10px] text-text-muted">{cat.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      <div className="admin-card overflow-x-auto">
        <div className="p-5 border-b border-sugar-border">
          <h2 className="font-bold text-text-primary">تفاصيل الأشهر</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sugar-border bg-pink-50/50">
              <th className="text-right p-4 text-text-muted font-medium text-xs">الشهر</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">الإيرادات</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">عدد الطلبات</th>
              <th className="text-right p-4 text-text-muted font-medium text-xs">متوسط الطلب</th>
            </tr>
          </thead>
          <tbody>
            {monthlyRevenue.map((m) => (
              <tr key={m.month} className="border-b border-sugar-border/50 hover:bg-pink-50/30 transition-colors">
                <td className="p-4 font-bold text-text-primary">{m.month}</td>
                <td className="p-4 font-bold text-crimson">{m.revenue.toLocaleString()} ر.س</td>
                <td className="p-4 text-text-primary">{m.orders}</td>
                <td className="p-4 text-text-muted">{m.orders > 0 ? Math.round(m.revenue / m.orders) : 0} ر.س</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
