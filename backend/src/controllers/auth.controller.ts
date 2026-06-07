import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { query } from '../config/db.js';

export async function register(req: Request, res: Response) {
  const { email, password, full_name, phone, role } = req.body;
  if (!email || !password || !full_name) {
    return res.status(400).json({ error: 'email, password, full_name required' });
  }
  const hash = await bcrypt.hash(password, 10);
  const verifyToken = crypto.randomBytes(24).toString('hex');
  try {
    const { rows } = await query(
      `INSERT INTO users (email, password_hash, full_name, phone, role, verify_token)
       VALUES ($1,$2,$3,$4,COALESCE($5,'participant'),$6)
       RETURNING id, email, full_name, role`,
      [email, hash, full_name, phone ?? null, role ?? null, verifyToken]
    );
    // TODO: send verifyToken via email provider
    res.status(201).json({ user: rows[0], verifyToken });
  } catch (e: any) {
    if (e.code === '23505') return res.status(409).json({ error: 'Email already registered' });
    throw e;
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const { rows } = await query('SELECT * FROM users WHERE email = $1', [email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as jwt.SignOptions['expiresIn'] }
  );
  res.json({ token, user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role } });
}

export async function verifyEmail(req: Request, res: Response) {
  const { token } = req.query;
  const { rowCount } = await query(
    `UPDATE users SET email_verified = TRUE, verify_token = NULL WHERE verify_token = $1`,
    [token]
  );
  if (!rowCount) return res.status(400).json({ error: 'Invalid or expired token' });
  res.json({ verified: true });
}
