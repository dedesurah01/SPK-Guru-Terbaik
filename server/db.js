import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Muat variabel lingkungan dari server/.env
dotenv.config({ path: path.join(__dirname, '.env') });

const useSsl = String(process.env.DB_SSL || '').toLowerCase() === 'true';

const dbConfig = {
  host: process.env.DB_HOST || process.env.MYSQLHOST || 'localhost',
  user: process.env.DB_USER || process.env.MYSQLUSER || 'root',
  password: process.env.DB_PASSWORD ?? process.env.MYSQLPASSWORD ?? '',
  database: process.env.DB_NAME || process.env.MYSQLDATABASE || 'spk_guru_db',
  port: Number(process.env.DB_PORT || process.env.MYSQLPORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

if (useSsl) {
  dbConfig.ssl = { rejectUnauthorized: false };
}

const pool = mysql.createPool(dbConfig);

// Fungsi untuk mengetes koneksi database saat server mulai
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log(`[Database] Berhasil terhubung ke MySQL database: ${dbConfig.database}`);
    connection.release();
    return true;
  } catch (error) {
    console.error('[Database] Gagal terhubung ke MySQL:', error.message);
    return false;
  }
}

export default pool;

