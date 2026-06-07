import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
const r = Router();
// TODO: implement schools handlers (built out in follow-up modules)
r.get('/', (_req, res) => res.json({ module: 'schools', status: 'scaffolded' }));
export default r;
