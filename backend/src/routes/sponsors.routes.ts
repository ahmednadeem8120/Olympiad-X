import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
const r = Router();
// TODO: implement sponsors handlers (built out in follow-up modules)
r.get('/', (_req, res) => res.json({ module: 'sponsors', status: 'scaffolded' }));
export default r;
