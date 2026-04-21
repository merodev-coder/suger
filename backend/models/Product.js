import mongoose from 'mongoose';

const CATEGORIES = ['skincare', 'haircare', 'makeup', 'accessories', 'bundles'];
const BADGE_TYPES = ['new', 'bestseller', 'limited', 'natural', 'professional', 'skincare', 'offer'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true, unique: true, sparse: true },
    category: {
      type: String,
      required: true,
      trim: true,
      enum: CATEGORIES,
    },
    subcategory: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, min: 0 },
    description: { type: String, maxlength: 5000 },
    image: { type: String },
    images: [{ type: String }],
    badge: { type: String, enum: BADGE_TYPES },
    colors: [{ type: String }],
    tags: { type: [String], default: [] },
    stockCount: { type: Number, default: 0, min: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-generate slug from name before save
productSchema.pre('save', function (next) {
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\u0621-\u064A\u0660-\u0669]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

productSchema.index({ category: 1, createdAt: -1 });
productSchema.index({ isFeatured: 1, createdAt: -1 });
productSchema.index({ createdAt: -1, _id: -1 });
productSchema.index({ name: 'text', description: 'text' });

export { CATEGORIES, BADGE_TYPES, productSchema };

// Will be registered on the products connection in server.js
let Product;
export function getProductModel(conn) {
  if (!Product && conn) {
    Product = conn.model('Product', productSchema);
  }
  return Product;
}
export { Product };
