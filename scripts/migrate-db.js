import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
dotenv.config({ path: path.join(rootDir, '.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'library_db',
};

async function main() {
  const conn = await mysql.createConnection(dbConfig);
  try {
    console.log('Adding missing columns to books table...');
    
    const queries = [
      "ALTER TABLE books ADD COLUMN isbn VARCHAR(20)",
      "ALTER TABLE books ADD COLUMN publisher VARCHAR(255)",
      "ALTER TABLE books ADD COLUMN year_of_publication INT",
      "ALTER TABLE books ADD COLUMN image_url_s VARCHAR(255)",
      "ALTER TABLE books ADD COLUMN image_url_m VARCHAR(255)",
      "ALTER TABLE books ADD COLUMN image_url_l VARCHAR(255)",
      "ALTER TABLE books ADD COLUMN shelf_location VARCHAR(50)"
    ];

    for (const q of queries) {
      try {
        await conn.execute(q);
        console.log(`Executed: ${q}`);
      } catch (e) {
        // MySQL error 1060: Duplicate column name
        if (e.errno === 1060) {
          console.log(`Skipped (already exists): ${q}`);
        } else {
          console.error(`Error executing ${q}:`, e.message);
        }
      }
    }
    console.log('Migration complete.');
  } catch (e) {
    console.error(e);
  } finally {
    await conn.end();
  }
}

main();
