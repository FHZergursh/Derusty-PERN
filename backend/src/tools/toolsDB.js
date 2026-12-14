import 'dotenv/config';
import { neon } from '@neondatabase/serverless';

export const sql = neon(process.env.DATABASE_URL);

export async function createToolDatabase() {
  console.log('Connection established');
  // Create a table
  await sql`
    CREATE TABLE IF NOT EXISTS tools (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      seller TEXT NOT NULL,
      price DECIMAL(12, 2)
    )
  `;
}

