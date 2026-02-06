import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT) || 5432,
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || '',
  database: process.env.PGDATABASE || 'joyas'
});

pool.on('error', (err) => {
  console.error('Unexpected DB error', err);
});

export async function query(text, params) {
  return pool.query(text, params);
}

export default pool;
