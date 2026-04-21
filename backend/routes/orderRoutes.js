import { Router } from 'express';
import { 
  createOrder, 
  listOrders, 
  getOrderById, 
  updateOrderStatus, 
  deleteOrder 
} from '../controllers/orderController.js';

const router = Router();

// إنشاء أوردر (موجود عندك)
router.post('/', createOrder);

// جلب كل الأوردرات للجدول
router.get('/', listOrders); 

// حل مشكلة الـ 404: جلب أوردر محدد برقم الـ AC-xxxx
router.get('/:id', getOrderById); 

router.patch('/:id/status', updateOrderStatus);
router.delete('/:id', deleteOrder);

export default router;