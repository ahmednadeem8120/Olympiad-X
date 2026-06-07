import { Pool } from 'pg';
import 'dotenv/config';

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const query = (text: string, params?: unknown[]) => pool.query(text, params);