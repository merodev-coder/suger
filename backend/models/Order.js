import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
    image: { type: String },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderID: { type: String, required: true, unique: true },
    customerDetails: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String },
      address: { type: String },
      city: { type: String },
    },
    items: [orderItemSchema],
    totalPrice: { type: Number, required: true },
    shippingCost: { type: Number, default: 0 },
    paymentMethod: {
      type: String,
      enum: ['card', 'bank_transfer', 'cod', 'apple_pay'],
      default: 'cod',
    },
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Shipping', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    trackingNumber: { type: String },
    notes: { type: String },
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ orderID: 1 });

export { orderSchema };

let Order;
export function getOrderModel(conn) {
  if (!Order && conn) {
    Order = conn.model('Order', orderSchema);
  }
  return Order;
}
export { Order };
