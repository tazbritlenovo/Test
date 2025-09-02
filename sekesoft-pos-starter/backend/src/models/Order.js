import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, default: 1 },
  price: { type: Number, required: true }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table' },
  items: [orderItemSchema],
  status: { type: String, enum: ['open','paid','void'], default: 'open' },
  total: { type: Number, default: 0 },
  paidAt: { type: Date }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
