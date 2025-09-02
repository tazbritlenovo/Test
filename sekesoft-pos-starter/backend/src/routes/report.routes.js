import { Router } from 'express';
import { daily } from '../controllers/report.controller.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/daily', requireAuth(['admin']), daily);
export default r;
