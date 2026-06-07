import { Router } from 'express';
import { register, login, verifyEmail } from '../controllers/auth.controller.js';
const r = Router();
r.post('/register', register);
r.post('/login', login);
r.get('/verify', verifyEmail);
export default r;
