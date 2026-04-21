import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { listOrders, updateOrderStatus, deleteOrder } from '../controllers/orderController.js';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  listProducts,
} from '../controllers/productController.js';
import {
  getMonthlyPerformance,
  getMonthlyAudit,
  getTopSellingItems,
  getOrdersForExport,
} from '../controllers/analyticsController.js';
import {
  listCategories,
  createCategory,
  updateCategory,
  addSubCategory,
  removeSubCategory,
} from '../controllers/categoryController.js';
import { getDashboardStats } from '../controllers/adminController.js';

const router = Router();

// Dashboard
router.get('/stats', authMiddleware, getDashboardStats);

// Orders
router.get('/orders', authMiddleware, listOrders);
router.patch('/orders/:id', authMiddleware, updateOrderStatus);
router.delete('/orders/:id', authMiddleware, deleteOrder);

// Products
router.get('/products', authMiddleware, listProducts);
router.post('/products', authMiddleware, createProduct);
router.put('/products/:id', authMiddleware, updateProduct);
router.delete('/products/:id', authMiddleware, deleteProduct);

// Categories
router.get('/categories', authMiddleware, listCategories);
router.post('/categories', authMiddleware, createCategory);
router.patch('/categories/:id', authMiddleware, updateCategory);
router.post('/categories/:type/subcategories', authMiddleware, addSubCategory);
router.delete('/categories/:type/subcategories/:subId', authMiddleware, removeSubCategory);

// Analytics
router.get('/monthly-performance', authMiddleware, getMonthlyPerformance);
router.get('/monthly-audit', authMiddleware, getMonthlyAudit);
router.get('/top-selling', authMiddleware, getTopSellingItems);
router.get('/orders-export', authMiddleware, getOrdersForExport);

export default router;
