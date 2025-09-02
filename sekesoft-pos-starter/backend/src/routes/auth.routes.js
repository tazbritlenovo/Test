import { Router } from 'express';
import { loginWithPin } from '../controllers/auth.controller.js';
const r = Router();
r.post('/login-pin', loginWithPin);
export default r;
