import { Router } from 'express';
import { listOrders, addItem, payAndInvoice, downloadInvoice } from '../controllers/order.controller.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/', requireAuth(), listOrders);
r.post('/add-item', requireAuth(), addItem);
r.post('/:orderId/pay', requireAuth(), payAndInvoice);
r.get('/:orderId/invoice', downloadInvoice);
export default r;
