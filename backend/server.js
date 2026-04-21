import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  connectAllDBs,
  accountsConnection,
  productsConnection,
  ordersConnection,
} from './config/db.js';
import { getProductModel } from './models/Product.js';
import { getOrderModel } from './models/Order.js';
import { getCategoryModel } from './models/Category.js';
import { getUserModel } from './models/User.js';

import authRoutes from './routes/authRoutes.js';
import userAuthRoutes from './routes/userAuthRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import {
  apiLimiter,
  authLimiter,
  securityHeaders,
  sanitizeData,
  preventParameterPollution,
  requestLogger,
} from './middleware/security.js';

import { getTags } from './controllers/productController.js';
import { getSubCategories, listCategories } from './controllers/categoryController.js';

const app = express();
app.set('trust proxy', 1);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:4029', 'http://localhost:5001'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'X-Admin-Auth'],
  credentials: true,
}));

app.use(securityHeaders);
app.use(sanitizeData);
app.use(preventParameterPollution);
app.use(requestLogger);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use('/api/', apiLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/user/login', authLimiter);
app.use('/api/user/register', authLimiter);

const uploadsPath = path.join(__dirname, 'uploads');
app.use('/uploads', express.static(uploadsPath));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userAuthRoutes);
app.use('/api/products', productRoutes);
app.use('/api/tags', getTags);
app.get('/api/categories', listCategories);
app.get('/api/categories/:type/subcategories', getSubCategories);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/ping', (req, res) => {
  res.status(200).json({ message: 'Sugar Beauty API is alive' });
});

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5001;

connectAllDBs()
  .then(() => {
    // Register models on their respective connections
    if (accountsConnection) getUserModel(accountsConnection);
    if (productsConnection) {
      getProductModel(productsConnection);
      getCategoryModel(productsConnection);
    }
    if (ordersConnection) getOrderModel(ordersConnection);

    app.listen(port, '0.0.0.0', () => {
      console.log(` Sugar Beauty API running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
  });