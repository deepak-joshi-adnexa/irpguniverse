import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

let pool: ReturnType<typeof mysql.createPool> | undefined;
export function database() {
  const uri = process.env.DATABASE_URL;
  if (!uri) throw new Error('Database unavailable');
  pool ??= mysql.createPool({ uri, connectionLimit: 8, connectTimeout: 4000, timezone: 'Z' });
  return { pool, orm: drizzle(pool) };
}
