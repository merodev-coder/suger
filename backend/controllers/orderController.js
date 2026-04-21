import mongoose from 'mongoose';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';

function buildOrderID() {
  const n = Math.floor(Math.random() * 90000) + 10000;
  return `SB-${n}`;
}

function normalizeOrder(order) {
  const o = order.toObject ? order.toObject() : order;
  const cd = o.customerDetails || {};
  return {
    id: String(o._id),
    orderID: o.orderID,
    customerName: cd.name || '',
    phone: cd.phone || '',
    email: cd.email || '',
    address: cd.address || '',
    city: cd.city || '',
    items: o.items || [],
    totalPrice: o.totalPrice,
    shippingCost: o.shippingCost || 0,
    paymentMethod: o.paymentMethod || 'cod',
    status: o.status,
    trackingNumber: o.trackingNumber || null,
    notes: o.notes || '',
    createdAt: o.createdAt,
    updatedAt: o.updatedAt,
  };
}

export async function createOrder(req, res, next) {
  try {
    const body = req.body || {};
    const items = (body.items || []).map((item) => ({
      product: item.productId || item.product || null,
      name: item.name,
      price: Number(item.price || 0),
      quantity: Number(item.quantity || 1),
      image: item.image || '',
    }));
    
    const totalPrice = Number(body.totalPrice || items.reduce((sum, i) => sum + i.price * i.quantity, 0));
    const orderID = buildOrderID();

    const customerDetails = body.customerDetails || {
      name: body.customerName || '',
      phone: body.phone || '',
      email: body.email || '',
      address: body.address || '',
      city: body.city || '',
    };

    const order = await Order.create({
      orderID,
      customerDetails,
      items,
      totalPrice,
      shippingCost: Number(body.shippingCost || 0),
      paymentMethod: body.paymentMethod || 'cod',
      notes: body.notes || '',
    });

    // Decrement stock
    const stockOps = items
      .filter((item) => item.product)
      .map((item) => ({
        updateOne: {
          filter: { _id: item.product },
          update: [{ $set: { stockCount: { $max: [0, { $subtract: ['$stockCount', item.quantity] }] } } }],
        },
      }));
    if (stockOps.length > 0) {
      Product.bulkWrite(stockOps).catch((err) =>
        console.error('[Stock] Failed to update stock counts:', err.message)
      );
    }

    res.status(201).json({ order: normalizeOrder(order) });
  } catch (err) {
    next(err);
  }
}

export async function getOrderById(req, res, next) {
  try {
    const { id } = req.params;
    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    const order = await Order.findOne(
      isMongoId ? { $or: [{ _id: id }, { orderID: id }] } : { orderID: id }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({ order: normalizeOrder(order) });
  } catch (err) {
    next(err);
  }
}

export async function listOrders(req, res, next) {
  try {
    const { search, status } = req.query;
    const filter = {};
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { 'customerDetails.name': regex },
        { orderID: regex },
        { 'customerDetails.email': regex },
      ];
    }
    if (status && status !== 'all') filter.status = status;
    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ orders: orders.map(o => normalizeOrder(o)) });
  } catch (err) {
    next(err);
  }
}

export async function deleteOrder(req, res, next) {
  try {
    const { id } = req.params;
    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    const order = await Order.findOne(
      isMongoId ? { $or: [{ _id: id }, { orderID: id }] } : { orderID: id }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });

    // Restore stock
    const stockOps = (order.items || [])
      .filter((item) => item.product)
      .map((item) => ({
        updateOne: {
          filter: { _id: item.product },
          update: { $inc: { stockCount: item.quantity || 1 } },
        },
      }));
    if (stockOps.length > 0) {
      await Product.bulkWrite(stockOps).catch((err) =>
        console.error('[Stock] Restore failed:', err.message)
      );
    }

    await Order.findByIdAndDelete(order._id);
    res.json({ message: 'تم حذف الطلب بنجاح', orderId: order.orderID });
  } catch (err) {
    next(err);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status, trackingNumber } = req.body;
    const validStatuses = ['Pending', 'Processing', 'Shipping', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    const update = { status };
    if (trackingNumber) update.trackingNumber = trackingNumber;
    const order = await Order.findOneAndUpdate(
      isMongoId ? { $or: [{ _id: id }, { orderID: id }] } : { orderID: id },
      update,
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({ order: normalizeOrder(order) });
  } catch (err) {
    next(err);
  }
}
