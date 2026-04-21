import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';

export async function getDashboardStats(req, res, next) {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const [
      totalProducts,
      totalOrders,
      monthOrders,
      lastMonthOrders,
      recentOrders,
      topProducts,
    ] = await Promise.all([
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Order.find({ createdAt: { $gte: startOfMonth } }).lean(),
      Order.find({ createdAt: { $gte: startOfLastMonth, $lt: startOfMonth } }).lean(),
      Order.find().sort({ createdAt: -1 }).limit(10).lean(),
      // Top products by order frequency
      Order.aggregate([
        { $unwind: '$items' },
        { $group: { _id: '$items.name', totalSold: { $sum: '$items.quantity' }, revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } },
        { $sort: { totalSold: -1 } },
        { $limit: 5 },
      ]),
    ]);

    const monthRevenue = monthOrders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const lastMonthRevenue = lastMonthOrders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const revenueChange = lastMonthRevenue > 0
      ? (((monthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100).toFixed(1)
      : '0';

    const monthCustomers = new Set(monthOrders.map(o => o.customerDetails?.phone).filter(Boolean)).size;
    const lastMonthCustomers = new Set(lastMonthOrders.map(o => o.customerDetails?.phone).filter(Boolean)).size;
    const customersChange = lastMonthCustomers > 0
      ? (((monthCustomers - lastMonthCustomers) / lastMonthCustomers) * 100).toFixed(1)
      : '0';

    res.json({
      stats: {
        totalRevenue: monthRevenue,
        revenueChange: `${monthRevenue >= lastMonthRevenue ? '+' : ''}${revenueChange}%`,
        revenueUp: monthRevenue >= lastMonthRevenue,
        totalOrders: monthOrders.length,
        ordersChange: lastMonthOrders.length > 0
          ? `${monthOrders.length >= lastMonthOrders.length ? '+' : ''}${(((monthOrders.length - lastMonthOrders.length) / lastMonthOrders.length) * 100).toFixed(1)}%`
          : '0%',
        ordersUp: monthOrders.length >= lastMonthOrders.length,
        totalProducts,
        totalCustomers: monthCustomers,
        customersChange: `${monthCustomers >= lastMonthCustomers ? '+' : ''}${customersChange}%`,
        customersUp: monthCustomers >= lastMonthCustomers,
      },
      recentOrders: recentOrders.map((o) => ({
        id: o._id.toString(),
        orderID: o.orderID,
        customerName: o.customerDetails?.name || '',
        totalPrice: o.totalPrice,
        status: o.status,
        itemCount: (o.items || []).reduce((s, i) => s + (i.quantity || 1), 0),
        createdAt: o.createdAt,
      })),
      topProducts: topProducts.map((p) => ({
        name: p._id,
        totalSold: p.totalSold,
        revenue: p.revenue,
      })),
    });
  } catch (err) {
    next(err);
  }
}
