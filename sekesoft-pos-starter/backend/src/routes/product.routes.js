import { Router } from 'express';
import { listProducts, createProduct, updateProduct, removeProduct } from '../controllers/product.controller.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/', requireAuth(), listProducts);
r.post('/', requireAuth(['admin']), createProduct);
r.put('/:id', requireAuth(['admin']), updateProduct);
r.delete('/:id', requireAuth(['admin']), removeProduct);
export default r;
