import { readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
const uri = process.env.DATABASE_URL;
if (!uri) throw new Error('DATABASE_URL is required');
const connection = await mysql.createConnection(uri);
try {
  const sql = await readFile(new URL('../db/migrations/0000_initial.sql', import.meta.url), 'utf8');
  for (const statement of sql.split(';').map(value => value.trim()).filter(Boolean)) await connection.query(statement);
} finally { await connection.end(); }
