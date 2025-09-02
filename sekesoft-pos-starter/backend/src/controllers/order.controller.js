import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Table from '../models/Table.js';
import { generateInvoicePDF } from '../utils/pdf.js';
import path from 'path';
import fs from 'fs';

export const listOrders = async (req, res) => {
  const items = await Order.find().populate('table').sort({ createdAt: -1 }).limit(50);
  res.json(items);
};

export const addItem = async (req, res) => {
  const { tableId, productId, qty } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  let order = await Order.findOne({ table: tableId, status: 'open' });
  if (!order) order = await Order.create({ table: tableId, items: [] });
  order.items.push({ product: product._id, qty: qty || 1, price: product.price });
  order.total = order.items.reduce((sum, it) => sum + it.qty * it.price, 0);
  await order.save();
  await Table.findByIdAndUpdate(tableId, { status: 'occupied' });
  res.json(await order.populate('table'));
};

export const payAndInvoice = async (req, res) => {
  const { orderId } = req.params;
  const order = await Order.findById(orderId).populate('items.product');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.status = 'paid';
  order.paidAt = new Date();
  await order.save();

  const safeTmp = path.resolve('invoices');
  if (!fs.existsSync(safeTmp)) fs.mkdirSync(safeTmp);
  const filepath = path.join(safeTmp, `invoice-${order._id}.pdf`);
  const flat = {
    _id: order._id,
    items: order.items.map(it => ({ name: it.product.name, qty: it.qty, price: it.price })),
    total: order.total
  };
  await generateInvoicePDF({ order: flat, filepath, business: { name: 'SekeSoft POS' } });
  res.json({ ok: true, invoice: `/api/orders/${order._id}/invoice` });
};

export const downloadInvoice = async (req, res) => {
  const { orderId } = req.params;
  const filepath = path.resolve('invoices', `invoice-${orderId}.pdf`);
  if (!fs.existsSync(filepath)) return res.status(404).json({ message: 'Invoice not found' });
  res.sendFile(filepath);
};
