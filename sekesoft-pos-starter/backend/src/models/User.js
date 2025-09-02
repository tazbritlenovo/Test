import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pin: { type: String, required: true }, // hashed
  role: { type: String, enum: ['admin','waiter','kitchen'], default: 'waiter' },
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
