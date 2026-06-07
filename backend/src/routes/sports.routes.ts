import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
const r = Router();
// TODO: implement sports handlers (built out in follow-up modules)
r.get('/', (_req, res) => res.json({ module: 'sports', status: 'scaffolded' }));
export default r;
