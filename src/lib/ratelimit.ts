import { createHmac } from 'node:crypto';
import type { ResultSetHeader } from 'mysql2';
import { database } from './db';

export async function withinLimit(scope: string, ip: string, count: number, windowMs: number) {
  const secret = process.env.RATE_LIMIT_SECRET || (process.env.DATABASE_URL &&
    createHmac('sha256', process.env.DATABASE_URL).update('irpguniverse-rate-limit-v1').digest('hex'));
  if (!secret) throw new Error('Rate limit configuration missing');
  const window = Math.floor(Date.now() / windowMs);
  const ipHash = createHmac('sha256', secret).update(ip).digest('hex');
  const bucket = scope + ':' + window + ':' + ipHash;
  const expires = new Date((window + 2) * windowMs);
  const { pool } = database();
  const connection = await pool.getConnection();
  try {
    await connection.query('INSERT IGNORE INTO rate_limits (bucket, hits, expires) VALUES (?, 0, ?)', [bucket, expires]);
    const [result] = await connection.execute<ResultSetHeader>(
      'UPDATE rate_limits SET hits = hits + 1 WHERE bucket = ? AND hits < ?', [bucket, count],
    );
    return result.affectedRows === 1;
  } finally {
    connection.release();
  }
}
