import Order from '../models/Order.js';

export const daily = async (req, res) => {
  const since = new Date(); since.setHours(0,0,0,0);
  const orders = await Order.find({ createdAt: { $gte: since }, status: 'paid' });
  const total = orders.reduce((s, o) => s + o.total, 0);
  res.json({ date: since.toISOString().slice(0,10), count: orders.length, total });
};
