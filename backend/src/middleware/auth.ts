import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export type Role =
  | 'guest' | 'participant' | 'team_captain' | 'school_coordinator'
  | 'volunteer' | 'judge' | 'sponsor' | 'admin' | 'super_admin';

export interface AuthRequest extends Request {
  user?: { id: string; role: Role; email: string };
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' });
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET!) as AuthRequest['user'];
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

export function authorize(...allowed: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthenticated' });
    if (!allowed.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}
