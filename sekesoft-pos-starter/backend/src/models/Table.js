import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema({
  name: { type: String, required: true },
  seats: { type: Number, default: 4 },
  status: { type: String, enum: ['free','occupied','bill'], default: 'free' }
}, { timestamps: true });

export default mongoose.model('Table', tableSchema);
