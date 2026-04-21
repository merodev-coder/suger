import { Product, CATEGORIES, BADGE_TYPES } from '../models/Product.js';
import { Category } from '../models/Category.js';
import { z } from 'zod';

const paginationSchema = z.object({
  page: z.string().default('1').transform(Number).pipe(z.number().min(1)),
  limit: z.string().default('50').transform(Number).pipe(z.number().min(1).max(200)),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  search: z.string().optional(),
  featured: z.enum(['true', 'false']).optional(),
  badge: z.string().optional(),
  tags: z.string().optional(),
  minPrice: z.string().optional().transform(val => val ? Number(val) : undefined),
  maxPrice: z.string().optional().transform(val => val ? Number(val) : undefined),
});

const createProductSchema = z.object({
  name: z.string().min(2).max(200),
  category: z.enum(CATEGORIES),
  subcategory: z.string().max(100).optional().transform(val => val === '' ? undefined : val),
  price: z.coerce.number().min(0),
  oldPrice: z.coerce.number().min(0).optional().transform(val => (val === undefined || val === 0) ? undefined : val),
  description: z.string().max(5000).optional().transform(val => val === '' ? undefined : val),
  image: z.string().optional().transform(val => val === '' ? undefined : val),
  images: z.array(z.string()).optional().default([]),
  badge: z.enum(BADGE_TYPES).optional(),
  colors: z.array(z.string()).optional().default([]),
  tags: z.array(z.string()).default([]),
  stockCount: z.coerce.number().int().min(0).default(0),
  isFeatured: z.coerce.boolean().default(false),
  isActive: z.coerce.boolean().default(true),
});

function toDTO(doc) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug || '',
    category: doc.category,
    subcategory: doc.subcategory || '',
    price: doc.price,
    oldPrice: doc.oldPrice || null,
    description: doc.description || '',
    image: doc.image || '',
    images: doc.images || [],
    badge: doc.badge || null,
    colors: doc.colors || [],
    tags: doc.tags || [],
    stockCount: doc.stockCount || 0,
    isFeatured: !!doc.isFeatured,
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function listProducts(req, res, next) {
  try {
    const { page, limit, category, subcategory, search, featured, badge, tags, minPrice, maxPrice } = paginationSchema.parse(req.query);
    
    const filter = { isActive: true };
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (featured !== undefined) filter.isFeatured = featured === 'true';
    if (badge) filter.badge = badge;
    
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = minPrice;
      if (maxPrice !== undefined) filter.price.$lte = maxPrice;
    }
    
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim()).filter(Boolean);
      if (tagArray.length > 0) filter.tags = { $in: tagArray };
    }
    
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }
    
    const skip = (page - 1) * limit;

    const subCategoriesPromise = category
      ? Category.findOne({ type: category }).lean().then(cat =>
          cat ? cat.subCategories.map(s => ({ id: s._id.toString(), name: s.name, slug: s.slug })) : []
        )
      : Promise.resolve([]);

    const [docs, total, availableSubCategories] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
      subCategoriesPromise,
    ]);
    
    res.json({
      products: docs.map(toDTO),
      availableSubCategories,
      pagination: {
        page, limit, total,
        pages: Math.ceil(total / limit),
        hasMore: skip + docs.length < total,
      },
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid query parameters', details: err.errors });
    }
    next(err);
  }
}

export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    const doc = await Product.findById(id).lean();
    if (!doc) return res.status(404).json({ error: 'Product not found' });
    res.json({ product: toDTO(doc) });
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    console.log('Received request body:', JSON.stringify(req.body, null, 2));
    const body = createProductSchema.parse(req.body);
    console.log('Validated body:', JSON.stringify(body, null, 2));
    const product = await Product.create(body);
    res.status(201).json({ product: toDTO(product) });
  } catch (err) {
    console.error('Create product error:', err);
    if (err instanceof z.ZodError) {
      console.error('Zod validation errors:', err.errors);
      return res.status(400).json({ error: 'Invalid product data', details: err.errors });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Product with this name already exists' });
    }
    next(err);
  }
}

const updateProductSchema = z.object({
  name: z.string().min(2).max(200).optional(),
  category: z.enum(CATEGORIES).optional(),
  subcategory: z.string().max(100).optional().transform(val => val === '' ? undefined : val),
  price: z.coerce.number().min(0).optional(),
  oldPrice: z.coerce.number().min(0).optional().transform(val => (val === undefined || val === 0) ? undefined : val),
  description: z.string().max(5000).optional().transform(val => val === '' ? undefined : val),
  image: z.string().optional().transform(val => val === '' ? undefined : val),
  images: z.array(z.string()).optional(),
  badge: z.enum(BADGE_TYPES).optional().nullable(),
  colors: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  stockCount: z.coerce.number().int().min(0).optional(),
  isFeatured: z.coerce.boolean().optional(),
  isActive: z.coerce.boolean().optional(),
});

export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;
    const body = updateProductSchema.parse(req.body);
    
    const updateData = {};
    for (const [key, value] of Object.entries(body)) {
      if (value !== undefined) updateData[key] = value;
    }
    
    const product = await Product.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ product: toDTO(product) });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid product data', details: err.errors });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Product with this name already exists' });
    }
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function getTags(req, res, next) {
  try {
    const products = await Product.find({}, 'tags').lean();
    const tagSet = new Set();
    products.forEach(p => {
      if (Array.isArray(p.tags)) p.tags.forEach(t => { if (t && t.trim()) tagSet.add(t.trim()); });
    });
    const tags = Array.from(tagSet).map(tag => ({
      id: tag.toLowerCase().replace(/\s+/g, '-'),
      name: tag,
      slug: tag.toLowerCase().replace(/\s+/g, '-')
    }));
    res.json({ tags });
  } catch (err) {
    next(err);
  }
}
