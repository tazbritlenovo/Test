import { Router } from 'express';
import { listTables, upsertTable } from '../controllers/table.controller.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();
r.get('/', requireAuth(), listTables);
r.post('/', requireAuth(['admin']), upsertTable);
r.put('/:id', requireAuth(['admin']), upsertTable);
export default r;
