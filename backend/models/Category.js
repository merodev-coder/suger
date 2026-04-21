import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      enum: ['skincare', 'haircare', 'makeup', 'accessories', 'bundles'],
    },
    label: { type: String, required: true, trim: true },
    subCategories: [
      {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, trim: true },
      },
    ],
  },
  { timestamps: true }
);

categorySchema.pre('save', function (next) {
  this.subCategories.forEach((sub) => {
    if (!sub.slug) {
      sub.slug = sub.name
        .toLowerCase()
        .replace(/[^a-z0-9\u0621-\u064A]+/g, '-')
        .replace(/^-|-$/g, '');
    }
  });
  next();
});

export { categorySchema };

let Category;
export function getCategoryModel(conn) {
  if (!Category && conn) {
    Category = conn.model('Category', categorySchema);
  }
  return Category;
}
export { Category };
